import type { InsuranceQuote } from '../CompareQuoteDetails/types'
import type {
    CompanyMetadata,
    KeyDependencyRule,
    KeywordConfig,
    QuoteData,
} from './types'
import type { MergedProduct } from './types/ProductSuggestion.types'

// Types for metadata parsing
export interface LangTranslation {
    ln: string
    value: string
}

export interface ProductMetadata {
    langtranslation?: LangTranslation[]
    chips?: string[]
}

export interface CompanyData {
    companyid: number
    companycode: string
    companyname: string
    metadata: string | null
    countrycode: string
}

/**
 * Formats currency value with 2 decimal places and proper thousand separators
 */
export const formatCurrencyWithDecimals = (
    value: number,
    currencyCode: string = 'SAR'
): string => {
    // Format number with commas + preserve decimals
    const formattedValue = Number(value).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })

    // Use Saudi Riyal symbol ⃁ for SAR
    if (currencyCode === 'SAR') {
        return `\u200E⃁ ${formattedValue}`
    }

    // For other currencies, show currency code and value
    return `${currencyCode} ${formattedValue}`
}

/**
 * Rounds a number to the nearest integer
 */
export const roundToNearestInteger = (value: number): number => {
    return Math.round(value)
}

/**
 * Determines badge variant based on badge type (lob, sublob, or repairType value)
 */
export const getBadgeVariant = (
    value: string
): 'primary' | 'secondary' | 'tertiary' => {
    const normalizedValue = value.toUpperCase()

    // Sublob variants
    if (normalizedValue === 'COMPREHENSIVE') return 'primary'
    if (normalizedValue === 'TPL+' || normalizedValue === 'TPLPLUS')
        return 'secondary'
    if (normalizedValue === 'TPL') return 'tertiary'

    // Repair Type variants
    if (normalizedValue === 'AGENCY') return 'primary'
    if (normalizedValue === 'WORKSHOP') return 'secondary'

    // LOB variants (can add more as needed)
    if (normalizedValue === 'MOTO') return 'primary'

    // Default
    return 'tertiary'
}

/**
 * Formats badge label for display
 */
export const formatBadgeLabel = (value: string): string => {
    const normalizedValue = value.toUpperCase()

    // Format sublob values
    if (normalizedValue === 'COMPREHENSIVE') return 'Comp'
    if (normalizedValue === 'TPLPLUS') return 'TPL+'
    if (normalizedValue === 'TPL') return 'TPL'

    // Format Repair Type values
    if (normalizedValue === 'AGENCY') return 'Agency'
    if (normalizedValue === 'WORKSHOP') return 'Workshop'

    // Format LOB values
    if (normalizedValue === 'MOTO') return 'Motor'

    // Return original value as fallback
    return value
}

/**
 * Safely parses JSON metadata string
 */
export const parseMetadata = <T>(metadata: string | null): T | null => {
    if (!metadata) return null
    try {
        return JSON.parse(metadata) as T
    } catch {
        return null
    }
}

/**
 * Extracts product metadata from a metadata string
 */
export const parseProductMetadata = (
    metadata: string | null
): ProductMetadata | null => {
    return parseMetadata<ProductMetadata>(metadata)
}

/**
 * Extracts company metadata from a metadata string
 */
export const parseCompanyMetadata = (
    metadata: string | null
): CompanyMetadata | null => {
    return parseMetadata<CompanyMetadata>(metadata)
}

/**
 * Maps APP_LANG values to language codes used in metadata translations
 * Normalizes the format by converting underscores to hyphens and lowercasing
 */
const mapAppLangToMetadataLang = (appLang: string | undefined): string => {
    if (!appLang) return 'en-us'
    return appLang.replace(/_/g, '-').toLowerCase()
}

/**
 * Gets the translated product name based on APP_LANG
 */
