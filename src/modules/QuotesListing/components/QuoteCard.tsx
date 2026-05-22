import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import Accordion from 'src/components/common/Accordion'
import Button from 'src/components/common/Button'
import { Checkbox } from 'src/components/common/Checkbox'
import { useLanguage } from 'src/context/Language/useLanguage'
import { formatCurrency } from 'src/utils'
import ViewPolicyDetails from '../../ViewPolicyDetails'
import type { PolicyDetails } from '../../ViewPolicyDetails/types'
import { DEFAULT_DEDUCTIBLE } from '../constants'
import { useSubmitQuote } from '../hooks/useSubmitQuote'
import { useUpdateDeductible } from '../hooks/useUpdateDeductible'
import type {
    CompanyDataResp,
    CoverItem,
    KeywordConfig,
    QuoteData,
} from '../types'
import {
    calculatePremiumWithCoverages,
    getCoverDependencyQuestions,
    getKeywordDefaultValue,
    getKeywordListOptionsBiLingual,
    getKeywordOptionPrice,
} from '../utils'
import { buildSubmitQuotePayload } from '../utils/buildSubmitQuotePayload'
import CoverItemComponent from './CoverItem'
import QuoteBadge from './QuoteBadge'

interface QuoteCardProps {
    quote: QuoteData
    onCompare?: (id: string, checked: boolean) => void
    isSelected?: boolean
    isDeductibleOpen?: boolean
    onDeductibleToggle?: (isOpen: boolean) => void
    companyNamesMap?: Map<string, Record<string, string>>
    onQuoteUpdate?: (updatedQuote: QuoteData) => void
    companyData?: CompanyDataResp | null
}

