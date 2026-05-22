import { useMemo } from 'react'
import type { VehicleRateAPIData } from '../types'
import type {
    MergedProduct,
    ProductMasterItem,
    SuggestionItem,
} from '../types/ProductSuggestion.types'
import { useGetAllCoversList } from './getAllCoversList'
import { useGetBodyTypeVehicleClass } from './getBodyTypeVehicleClass'
import { useGetCardsListing } from './getCardsListing'
import { useGetCompanyNamesList } from './getCompanyList'
import { useGetProductListing } from './getProductListing'
import { useGetAllProductCovers } from './useGetAllProductCovers'

export interface ProductListingParams {
    PROPOSERAGE: number
    PR_SI: number
    PANAMEDPA_FLAG: string
    ND_FLAG: string
    PAOD_FLAG: string
    ODACCTHFT_FLAG: string
    TP_FLAG: string
    GEOEXT_FLAG: string
    RSABASIC_FLAG: string
    NCDCODE: string
    VEHICLEAGE: number
    VEHICLECLASSCODE: number
    REGIONCODE: string
    BODYTYPECODE: number
    MAKE: string
    MODEL: string
    MODELYEAR: string
    PLATENO: string
    ARABIC_PLATENO: string
    SEQCUSTNO: number
    ADDRESS: string
    ARABIC_ADDRESS: string
    PROPOSERNAME: string
    PROPOSERMIDDLENAME: string
    PROPOSERLASTNAME: string
    ARABIC_PROPOSERLASTNAME: string
    ELMMODLECODE: string
    ELMMAKECODE: string
    DEDUCTIBLE: string
    MARITALSTATUS: string
    EDUCATIONCODE: number
}

interface QuotesListingData {
    companies: unknown
    covers: unknown
    bodyTypeVehicleClass: VehicleRateAPIData[] | undefined
    cards: unknown
    productListing: unknown
    mergedProducts: MergedProduct[]
}

interface UseQuotesListingDataReturn {
    data: QuotesListingData
    loading: boolean
    isReady: boolean
}

export const useQuotesListingData = (): UseQuotesListingDataReturn => {
    const { data: companyNamesList, loading: companiesLoading } =
        useGetCompanyNamesList()

    const { data: coversList, loading: coversLoading } = useGetAllCoversList()

    const { data: bodyTypeVehicleClassData, loading: bodyTypeLoading } =
        useGetBodyTypeVehicleClass()

    const { data: cardsListingData, loading: cardsLoading } =
        useGetCardsListing()

    const { data: productListingData, loading: productListingLoading } =
        useGetProductListing()

    // Extract product IDs from product listing data
    const productIds = useMemo(() => {
        if (!productListingData || !Array.isArray(productListingData)) {
            return []
        }
        const ids = productListingData
            .map(
                (item: SuggestionItem) =>
                    item?.suggestionoutput?.inputstring?.productid || ''
            )
            .filter((id): id is string => !!id)
        return ids
    }, [productListingData])

    // Fetch all product covers in parallel
    const {
        data: productCoversMap,
        loading: productCoversLoading,
        allLoaded: productCoversLoaded,
    } = useGetAllProductCovers({
        productIds,
        enabled: productIds.length > 0,
    })

    // Combine loading states
    const loading =
        companiesLoading ||
        coversLoading ||
        bodyTypeLoading ||
        cardsLoading ||
        productListingLoading ||
        productCoversLoading

    // Check if all data is ready
    const isReady = !!(
        companyNamesList &&
        coversList &&
        bodyTypeVehicleClassData &&
        cardsListingData &&
        productListingData &&
        productCoversLoaded
    )

    // Merge products logic
    // GPS: SuggestedProductList from productListingData
    // GPML: productMaster from cardsListingData
    // CCRUDG: coverdata from coversList
    const mergedProducts: MergedProduct[] = (() => {
        if (!productListingData || !cardsListingData || !coversList) {
            return []
        }

        const suggestedList = Array.isArray(productListingData)
            ? productListingData
            : []

        // Extract productMaster from the API response structure
        const cardsApiResponse = cardsListingData as {
            response?: {
                moduleformapiresplst?: Array<{
                    result?: { response?: unknown }
                }>
            }
        }

        const productMaster = Array.isArray(cardsListingData)
            ? (cardsListingData as ProductMasterItem[])
            : Array.isArray(
                    cardsApiResponse?.response?.moduleformapiresplst?.[0]
                        ?.result?.response
                )
              ? (cardsApiResponse.response.moduleformapiresplst[0].result
                    .response as ProductMasterItem[])
              : []

        const merged = suggestedList.map((suggestion: SuggestionItem) => {
            const productId =
                suggestion?.suggestionoutput?.inputstring?.productid || ''
            const matchingProduct = productMaster.find(
                (p: ProductMasterItem) =>
                    String(p.productid) === String(productId)
            )

            // Get product covers data from the map
            const productCoversData = productCoversMap.get(productId)

            return {
                ...suggestion,
                productid: productId,
                productname: matchingProduct?.productname,
                description: matchingProduct?.description,
                ...matchingProduct,
                ...productCoversData,
            }
        })

        return merged as unknown as MergedProduct[]
    })()

    return {
        data: {
            companies: companyNamesList,
            covers: coversList,
            bodyTypeVehicleClass: bodyTypeVehicleClassData,
            cards: cardsListingData,
            productListing: productListingData,
            mergedProducts,
        },
        loading,
        isReady,
    }
}