export const getTranslatedProductName = (
    productname: string,
    metadata: string | null | undefined,
    appLang: string | undefined
): string => {
    if (!appLang || appLang.toLowerCase().startsWith('en')) {
        return productname
    }

    if (!metadata) {
        return productname
    }

    const parsed = parseProductMetadata(metadata)
    if (!parsed?.langtranslation || parsed.langtranslation.length === 0) {
        return productname
    }

    const targetLang = mapAppLangToMetadataLang(appLang)
    const translation = parsed.langtranslation.find(
        (t) => t.ln?.toLowerCase() === targetLang
    )

    return translation?.value || productname
}

/**
 * Creates a Map of company code to company name for quick lookup
 */
export const createCompanyCodeToNameMap = (
    companiesList: CompanyData[] | null | undefined
): Map<string, Record<string, string>> => {
    const map = new Map<string, Record<string, string>>()

    if (!companiesList || !Array.isArray(companiesList)) {
        return map
    }

    companiesList.forEach((company) => {
        if (company.companycode && company.companyname) {
            let arabicCompanyName = company.companyname
            const parseData = parseCompanyMetadata(company.metadata)
            if (parseData && parseData?.ARABIC_companyname) {
                arabicCompanyName = parseData?.ARABIC_companyname
            }
            map.set(company.companycode, {
                en: company.companyname,
                'ar-SA': arabicCompanyName,
            })
        }
    })

    return map
}

/**
 * Safely extracts a value from calcoutput.PR object
 */
const getCalcOutputValue = (
    apiResponse: MergedProduct,
    key: string,
    index: string = '0'
): number | undefined => {
    return (
        apiResponse.suggestionoutput?.calcoutput?.PR as
            | Record<string, Record<string, number>>
            | undefined
    )?.[key]?.[index]
}

/**
 * Maps MergedProduct (API Response) to QuoteData format for UI display
 */