function QuoteCard({
    quote,
    onCompare,
    isSelected = false,
    isDeductibleOpen = false,
    onDeductibleToggle,
    companyNamesMap,
    onQuoteUpdate,
    companyData,
}: QuoteCardProps) {
    const navigate = useNavigate()
    const { t } = useTranslation()
    const [isPolicyDetailsOpen, setIsPolicyDetailsOpen] = useState(false)
    const deductibleRef = useRef<HTMLDivElement>(null)
    const { language } = useLanguage()

    // API hooks
    const { submitQuote, isLoading: isSubmitting } = useSubmitQuote()
    const { updateDeductible, isLoading: isUpdatingDeductible } =
        useUpdateDeductible()

    // Local state for quote data (will be updated when deductible changes)
    const [localQuote, setLocalQuote] = useState<QuoteData>(quote)

    // Track if user manually changed deductible to prevent unwanted resets
    const isUserDeductibleChangeRef = useRef(false)

    // Update local quote when prop changes
    useEffect(() => {
        setLocalQuote(quote)

        // Only update deductible if:
        // 1. User hasn't manually changed it AND
        // 2. The quote's deductible value has actually changed (not just reference) AND
        // 3. The dropdown is not currently open (to prevent reset during user interaction)
        if (!isUserDeductibleChangeRef.current && !isDeductibleOpen) {
            const newDeductibleValue =
                quote.deductible ||
                quote.deductibleConfig?.defaultValue ||
                DEFAULT_DEDUCTIBLE

            // Only update if the value has actually changed
            setDeductible((prevDeductible) => {
                if (prevDeductible !== newDeductibleValue) {
                    return newDeductibleValue
                }
                return prevDeductible
            })
        }

        // Update coversForCalc when quote changes
        setCoversForCalc(quote.covers)
    }, [quote, isDeductibleOpen])

    // Reset the flag when quote ID changes (different quote selected via filters)
    useEffect(() => {
        isUserDeductibleChangeRef.current = false
    }, [quote.id])

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                isDeductibleOpen &&
                deductibleRef.current &&
                !deductibleRef.current.contains(event.target as Node)
            ) {
                onDeductibleToggle?.(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [isDeductibleOpen, onDeductibleToggle])

    // Map quote data to policy data format
    const policyData: PolicyDetails = useMemo(
        () => ({
            insuranceType: localQuote.badges[0]?.label,
            sumInsured: localQuote.sumInsured,
            repairMethod: localQuote.repairType,
            policyStartDate: new Date().toLocaleDateString('en-GB', {
                day: '2-digit',
                month: 'short',
                year: '2-digit',
            }),
            basicPremium: localQuote.pricing.basicPremium,
            discounts: {
                noClaimDiscount: localQuote.pricing.noClaimDiscount,
            },
            totalPremiumBeforeVAT:
                localQuote.pricing.basicPremium -
                localQuote.pricing.noClaimDiscount,
            vat: localQuote.pricing.vat,
            vatPercentage: localQuote.pricing.vatPercent ?? 0,
            totalPolicyPremium: localQuote.pricing.totalPrice,
            insureNowAmount: localQuote.pricing.totalPrice,
            covers: localQuote.covers.map((cover: CoverItem) => {
                // Get translated cover name based on current language
                const metadata = cover.metadata as {
                    bilingualName?: { en: string; ar: string }
                } | null
                const translatedName =
                    language === 'ar-SA'
                        ? metadata?.bilingualName?.ar || cover.name
                        : metadata?.bilingualName?.en || cover.name

                return {
                    id: cover.id,
                    label: translatedName,
                    value: cover.price,
                    isIncluded: cover.included,
                }
            }),
        }),
        [localQuote, language]
    )

    // Use dynamic deductible config - prioritize actual deductible value over default
    const [deductible, setDeductible] = useState<number>(
        localQuote.deductible ||
            localQuote.deductibleConfig?.defaultValue ||
            DEFAULT_DEDUCTIBLE
    )

    // Track selected paid covers
    const [selectedCoverIds, setSelectedCoverIds] = useState<Set<string>>(
        new Set()
    )

    // State for dependency values
    // Structure: { coverKeyword: { questionKeyword: value } }
    const [dependencyValues, setDependencyValues] = useState<
        Record<string, Record<string, string>>
    >({})

    // State for bilingual display values
    const [dependencyDisplayValues, setDependencyDisplayValues] = useState<
        Record<string, Record<string, { en: string; ar: string }>>
    >({})

    // State for covers with updated prices (from dependency selections)
    const [coversForCalc, setCoversForCalc] = useState<CoverItem[]>(
        localQuote.covers
    )

    // Track if state has been initialized from API response
    const [isInitialized, setIsInitialized] = useState(false)

    // Compute dependency questions for each cover
    const coverDependencies = useMemo(() => {
        const deps: Record<string, KeywordConfig[]> = {}

        localQuote.covers.forEach((cover) => {
            // Extract cover keyword from metadata or use cover.id
            const metadata = cover.metadata as { coverKeyword?: string } | null
            const coverKeyword = metadata?.coverKeyword || `${cover.id}_FLAG`

            const questions = getCoverDependencyQuestions(
                coverKeyword,
                localQuote.apiResponse?.productkeyworddependency ?? [],
                localQuote.apiResponse
                    ?.productkeyword as unknown as KeywordConfig[]
            )

            if (questions.length > 0) {
                deps[cover.id] = questions
            }
        })
        return deps
    }, [localQuote.apiResponse, localQuote.covers])

    // Reset initialization flag when quote changes
    useEffect(() => {
        setIsInitialized(false)
    }, [localQuote.id])

    // Initialize selected covers and dependency values from API response
    // This ensures state is synced with API to avoid race conditions
    useEffect(() => {
        if (
            isInitialized ||
            !localQuote.apiResponse?.suggestionoutput?.inputstring?.inputparams
        ) {
            return
        }

        const inputparams =
            localQuote.apiResponse.suggestionoutput.inputstring.inputparams
        const newSelectedCoverIds = new Set<string>()
        const newDependencyValues: Record<string, Record<string, string>> = {}
        const newDependencyDisplayValues: Record<
            string,
            Record<string, { en: string; ar: string }>
        > = {}

        // For each paid cover, check if its flag is 'Y' in inputparams
        localQuote.covers
            .filter((cover) => !cover.included) // Only paid covers
            .forEach((cover) => {
                const metadata = cover.metadata as {
                    coverKeyword?: string
                } | null
                const coverKeyword =
                    metadata?.coverKeyword || `${cover.id}_FLAG`

                // Check if the flag is 'Y' in inputparams
                if (inputparams[coverKeyword] === 'Y') {
                    newSelectedCoverIds.add(cover.id)

                    // Check for dependency values
                    const questions = coverDependencies[cover.id]
                    if (questions && questions.length > 0) {
                        const coverDepValues: Record<string, string> = {}
                        const coverDepDisplayValues: Record<
                            string,
                            { en: string; ar: string }
                        > = {}

                        questions.forEach((question) => {
                            const keyword = question.keyword
                            if (inputparams[keyword]) {
                                coverDepValues[keyword] = String(
                                    inputparams[keyword]
                                )

                                // Check for bilingual display values
                                const displayEn =
                                    inputparams[`DISPLAY_${keyword}`]
                                const displayAr =
                                    inputparams[`DISPLAY_arSA_${keyword}`]

                                if (displayEn || displayAr) {
                                    coverDepDisplayValues[keyword] = {
                                        en: String(
                                            displayEn || inputparams[keyword]
                                        ),
                                        ar: String(
                                            displayAr || inputparams[keyword]
                                        ),
                                    }
                                }
                            }
                        })

                        if (Object.keys(coverDepValues).length > 0) {
                            newDependencyValues[cover.id] = coverDepValues
                        }

                        if (Object.keys(coverDepDisplayValues).length > 0) {
                            newDependencyDisplayValues[cover.id] =
                                coverDepDisplayValues
                        }
                    }
                }
            })

        // Update state with values from API response
        setSelectedCoverIds(newSelectedCoverIds)
        if (Object.keys(newDependencyValues).length > 0) {
            setDependencyValues(newDependencyValues)
        }
        if (Object.keys(newDependencyDisplayValues).length > 0) {
            setDependencyDisplayValues(newDependencyDisplayValues)
        }
        setIsInitialized(true)
    }, [
        isInitialized,
        localQuote.apiResponse,
        localQuote.covers,
        coverDependencies,
    ])

    // Handle dependency value changes
    const handleDependencyValueChange = useCallback(
        (
            coverId: string,
            keyword: string,
            value: string,
            display?: { en: string; ar: string }
        ) => {
            // Update dependency values
            setDependencyValues((prev) => ({
                ...prev,
                [coverId]: {
                    ...(prev[coverId] || {}),
                    [keyword]: value,
                },
            }))

            // Update display values if provided
            if (display) {
                setDependencyDisplayValues((prev) => ({
                    ...prev,
                    [coverId]: {
                        ...(prev[coverId] || {}),
                        [keyword]: display,
                    },
                }))
            }

            // Check if this option has a price and update cover price
            if (localQuote.apiResponse?.productkeywordvalue) {
                const newPrice = getKeywordOptionPrice(
                    keyword,
                    value,
                    localQuote.apiResponse.productkeywordvalue as any
                )

                if (newPrice !== null) {
                    // Update the cover price in coversForCalc
                    setCoversForCalc((prev) =>
                        prev.map((cover) => {
                            if (cover.id === coverId) {
                                return {
                                    ...cover,
                                    amount: newPrice as number,
                                    price: newPrice as number,
                                }
                            }
                            return cover
                        })
                    )
                }
            }
        },
        [localQuote.apiResponse]
    )

    // Handle cover toggle with dependency auto-population
    const handleCoverToggle = useCallback(
        (coverId: string, selected: boolean) => {
            setSelectedCoverIds((prev) => {
                const newSet = new Set(prev)
                if (selected) {
                    newSet.add(coverId)

                    // Auto-populate default values for dependencies
                    const questions = coverDependencies[coverId]
                    if (questions && questions.length > 0) {
                        const newValues: Record<string, string> = {}
                        const newDisplayValues: Record<
                            string,
                            { en: string; ar: string }
                        > = {}

                        // Track if we need to update the cover price
                        let newCoverPrice: number | null = null

                        questions.forEach((question) => {
                            // Get default value
                            let defaultVal =
                                question.defaultvalue ||
                                getKeywordDefaultValue(
                                    question.keyword,
                                    localQuote.apiResponse
                                        ?.productkeywordvalue as any
                                )

                            if (defaultVal) {
                                newValues[question.keyword] = defaultVal

                                // For list types, get bilingual display
                                if (
                                    question.keywordtype?.toLowerCase() ===
                                    'list'
                                ) {
                                    const options =
                                        getKeywordListOptionsBiLingual(
                                            question.keyword,
                                            localQuote.apiResponse
                                                ?.productkeywordvalue as any
                                        )
                                    const matchingOption = options.find(
                                        (opt) => opt.value === defaultVal
                                    )
                                    if (matchingOption) {
                                        newDisplayValues[question.keyword] =
                                            matchingOption.display
                                    }
                                }

                                // Get the price for the default option
                                const price = getKeywordOptionPrice(
                                    question.keyword,
                                    defaultVal,
                                    localQuote.apiResponse
                                        ?.productkeywordvalue as any
                                )

                                // Use the first price found (if multiple questions exist)
                                if (price !== null && newCoverPrice === null) {
                                    newCoverPrice = price
                                }
                            }
                        })

                        // Update dependency values
                        if (Object.keys(newValues).length > 0) {
                            setDependencyValues((prev) => ({
                                ...prev,
                                [coverId]: newValues,
                            }))
                        }

                        if (Object.keys(newDisplayValues).length > 0) {
                            setDependencyDisplayValues((prev) => ({
                                ...prev,
                                [coverId]: newDisplayValues,
                            }))
                        }

                        // Update cover price if a price was found
                        if (newCoverPrice !== null) {
                            setCoversForCalc((prev) =>
                                prev.map((cover) => {
                                    if (cover.id === coverId) {
                                        return {
                                            ...cover,
                                            amount: newCoverPrice as number,
                                            price: newCoverPrice as number,
                                        }
                                    }
                                    return cover
                                })
                            )
                        }
                    }
                } else {
                    newSet.delete(coverId)

                    // Clear dependency values when cover is deselected
                    setDependencyValues((prev) => {
                        const updated = { ...prev }
                        delete updated[coverId]
                        return updated
                    })

                    setDependencyDisplayValues((prev) => {
                        const updated = { ...prev }
                        delete updated[coverId]
                        return updated
                    })

                    // Reset cover price to original when deselected
                    setCoversForCalc((prev) =>
                        prev.map((cover) => {
                            if (cover.id === coverId) {
                                // Reset to original cover from quote
                                const originalCover = localQuote.covers.find(
                                    (c) => c.id === coverId
                                )
                                if (originalCover) {
                                    return originalCover
                                }
                            }
                            return cover
                        })
                    )
                }
                return newSet
            })
        },
        [coverDependencies, localQuote.apiResponse, localQuote.covers]
    )

    // Handle deductible change
    const handleDeductibleChange = async (newDeductible: number) => {
        // Mark that user manually changed deductible
        isUserDeductibleChangeRef.current = true

        setDeductible(newDeductible)
        onDeductibleToggle?.(false)

        // Call VACPD API to get updated values
        const updatedQuote = await updateDeductible({
            quote: localQuote,
            newDeductible,
            companyNamesMap,
            currentAppLang: language,
        })

        if (updatedQuote) {
            // Update local quote with new data
            setLocalQuote(updatedQuote)

            // Notify parent component if needed
            onQuoteUpdate?.(updatedQuote)

            // Reset the flag after successful update so future filter changes work
            isUserDeductibleChangeRef.current = false
        } else {
            // If API call failed, reset the flag
            isUserDeductibleChangeRef.current = false
        }
    }

    // Calculate adjusted pricing based on selected covers (using coversForCalc with updated prices)
    const adjustedPricing = useMemo(() => {
        // Get selected paid coverages from coversForCalc (which has updated prices)
        const selectedCoverages = coversForCalc
            .filter((cover) => selectedCoverIds.has(cover.id))
            .map((cover) => ({
                amount: cover.amount,
                isPercentage: cover.isPercentage,
            }))

        return calculatePremiumWithCoverages({
            basePremium: localQuote.pricing.basicPremium,
            selectedCoverages,
            vatPercent: localQuote.pricing.vatPercent || 0.15,
            originalGrossPremiumAfterDisc:
                localQuote.pricing.grossPremiumAfterDisc ||
                localQuote.pricing.basicPremium -
                    localQuote.pricing.noClaimDiscount,
        })
    }, [coversForCalc, selectedCoverIds, localQuote.pricing])

    // Get NCD percent from API response
    const ncdPercent =
        localQuote.apiResponse?.suggestionoutput?.calcoutput?.PR
            ?.NCDPERCENT?.[0]

    // Build current API response with all user selections (for submission)
    const currentApiResponse = useMemo(() => {
        if (!localQuote.apiResponse) return null

        const existingParams =
            localQuote.apiResponse.suggestionoutput?.inputstring?.inputparams ||
            {}
        const inputparams: Record<string, string> = {
            ...Object.fromEntries(
                Object.entries(existingParams).map(([key, value]) => [
                    key,
                    String(value),
                ])
            ),
        }

        // Add deductible
        if (deductible) {
            inputparams.DEDUCTIBLE = String(deductible)
            inputparams.DISPLAY_DEDUCTIBLE = String(deductible)
        }

        // Add free coverages (always Y)
        localQuote.covers
            .filter((cover) => cover.included)
            .forEach((cover) => {
                const metadata = cover.metadata as {
                    coverKeyword?: string
                } | null
                const coverKeyword =
                    metadata?.coverKeyword || `${cover.id}_FLAG`
                inputparams[coverKeyword] = 'Y'
            })

        // Add paid coverages (Y/N based on selection)
        localQuote.covers
            .filter((cover) => !cover.included)
            .forEach((cover) => {
                const metadata = cover.metadata as {
                    coverKeyword?: string
                } | null
                const coverKeyword =
                    metadata?.coverKeyword || `${cover.id}_FLAG`
                const isSelected = selectedCoverIds.has(cover.id)

                inputparams[coverKeyword] = isSelected ? 'Y' : 'N'

                // Add dependency values if selected
                if (isSelected && dependencyValues[cover.id]) {
                    Object.entries(dependencyValues[cover.id]).forEach(
                        ([keyword, value]) => {
                            inputparams[keyword] = value

                            // Add bilingual display values
                            if (dependencyDisplayValues[cover.id]?.[keyword]) {
                                const displayValue =
                                    dependencyDisplayValues[cover.id][keyword]
                                inputparams[`DISPLAY_${keyword}`] =
                                    displayValue.en
                                inputparams[`DISPLAY_arSA_${keyword}`] =
                                    displayValue.ar
                            }
                        }
                    )
                }
            })

        // Update calcoutput with recalculated values
        const updatedCalcOutput = {
            ...localQuote.apiResponse.suggestionoutput?.calcoutput,
            PR: {
                ...localQuote.apiResponse.suggestionoutput?.calcoutput?.PR,
                BASE_PREMIUM: { '0': adjustedPricing.updatedBasePremium },
                GROSSPREMIUMAFTERDISC: {
                    '0': adjustedPricing.grossPremiumAfterDisc,
                },
                VAT: { '0': adjustedPricing.vat },
                PREMIUM_WITH_TAX: { '0': adjustedPricing.totalPremium },
            },
        }

        return {
            ...localQuote.apiResponse,
            suggestionoutput: {
                ...localQuote.apiResponse.suggestionoutput,
                calcoutput: updatedCalcOutput,
                inputstring: {
                    ...localQuote.apiResponse.suggestionoutput?.inputstring,
                    inputparams: inputparams as any,
                },
            },
        } as typeof localQuote.apiResponse
    }, [
        localQuote.apiResponse,
        localQuote.covers,
        deductible,
        selectedCoverIds,
        dependencyValues,
        dependencyDisplayValues,
        adjustedPricing,
    ])

    return (
        <div className="bg-white border h-fit border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-end px-4 py-3">
                <Checkbox
                    id={`compare-${localQuote.id}`}
                    checked={isSelected}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        onCompare?.(localQuote.id, e.target.checked)
                    }
                    label={t('Add To Compare')}
                    containerClassName="m-0"
                    className="w-4 h-4"
                    inputClassName="w-4 h-4"
                />
            </div>

            <div className="px-4 pb-4">
                <div className="flex items-center justify-between gap-3">
                    <div className="shrink-0">
                        <div className="w-12 h-12 p-2 rounded flex items-center justify-center border border-gray-200">
                            <img
                                src="/assets/icons/logomark.svg"
                                alt={localQuote.companyName}
                                className="w-9 h-9 object-contain"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                        {localQuote.badges.map((badge, idx) => (
                            <QuoteBadge key={idx} badge={badge} />
                        ))}
                    </div>

                    {/* Company Name & Badges */}
                </div>
                <div className="flex items-center justify-between mt-2 mb-4">
                    <div className="flex flex-col gap-1">
                        <div className="text-xs  text-gray-500">
                            {localQuote.companyName}
                        </div>

                        <div className="text-lg font-semibold text-gray-900">
                            {localQuote.insuranceName}
                        </div>
                    </div>

                    <div className="text-end">
                        <div className="text-xs text-gray-500">
                            {t('Sum Insured')}
                        </div>
                        <div className="text-lg font-bold text-brand-600">
                            {localQuote.sumInsured === 0
                                ? '-'
                                : formatCurrency(localQuote.sumInsured)}
                        </div>
                    </div>
                </div>

                {/* Pricing Details */}
                <div className="space-y-2 mb-5">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">
                            {t('Basic Premium')}
                        </span>
                        <span className="text-gray-900 font-medium">
                            {formatCurrency(adjustedPricing.updatedBasePremium)}
                        </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">
                            {t('No Claim Discount')} ({ncdPercent}%)
                        </span>
                        <span className="text-green-600 font-semibold">
                            {formatCurrency(localQuote.pricing.noClaimDiscount)}
                        </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">{t('VAT')} (15%)</span>
                        <span className="text-gray-900 font-medium">
                            {formatCurrency(adjustedPricing.vat)}
                        </span>
                    </div>
                </div>

                <div className="flex flex-col gap-1 mb-2">
                    <Button
                        onClick={async () => {
                            if (!currentApiResponse) {
                                console.error('No API response data available')
                                return
                            }

                            try {
                                // Build the payload with current state (including dependency values)
                                const payload = buildSubmitQuotePayload({
                                    apiResponse: currentApiResponse,
                                    selectedCoverIds,
                                    allCovers: localQuote.covers,
                                })

                                // Submit the quote and get the response
                                const suqdResponse = await submitQuote(payload)

                                // Navigate with state containing both the SUQD response and quote data
                                navigate('/quotation', {
                                    state: {
                                        suqdResponse,
                                        quoteData: {
                                            ...localQuote,
                                            apiResponse: currentApiResponse,
                                        },
                                        selectedCoverIds:
                                            Array.from(selectedCoverIds),
                                        adjustedPricing,
                                        dependencyValues,
                                        dependencyDisplayValues,
                                    },
                                })
                            } catch (error) {
                                console.error('Failed to submit quote:', error)
                                // Error is already handled by the hook with toast
                            }
                        }}
                        variant="filled"
                        color="primary"
                        fullWidth
                        size="large"
                        disabled={isSubmitting || isUpdatingDeductible}
                    >
                        {isSubmitting
                            ? 'Submitting...'
                            : isUpdatingDeductible
                              ? 'Updating...'
                              : `${t('Insure Now for')} ${formatCurrency(adjustedPricing.totalPremium)}`}
                    </Button>

                    <Button
                        onClick={() => setIsPolicyDetailsOpen(true)}
                        variant="text"
                        color="primary"
                        fullWidth
                        size="medium"
                    >
                        {t('View Policy Details')}
                    </Button>
                </div>

                {/* Deductible - Only show if deductibleConfig exists */}
                {localQuote.deductibleConfig?.hasDeductible && (
                    <div className="flex items-center justify-between py-2.5">
                        <span className="text-sm text-gray-700 font-medium">
                            {t('Deductible')}
                        </span>
                        <div className="flex items-center gap-2">
                            <div
                                className="relative inline-block"
                                ref={deductibleRef}
                            >
                                <div
                                    onClick={() =>
                                        onDeductibleToggle?.(!isDeductibleOpen)
                                    }
                                    className="flex items-center gap-2  px-2 py-1 hover:bg-gray-50 cursor-pointer"
                                >
                                    <span className="text-sm font-semibold text-gray-900">
                                        {isUpdatingDeductible
                                            ? 'Updating...'
                                            : formatCurrency(deductible)}
                                    </span>

                                    <svg
                                        className={`w-4 h-4 text-gray-400 transition-transform ${
                                            isDeductibleOpen ? 'rotate-180' : ''
                                        }`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M19 9l-7 7-7-7"
                                        />
                                    </svg>
                                </div>

                                {/* Dropdown */}
                                {isDeductibleOpen && (
                                    <div className="absolute right-0 mt-2 w-40 rounded-lg border border-blue-500 bg-white shadow-lg z-50">
                                        <ul className="p-1">
                                            {Array.isArray(
                                                localQuote.apiResponse
                                                    ?.productkeywordvalue
                                            ) &&
                                                localQuote.apiResponse.productkeywordvalue
                                                    .filter(
                                                        (item) =>
                                                            item.keyword ===
                                                            'DEDUCTIBLE'
                                                    )
                                                    .map((item) => (
                                                        <li
                                                            key={
                                                                item.keywordvalue
                                                            }
                                                        >
                                                            <button
                                                                onClick={() => {
                                                                    handleDeductibleChange(
                                                                        Number(
                                                                            item.keywordvalue
                                                                        )
                                                                    )
                                                                }}
                                                                disabled={
                                                                    isUpdatingDeductible
                                                                }
                                                                className={`w-full px-4 py-2 text-sm flex items-center justify-between hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed ${
                                                                    deductible ===
                                                                    Number(
                                                                        item.keywordvalue
                                                                    )
                                                                        ? 'font-semibold text-gray-900 bg-brand-50 rounded'
                                                                        : 'text-gray-700'
                                                                }`}
                                                            >
                                                                {
                                                                    item.keyworddisplay
                                                                }

                                                                {deductible ===
                                                                    Number(
                                                                        item.keywordvalue
                                                                    ) && (
                                                                    <span className="text-blue-600">
                                                                        ✓
                                                                    </span>
                                                                )}
                                                            </button>
                                                        </li>
                                                    ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Covers Section - Accordion */}
                {coversForCalc && coversForCalc.length > 0 && (
                    <div className="border-t border-gray-200 pt-2.5">
                        <Accordion
                            title={t('Covers')}
                            defaultOpen={false}
                            className="border-0 rounded-none shadow-none! hover:shadow-none! hover:border-0"
                            headerClassName="p-0! mb-3 hover:bg-transparent"
                            titleClassName="text-sm font-medium text-gray-700"
                            contentClassName="px-0! pt-0 pb-0 space-y-1"
                            chevronWrapperClassName="bg-transparent hover:bg-transparent p-0 hover:scale-100"
                        >
                            {coversForCalc.map((cover) => (
                                <CoverItemComponent
                                    key={cover.id}
                                    cover={cover}
                                    isSelected={selectedCoverIds.has(cover.id)}
                                    onToggle={handleCoverToggle}
                                    quoteId={localQuote.id}
                                    dependencyQuestions={
                                        coverDependencies[cover.id] || []
                                    }
                                    dependencyValues={
                                        dependencyValues[cover.id] || {}
                                    }
                                    onDependencyValueChange={(
                                        keyword,
                                        value,
                                        display
                                    ) =>
                                        handleDependencyValueChange(
                                            cover.id,
                                            keyword,
                                            value,
                                            display
                                        )
                                    }
                                    keywordValues={
                                        localQuote.apiResponse
                                            ?.productkeywordvalue as any
                                    }
                                />
                            ))}
                        </Accordion>
                    </div>
                )}
            </div>

            {/* Policy Details Drawer */}
            <ViewPolicyDetails
                isOpen={isPolicyDetailsOpen}
                onClose={() => setIsPolicyDetailsOpen(false)}
                policyData={policyData}
                companyData={companyData}
            />
        </div>
    )
}

export default QuoteCard
