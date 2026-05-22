import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from 'src/context/Language/useLanguage'
import { JourneyStore } from 'src/store/JourneyStore'
import { CompareQuoteDetails } from '../CompareQuoteDetails/CompareQuoteDetails'
import CompareBar from './components/CompareBar'
import FilterChips from './components/FilterChips'
import FiltersBar from './components/FiltersBar'
import FilterSidebar from './components/FilterSidebar'
import QuoteCard from './components/QuoteCard'
import VehicleHeader from './components/VehicleHeader'
import { useQuoteComparison } from './hooks/useQuoteComparison'
import { useQuotesFilter } from './hooks/useQuotesFilter'
import { useQuotesListingData } from './hooks/useQuotesListingData'
import { useUpdateDeductible } from './hooks/useUpdateDeductible'
import type { CompanyDataResp, QuoteData } from './types'
import type { CompanyData } from './utils'
import {
    createCompanyCodeToNameMap,
    extractUniqueCompanies,
    extractUniqueCovers,
    extractUniqueDeductibles,
    extractUniqueRepairTypes,
    extractUniqueSubLobs,
    mapMergedProductToQuoteData,
    mapQuoteDataToInsuranceQuote,
} from './utils'

function QuotesListing() {
    const { t } = useTranslation()
    const { journeyData } = JourneyStore()
    const { language } = useLanguage()

    // Local UI state
    const [openDeductibleDropdown, setOpenDeductibleDropdown] = useState<
        string | null
    >(null)
    const [updatedQuotes, setUpdatedQuotes] = useState<Map<string, QuoteData>>(
        new Map()
    )
    const [isUpdatingDeductibles, setIsUpdatingDeductibles] = useState(false)

    const { updateDeductible } = useUpdateDeductible()
    const { data, loading, isReady } = useQuotesListingData()

    const companyNamesMap = useMemo(() => {
        return createCompanyCodeToNameMap(data.companies as CompanyData[])
    }, [data.companies])

    const quotes = useMemo(() => {
        if (
            !isReady ||
            !data.mergedProducts ||
            data.mergedProducts.length === 0
        ) {
            return []
        }
        return data.mergedProducts.map((mergedProduct) => {
            const hasDeductibleKeyword = Array.isArray(
                mergedProduct.productkeyword
            )
                ? mergedProduct.productkeyword.some(
                      (item) => item.keyword === 'DEDUCTIBLE'
                  )
                : false

            // Extract DEDUCTIBLE options from productkeywordvalue
            const keywordValueArr = Array.isArray(
                mergedProduct.productkeywordvalue
            )
                ? mergedProduct.productkeywordvalue
                : []
            const deductibleOptions = keywordValueArr
                .filter((item) => item.keyword === 'DEDUCTIBLE')
                .map((item) => Number(item.keywordvalue))

            const defaultDeductible = keywordValueArr.find(
                (item) => item.keyword === 'DEDUCTIBLE' && item.defaultselected
            )?.keywordvalue

            const quoteData = mapMergedProductToQuoteData(
                mergedProduct,
                language,
                companyNamesMap
            )

            quoteData.deductibleConfig = {
                hasDeductible:
                    hasDeductibleKeyword && deductibleOptions.length > 0,
                options: deductibleOptions,
                defaultValue: defaultDeductible
                    ? Number(defaultDeductible)
                    : deductibleOptions[0] || 250,
            }
            return quoteData
        })
    }, [data.mergedProducts, isReady, language, companyNamesMap])

    const filterOptions = useMemo(() => {
        return {
            repairTypes: extractUniqueRepairTypes(data.mergedProducts),
            insuranceProducts: extractUniqueSubLobs(data.mergedProducts),
            insuranceCompanies: extractUniqueCompanies(
                data.mergedProducts,
                companyNamesMap,
                language
            ),
            deductibles: extractUniqueDeductibles(data.mergedProducts),
            covers: extractUniqueCovers(data.mergedProducts),
        }
    }, [data.mergedProducts, companyNamesMap, language])

    // Use filter and comparison hooks
    const {
        isFilterOpen,
        appliedFilters,
        sortBy,
        filterCount,
        filteredQuotes,
        setIsFilterOpen,
        setAppliedFilters,
        setSortBy,
        handleResetAllFilters,
    } = useQuotesFilter(quotes)

    const {
        selectedQuotes,
        isCompareDrawerOpen,
        setIsCompareDrawerOpen,
        handleCompare,
        handleRemoveFromCompare,
        handleCompareQuotes,
    } = useQuoteComparison()

    useEffect(() => {
        const updateQuotesForDeductible = async () => {
            if (!appliedFilters?.deductible || filteredQuotes.length === 0) {
                if (updatedQuotes.size > 0) {
                    setUpdatedQuotes(new Map())
                }
                return
            }

            const selectedDeductible = Number(appliedFilters.deductible)
            setIsUpdatingDeductibles(true)

            try {
                const updatePromises = filteredQuotes.map(async (quote) => {
                    if (quote.deductible === selectedDeductible) {
                        return { id: quote.id, quote }
                    }

                    const updatedQuote = await updateDeductible({
                        quote,
                        newDeductible: selectedDeductible,
                        companyNamesMap,
                        currentAppLang: language,
                    })

                    return { id: quote.id, quote: updatedQuote || quote }
                })

                const results = await Promise.all(updatePromises)

                const newUpdatedQuotes = new Map<string, QuoteData>()
                results.forEach(({ id, quote }) => {
                    newUpdatedQuotes.set(id, quote)
                })

                setUpdatedQuotes(newUpdatedQuotes)
            } catch (error) {
                console.error('Error updating quotes with deductible:', error)
            } finally {
                setIsUpdatingDeductibles(false)
            }
        }

        updateQuotesForDeductible()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [appliedFilters?.deductible, filteredQuotes.length])

    const displayQuotes = useMemo(() => {
        if (updatedQuotes.size === 0) {
            return filteredQuotes
        }

        return filteredQuotes.map((quote) => {
            const updated = updatedQuotes.get(quote.id)
            return updated || quote
        })
    }, [filteredQuotes, updatedQuotes])

    const selectedQuotesData = displayQuotes.filter((quote) =>
        selectedQuotes.includes(quote.id)
    )

    const handleQuoteUpdate = (updatedQuote: QuoteData) => {
        // Update the updatedQuotes Map with the manually changed quote
        setUpdatedQuotes((prev) => {
            const newMap = new Map(prev)
            newMap.set(updatedQuote.id, updatedQuote)
            return newMap
        })
    }

    // Construct policy data from JourneyStore
    const policyData = useMemo(() => {
        const personInfo = journeyData?.personBasicInfo
        const policyHolder = personInfo
            ? `${personInfo.firstName || ''} ${personInfo.familyName || ''}`.trim()
            : 'N/A'

        const vehicleValue = (journeyData?.vehicleValue as number) || 0
        const insuranceStartDate = journeyData?.insuranceStartDate
            ? new Date(journeyData.insuranceStartDate as string)
                  .toISOString()
                  .split('T')[0]
            : ''
        const insuranceExpiryDate = journeyData?.insuranceExpiryDate
            ? new Date(journeyData.insuranceExpiryDate as string)
                  .toISOString()
                  .split('T')[0]
            : ''

        return {
            policyHolder,
            vehicleValue,
            policyStartDate: insuranceStartDate,
            policyEndDate: insuranceExpiryDate,
        }
    }, [journeyData])

    return (
        <>
            <VehicleHeader
                vehicleData={journeyData?.vehicleInfo}
                vehicleMakeModelData={journeyData?.vehicleMakeModelData}
                AllVehicleData={data.bodyTypeVehicleClass}
                policy={policyData}
                language={language}
            />

            <div className="flex min-h-screen md:bg-[#F5FAFF]">
                <FilterSidebar
                    isOpen={isFilterOpen}
                    onClose={() => setIsFilterOpen(false)}
                    onApplyFilters={(filters) => {
                        setAppliedFilters(filters)
                    }}
                    repairTypeOptions={filterOptions.repairTypes}
                    insuranceProductOptions={filterOptions.insuranceProducts}
                    insuranceCompanies={filterOptions.insuranceCompanies}
                    deductibleOptions={filterOptions.deductibles}
                    coverOptions={filterOptions.covers}
                />

                <div className="flex-1">
                    <div className="w-full p-0 py-4 pb-16 md:p-10">
                        <div className="container mx-auto px-4 md:px-8">
                            <FiltersBar
                                title={t(
                                    'Here are the best quotes we found for you'
                                )}
                                onFiltersClick={() =>
                                    setIsFilterOpen(!isFilterOpen)
                                }
                                onSortChange={(sort) => setSortBy(sort)}
                                currentSort={sortBy}
                                filterCount={filterCount}
                            />

                            <FilterChips
                                appliedFilters={appliedFilters}
                                onResetAll={handleResetAllFilters}
                            />

                            {loading ? (
                                <></>
                            ) : // <div className="flex justify-center items-center min-h-100">
                            //     <div className="text-center">
                            //         <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600 mb-4"></div>
                            //         <p className="text-gray-600 text-lg">
                            //             Loading quotes...
                            //         </p>
                            //     </div>
                            // </div>
                            displayQuotes.length === 0 ? (
                                <div className="flex justify-center items-center min-h-100">
                                    <div className="text-center">
                                        <p className="text-gray-600 text-lg mb-2">
                                            No quotes found
                                        </p>
                                        <p className="text-gray-500 text-sm">
                                            Try adjusting your filters to see
                                            more results
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    {isUpdatingDeductibles && (
                                        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                            <div className="flex items-center gap-2">
                                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-brand-600"></div>
                                                <p className="text-sm text-gray-700">
                                                    Updating quotes with
                                                    selected deductible...
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                    <div
                                        className={`grid gap-5 ${
                                            isFilterOpen
                                                ? 'grid-cols-1 md:grid-cols-2'
                                                : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                                        }`}
                                    >
                                        {displayQuotes.map((quote) => (
                                            <QuoteCard
                                                key={quote.id}
                                                quote={quote}
                                                onCompare={handleCompare}
                                                isSelected={selectedQuotes.includes(
                                                    quote.id
                                                )}
                                                isDeductibleOpen={
                                                    openDeductibleDropdown ===
                                                    quote.id
                                                }
                                                onDeductibleToggle={(isOpen) =>
                                                    setOpenDeductibleDropdown(
                                                        isOpen ? quote.id : null
                                                    )
                                                }
                                                companyNamesMap={
                                                    companyNamesMap
                                                }
                                                onQuoteUpdate={
                                                    handleQuoteUpdate
                                                }
                                                companyData={
                                                    (
                                                        data.companies as CompanyDataResp[]
                                                    )?.find(
                                                        (c) =>
                                                            c.companycode ===
                                                            (quote.apiResponse
                                                                ?.companycode ||
                                                                'FALBROKER')
                                                    ) || null
                                                }
                                            />
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <CompareBar
                selectedQuotes={selectedQuotesData}
                onRemove={handleRemoveFromCompare}
                onCompare={handleCompareQuotes}
            />

            {isCompareDrawerOpen && selectedQuotesData.length > 0 && (
                <CompareQuoteDetails
                    quotes={selectedQuotesData.map(
                        mapQuoteDataToInsuranceQuote
                    )}
                    onClose={() => setIsCompareDrawerOpen(false)}
                    onViewPolicyDetails={(quote) => {
                        console.log('View policy details for:', quote)
                        // TODO: Implement navigation to policy details
                    }}
                />
            )}
        </>
    )
}

export default QuotesListing