export const mapMergedProductToQuoteData = (
    apiResponse: MergedProduct,
    currentAppLang: string = 'en-US',
    companyNamesMap?: Map<string, Record<string, string>>
): QuoteData => {
    // Extract values from calcoutput.PR using correct field names
    const vatAmount = getCalcOutputValue(apiResponse, 'VAT') || 0
    const vatPercent = getCalcOutputValue(apiResponse, 'TAX_1') || 0
    const totalPremium =
        getCalcOutputValue(apiResponse, 'PREMIUM_WITH_TAX') || 0
    const basicPremium =
        getCalcOutputValue(apiResponse, 'BASE_PREMIUM') ||
        getCalcOutputValue(apiResponse, 'PREMIUM') ||
        0
    const grossPremiumAfterDisc =
        getCalcOutputValue(apiResponse, 'GROSSPREMIUMAFTERDISC') || 0
    const ncdAmount = getCalcOutputValue(apiResponse, 'NCD') || 0
    const sumInsured = Number(getCalcOutputValue(apiResponse, 'SI') || 0)

    const inputParams = apiResponse.suggestionoutput?.inputstring?.inputparams

    // Extract sublob from two possible locations: direct field or nested in inputstring
    const sublob: string | undefined = apiResponse.sublob
        ? String(apiResponse.sublob)
        : apiResponse.suggestionoutput?.inputstring?.sublob
          ? String(apiResponse.suggestionoutput.inputstring.sublob)
          : undefined

    // Extract repairType from inputparams
    const repairType: string | undefined = inputParams?.REPAIRTYPE
        ? String(inputParams.REPAIRTYPE)
        : undefined

    // Create badges dynamically from repairType and sublob (filter out null/undefined/empty)
    const badges: Array<{
        type: string
        label: string
        variant: 'primary' | 'secondary' | 'tertiary'
    }> = []

    // Add repair type chip first
    if (repairType) {
        badges.push({
            type: repairType,
            label: formatBadgeLabel(repairType),
            variant: getBadgeVariant(repairType),
        })
    }

    // Add sublob chip second
    if (sublob) {
        badges.push({
            type: sublob,
            label: formatBadgeLabel(sublob),
            variant: getBadgeVariant(sublob),
        })
    }

    // Map covers using productkeyword
    // Filter by: coveragecode is present & keyword ends with '_FLAG'
    const covers = (apiResponse.productkeyword || [])
        .filter((item) => item.coveragecode && item.keyword.endsWith('_FLAG'))
        .map((item, index) => {
            let metadata = null
            try {
                metadata = item.metadata ? JSON.parse(item.metadata) : null
            } catch {
                metadata = null
            }

            const premiumKey = `${item.coveragecode}_PREM`
            const prData = apiResponse.suggestionoutput?.calcoutput?.PR as
                | Record<string, Record<string, number>>
                | undefined
            const premiumValue = prData?.[premiumKey]?.['0'] || 0

            const isFree = metadata?.coveragetype === 'free'
            const amount =
                premiumValue > 0 ? premiumValue : Number(metadata?.amount) || 0

            // Get bilingual name and description
            const bilingualName = getCoverNameBiLingual(
                item.keywordcaption || item.keyword,
                item.metadata || null
            )
            const bilingualDescription = getCoverDescriptionBiLingual(
                item.metadata || null
            )

            return {
                id: item.coveragecode || `cover-${index}`,
                name: item.keywordcaption || item.keyword,
                price: isFree ? ('FREE' as const) : amount,
                included: isFree,
                hasInfo: true,
                amount: amount,
                isPercentage: false,
                metadata: {
                    ...metadata,
                    coverKeyword: item.keyword, // Store the keyword for dependency matching
                    bilingualName, // Store bilingual name
                    bilingualDescription, // Store bilingual description
                },
            }
        })
        .sort((a, b) => {
            if (a.included === b.included) return 0
            return a.included ? -1 : 1
        })

    // Create normalized language key (e.g. 'ar-SA' -> 'ar-SA' to match map keys if needed,
    // but map uses specific keys. We need to match what createCompanyCodeToNameMap keys.
    // map uses 'en' and 'ar-SA'.

    // Determine company name lookup key
    // If currentAppLang starts with 'ar', use 'ar-SA', else 'en'
    const companyLangKey = currentAppLang.toLowerCase().startsWith('ar')
        ? 'ar-SA'
        : 'en'

    const companyCode =
        (inputParams?.companycode as string) ||
        apiResponse.companycode ||
        'FALBROKER'

    const companyName =
        companyNamesMap?.get(companyCode)?.[companyLangKey] || companyCode

    // Get translated product name
    const productName = getTranslatedProductName(
        apiResponse.productname || `-`,
        apiResponse.metadata,
        currentAppLang
    )

    // Extract deductible configuration from productkeyword
    const deductibleKeyword = (apiResponse.productkeyword || []).find(
        (item) => item.keyword === 'DEDUCTIBLE'
    )

    let deductibleConfig: QuoteData['deductibleConfig'] = undefined

    if (deductibleKeyword) {
        const defaultValue = deductibleKeyword.defaultvalue
            ? Number(deductibleKeyword.defaultvalue)
            : 250

        deductibleConfig = {
            hasDeductible: true,
            options: [],
            defaultValue: defaultValue,
        }
    }

    return {
        id: apiResponse.suggestioncode || String(apiResponse.productid),
        companyName: companyName,
        companyLogo: '',
        insuranceName: productName,
        sumInsured,
        rating: 3,
        badges: badges, // Dynamic badges from lob and sublob
        pricing: {
            basicPremium,
            noClaimDiscount: ncdAmount,
            vat: vatAmount,
            totalPrice: totalPremium,
            grossPremiumAfterDisc,
            vatPercent,
        },
        deductible:
            Number(inputParams?.DEDUCTIBLE) ||
            deductibleConfig?.defaultValue ||
            0,
        deductibleConfig,
        covers,
        collapsedCovers: covers.length > 4 ? covers.length - 4 : undefined,
        sublob: sublob,
        repairType: repairType,
        apiResponse: apiResponse,
    }
}

/**
 * Calculates the premium amount based on selected paid coverages
 */
export const calculatePremiumWithCoverages = ({
    basePremium,
    selectedCoverages,
    vatPercent = 0,
    originalGrossPremiumAfterDisc = 0,
}: {
    basePremium: number
    selectedCoverages: { amount?: number; isPercentage?: boolean }[]
    vatPercent?: number
    originalGrossPremiumAfterDisc?: number
}): {
    coveragesTotal: number
    updatedBasePremium: number
    grossPremiumAfterDisc: number
    vat: number
    totalPremium: number
} => {
    // Calculate total from selected paid coverages
    let coveragesTotal = 0
    selectedCoverages.forEach((coverage) => {
        if (coverage.amount) {
            if (coverage.isPercentage) {
                // If percentage, calculate based on base premium
                coveragesTotal += basePremium * (coverage.amount / 100)
            } else {
                // Fixed amount
                coveragesTotal += coverage.amount
            }
        }
    })

    // Basic Premium stays intact (for display purposes)
    const updatedBasePremium = basePremium

    // Calculate GROSSPREMIUMAFTERDISC using the original value from API + selected coverages
    // Round to nearest integer
    const grossPremiumAfterDisc = roundToNearestInteger(
        originalGrossPremiumAfterDisc + coveragesTotal
    )

    // Calculate VAT based on GROSSPREMIUMAFTERDISC * TAX_1
    // Note: vatPercent is already in decimal form (e.g., 0.15 for 15%), so no need to divide by 100
    // Round to nearest integer
    const vat = roundToNearestInteger(grossPremiumAfterDisc * vatPercent)

    // Total Premium (Insure Now) = GROSSPREMIUMAFTERDISC + VAT
    // Round to nearest integer
    const totalPremium = roundToNearestInteger(grossPremiumAfterDisc + vat)

    return {
        coveragesTotal: roundToNearestInteger(coveragesTotal),
        updatedBasePremium,
        grossPremiumAfterDisc,
        vat,
        totalPremium,
    }
}

/**
 * Extracts unique insurance company names from merged products (quotes)
 * Only returns companies that are present in the actual quotes
 */
export const extractUniqueCompanies = (
    mergedProducts: MergedProduct[] | null | undefined,
    companyNamesMap: Map<string, Record<string, string>>,
    language: string = 'en-US'
): string[] => {
    if (!mergedProducts || !Array.isArray(mergedProducts)) {
        return []
    }

    const langKey = language.toLowerCase().startsWith('ar') ? 'ar-SA' : 'en'
    const uniqueCompanies = new Set<string>()

    mergedProducts.forEach((product) => {
        // Use the same logic as mapMergedProductToQuoteData to get company code
        const inputParams = product.suggestionoutput?.inputstring?.inputparams
        const companyCode =
            (inputParams?.companycode as string) ||
            product.companycode ||
            'FALBROKER'

        if (companyCode) {
            const companyName = companyNamesMap.get(companyCode)?.[langKey]
            if (companyName) {
                uniqueCompanies.add(companyName)
            }
        }
    })

    return Array.from(uniqueCompanies).sort()
}

export const getCoverDependencyQuestions = (
    coverageKeyword: string,
    productkeyworddependency: KeyDependencyRule[],
    productkeyword: KeywordConfig[]
): KeywordConfig[] => {
    if (!coverageKeyword || !productkeyworddependency || !productkeyword) {
        return []
    }

    // Step 1: Filter dependencies where changedkeyword matches the selected coverage
    const filteredDependencies = productkeyworddependency.filter(
        (dep) => dep.changedkeyword === coverageKeyword
    )

    // Step 2: Get the actionedkeywords from filtered dependencies
    const actionedKeywords = filteredDependencies.map(
        (dep) => dep.actionedkeyword
    )

    // Step 3: Find the actual questions from productkeyword
    const questions = productkeyword.filter((kw) =>
        actionedKeywords.includes(kw.keyword)
    )

    return questions
}

/**
 * Extracts unique deductible options from merged products
 */
export const extractUniqueDeductibles = (
    mergedProducts: MergedProduct[] | null | undefined
): number[] => {
    if (!mergedProducts || !Array.isArray(mergedProducts)) {
        return []
    }

    const deductibles = new Set<number>()

    mergedProducts.forEach((product) => {
        if (Array.isArray(product.productkeywordvalue)) {
            product.productkeywordvalue
                .filter((item) => item.keyword === 'DEDUCTIBLE')
                .forEach((item) => {
                    const value = Number(item.keywordvalue)
                    if (!isNaN(value) && value > 0) {
                        deductibles.add(value)
                    }
                })
        }
    })

    return Array.from(deductibles).sort((a, b) => a - b)
}

/**
 * Extracts unique cover options from merged products
 */
export const extractUniqueCovers = (
    mergedProducts: MergedProduct[] | null | undefined
): string[] => {
    if (!mergedProducts || !Array.isArray(mergedProducts)) {
        return []
    }

    const covers = new Set<string>()

    mergedProducts.forEach((product) => {
        if (Array.isArray(product.productkeyword)) {
            product.productkeyword
                .filter(
                    (item) =>
                        item.coveragecode && item.keyword.endsWith('_FLAG')
                )
                .forEach((item) => {
                    if (item.keywordcaption) {
                        covers.add(item.keywordcaption)
                    }
                })
        }
    })

    return Array.from(covers).sort()
}

/**
 * Extracts unique repair types from merged products
 */
export const extractUniqueRepairTypes = (
    mergedProducts: MergedProduct[] | null | undefined
): string[] => {
    if (!mergedProducts || !Array.isArray(mergedProducts)) {
        return []
    }

    const repairTypes = new Set<string>()

    mergedProducts.forEach((product) => {
        const inputParams = product.suggestionoutput?.inputstring?.inputparams
        const repairType = inputParams?.REPAIRTYPE
        if (repairType && typeof repairType === 'string') {
            // Add the formatted label (e.g., "Agency", "Workshop")
            repairTypes.add(formatBadgeLabel(repairType))
        }
    })

    return Array.from(repairTypes).sort()
}

/**
 * Extracts unique sub-LOBs (Insurance Products) from merged products
 */
export const extractUniqueSubLobs = (
    mergedProducts: MergedProduct[] | null | undefined
): string[] => {
    if (!mergedProducts || !Array.isArray(mergedProducts)) {
        return []
    }

    const sublobs = new Set<string>()

    mergedProducts.forEach((product) => {
        const sublob = product.sublob
            ? String(product.sublob)
            : product.suggestionoutput?.inputstring?.sublob
              ? String(product.suggestionoutput.inputstring.sublob)
              : undefined

        if (sublob) {
            // Add the formatted label (e.g., "Comprehensive", "TPL", "TPL+")
            sublobs.add(formatBadgeLabel(sublob))
        }
    })

    return Array.from(sublobs).sort()
}

/**
 * Gets dependency questions for a given coverage keyword
 * @param coverageKeyword - The coverage keyword (e.g., "GEOEXT_FLAG")
 * @param dependencies - Array of KeyDependencyRule from productkeyworddependency
 * @param keywords - Array of KeywordConfig from productkeyword
 * @returns Array of keyword configurations for questions to display
 */
// export const getCoverDependencyQuestions = (
//     coverageKeyword: string,
//     dependencies: KeywordValue[],
//     product: T[] | null | undefined
// ): T[] => {
//     if (!dependencies || !keywords) return []

//     // Find all dependencies where changedkeyword matches the coverage
//     // and actiontotake is 'SHOW'
//     const dependencyQuestions = dependencies
//         .filter((dep) => dep.changedkeyword === coverageKeyword)
//         .map((dep) => dep.actionedkeyword)

//     // Return full keyword configs for these questions
//     return keywords.filter((kw) => dependencyQuestions.includes(kw.keyword))
// }

/**
 * Gets the default value for a keyword from productkeywordvalue
 * @param keyword - The keyword to search for
 * @param keywordValues - Array from productkeywordvalue
 * @returns The default value or null
 */
export const getKeywordDefaultValue = (
    keyword: string,
    keywordValues:
        | Array<{
              keyword: string
              keywordvalue: string
              defaultselected?: boolean
          }>
        | null
        | undefined
): string | null => {
    if (!keywordValues) return null

    const defaultOption = keywordValues.find(
        (item) => item.keyword === keyword && item.defaultselected
    )

    return defaultOption?.keywordvalue || null
}

/**
 * Gets list options for a keyword with bilingual support
 * @param keyword - The keyword to search for
 * @param keywordValues - Array from productkeywordvalue
 * @returns Array of options with value and bilingual display text
 */
export const getKeywordListOptionsBiLingual = (
    keyword: string,
    keywordValues:
        | Array<{
              keyword: string
              keywordvalue: string
              keyworddisplay: string
              metadata?: string | null
          }>
        | null
        | undefined
): Array<{ value: string; display: { en: string; ar: string } }> => {
    if (!keywordValues) return []

    return keywordValues
        .filter((item) => item.keyword === keyword)
        .map((item) => {
            // Try to extract bilingual data from metadata
            const metadata = parseMetadata<{ arSA_display?: string }>(
                item.metadata || null
            )
            const arDisplay = metadata?.arSA_display || item.keyworddisplay

            return {
                value: item.keywordvalue,
                display: {
                    en: item.keyworddisplay,
                    ar: arDisplay,
                },
            }
        })
}

/**
 * Extracts price from a keyword option's metadata
 * @param keyword - The keyword to search for
 * @param value - The specific value to find
 * @param keywordValues - Array from productkeywordvalue
 * @returns The price or null
 */
export const getKeywordOptionPrice = (
    keyword: string,
    value: string,
    keywordValues:
        | Array<{
              keyword: string
              keywordvalue: string
              metadata?: string | null
          }>
        | null
        | undefined
): number | null => {
    if (!keywordValues) return null

    const option = keywordValues.find(
        (item) => item.keyword === keyword && item.keywordvalue === value
    )

    if (!option?.metadata) return null

    const metadata = parseMetadata<{ price?: number | string }>(option.metadata)

    // Handle price as either string or number
    if (metadata?.price !== undefined && metadata?.price !== null) {
        const price =
            typeof metadata.price === 'string'
                ? parseFloat(metadata.price)
                : metadata.price
        return isNaN(price) ? null : price
    }

    return null
}

/**
 * Gets bilingual cover name from keyword caption and metadata
 * @param keywordCaption - The default caption
 * @param metadata - The metadata string
 * @returns Bilingual name object
 */
export const getCoverNameBiLingual = (
    keywordCaption: string,
    metadata: string | null
): { en: string; ar: string } => {
    const parsed = parseMetadata<{
        arSA_caption?: string
        langtranslation?: LangTranslation[]
    }>(metadata)

    // Try to get Arabic from langtranslation array first
    const arFromLangTranslation = parsed?.langtranslation?.find(
        (t) => t.ln?.toLowerCase() === 'ar-sa'
    )?.value

    return {
        en: keywordCaption,
        ar: arFromLangTranslation || parsed?.arSA_caption || keywordCaption,
    }
}

/**
 * Gets bilingual cover description/tooltip from metadata
 * @param metadata - The metadata string
 * @returns Bilingual description/tooltip object
 */
export const getCoverDescriptionBiLingual = (
    metadata: string | null
): { en: string; ar: string } | null => {
    const parsed = parseMetadata<{
        coverdescription?: string
        tooltip?: {
            value: string
            langtranslation?: LangTranslation[]
        }
    }>(metadata)

    if (!parsed) return null

    // Get tooltip translations
    const tooltipEn = parsed.tooltip?.value || parsed.coverdescription || ''
    const tooltipAr =
        parsed.tooltip?.langtranslation?.find(
            (t) => t.ln?.toLowerCase() === 'ar-sa'
        )?.value || tooltipEn

    return {
        en: tooltipEn,
        ar: tooltipAr,
    }
}

/**
 * Maps QuoteData to InsuranceQuote format for CompareQuoteDetails component
 * @param quote - The quote data to transform
 * @returns Transformed insurance quote compatible with comparison drawer
 */
export const mapQuoteDataToInsuranceQuote = (
    quote: QuoteData
): InsuranceQuote => {
    console.log(quote)
    // Helper to normalize cover names for flexible matching
    const normalizeCoverName = (name: string): string => {
        return name.toLowerCase().replace(/[^a-z]/g, '')
    }

    // Map cover items to the expected structure with flexible name matching
    const coverMapping: Record<string, keyof InsuranceQuote['covers']> = {}

    // Create flexible mappings
    const addMapping = (
        possibleNames: string[],
        key: keyof InsuranceQuote['covers']
    ) => {
        possibleNames.forEach((name) => {
            coverMapping[normalizeCoverName(name)] = key
        })
    }

    addMapping(['Natural Disasters', 'Natural Disaster'], 'naturalDisasters')
    addMapping(
        ['Theft and Fire', 'Theft & Fire', 'Fire and Theft'],
        'theftAndFire'
    )
    addMapping(
        ['Towing Services', 'Towing Service', 'Towing'],
        'towingServices'
    )
    addMapping(['Car Replacement', 'Replacement Car'], 'carReplacement')
    addMapping(['Roadside Assistance', 'Road Assistance'], 'roadsideAssistance')
    addMapping(['Unnamed Driver', 'Unnamed Drivers'], 'unnamedDriver')
    addMapping(
        ['Geographical Extension', 'Geographic Extension', 'Geo Extension'],
        'geographicalExtension'
    )

    const covers: InsuranceQuote['covers'] = {
        naturalDisasters: 'unavailable',
        theftAndFire: 'unavailable',
        towingServices: 'unavailable',
        carReplacement: 'unavailable',
        roadsideAssistance: 'unavailable',
        geographicalExtension: 'N/A',
        unnamedDriver: 'unavailable',
    }

    // Map quote covers to insurance quote covers with flexible matching
    quote.covers.forEach((cover) => {
        const normalizedName = normalizeCoverName(cover.name)
        const mappedKey = coverMapping[normalizedName]

        if (mappedKey) {
            if (mappedKey === 'geographicalExtension') {
                // For geographical extension, check if there's text info in metadata
                const metadata = cover.metadata as
                    | { text?: string; [key: string]: unknown }
                    | undefined
                covers.geographicalExtension = cover.included
                    ? metadata?.text || 'available'
                    : 'N/A'
            } else {
                covers[mappedKey] = cover.included ? 'available' : 'unavailable'
            }
        }
    })

    // Calculate other discounts from pricing data (if available)
    const otherDiscounts = quote.pricing.grossPremiumAfterDisc
        ? Math.max(
              0,
              quote.pricing.basicPremium -
                  quote.pricing.noClaimDiscount -
                  quote.pricing.grossPremiumAfterDisc
          )
        : 0

    return {
        id: quote.id,
        productName: quote.insuranceName,
        companyName: quote.companyName,
        companyLogo: quote.companyLogo,
        productType:
            quote.sublob === 'COMPREHENSIVE'
                ? 'Comp'
                : quote.sublob === 'TPLPLUS'
                  ? 'TPL+'
                  : 'TPL',
        basicPremium: quote.pricing.basicPremium,
        noClaimDiscount: quote.pricing.noClaimDiscount,
        otherDiscounts: otherDiscounts,
        totalPolicyPremium: quote.pricing.totalPrice,
        coverageDetails: {
            vehicleOwnDamage: 'available',
            thirdPartyLiability: 'Included',
            agencyRepair:
                quote.repairType === 'Agency' ? 'available' : 'unavailable',
            deductible: `${quote.deductible.toLocaleString()} SAR`,
            sumInsured: `${quote.sumInsured.toLocaleString()} SAR`,
        },
        insurerStrength: {
            claimSettlementRatio: 'N/A',
            solvencyRatio: 'N/A',
            financialStrengthRating: 'N/A',
            authorizedRepairWorkshops: 0,
            customerSatisfactionIndex: 'N/A',
        },
        covers,
    }
}
