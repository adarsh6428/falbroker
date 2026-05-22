import { useQuery } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import type { Language } from 'src/context/Language'
import { useAxiosInstance } from '../../../lib/http/useAxiosInstance'
import { GlobalStore } from '../../../store/GlobalStore'
import { JourneyStore } from '../../../store/JourneyStore'
import { DEFAULT_DEDUCTIBLE } from '../constants'
import type {
    AddressInfo,
    UseGetProductListingReturn,
    VehicleInfo,
} from '../types'
import type { ProductCover } from '../types/ProductSuggestion.types'

/**
 * Helper function to calculate age from birth date
 */
const calculateAge = (birthDateString: string): number => {
    const birthDate = new Date(birthDateString)
    const today = new Date()
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()
    if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
        age--
    }
    return age
}

/**
 * Helper function to calculate vehicle age from model year
 */
const calculateVehicleAge = (modelYear: string): number => {
    const currentYear = new Date().getFullYear()
    return currentYear - parseInt(modelYear, 10)
}

/**
 * Helper function to construct address from address info
 */
const constructAddress = (
    addressInfo: AddressInfo | undefined,
    language: Language
): string => {
    if (
        !addressInfo ||
        !addressInfo.Addresses ||
        addressInfo.Addresses.length === 0
    ) {
        return ''
    }

    const primaryAddress =
        addressInfo.Addresses.find(
            (addr) => addr.IsPrimaryAddress === 'true'
        ) || addressInfo.Addresses[0]

    if (language === 'ar-SA') {
        return primaryAddress.fullAddressNameAr || ''
    }

    return primaryAddress.fullAddressNameEn || ''
}

/**
 * Helper function to construct Arabic plate number
 */
const constructArabicPlateNumber = (
    vehicleInfo: VehicleInfo | undefined
): string => {
    if (!vehicleInfo) return ''

    const { plateText1, plateText2, plateText3 } = vehicleInfo
    if (plateText1 && plateText2 && plateText3) {
        return `${plateText1} ${plateText2} ${plateText3}`
    }

    return ''
}

export const useGetProductListing = (): UseGetProductListingReturn => {
    const { authAxios } = useAxiosInstance()
    const { journeyData } = JourneyStore()

    const { data, isLoading, refetch, error } = useQuery<ProductCover>({
        queryKey: ['productListing', journeyData?.JOURNEYID],
        enabled: !!(
            journeyData?.vehicleInfo?.vehicleIDNumber &&
            journeyData?.personBasicInfo
        ),
        queryFn: async () => {
            const companyCode = GlobalStore.getState().SystemStorage.COMPANYCODE

            const vehicleInfo = journeyData?.vehicleInfo
            const personInfo = journeyData?.personBasicInfo
            const addressInfo = journeyData?.personNationalAddressInfo

            const proposerAge = personInfo?.birthDateG
                ? calculateAge(personInfo.birthDateG)
                : 30

            const vehicleAge = vehicleInfo?.modelYear
                ? calculateVehicleAge(vehicleInfo.modelYear)
                : 0

            const sumInsured = (journeyData?.vehicleValue as number) || 100000

            const vehicleSequenceNo = vehicleInfo?.vehicleList
                ?.vehicleSequenceNo
                ? parseInt(vehicleInfo.vehicleList.vehicleSequenceNo, 10)
                : 0

            const englishAddress = constructAddress(addressInfo, 'en') || ''
            const arabicAddress = constructAddress(addressInfo, 'ar-SA') || ''

            const arabicPlateNo = constructArabicPlateNumber(vehicleInfo) || ''

            const apiParams: Record<string, unknown> = {
                PROPOSERAGE: proposerAge,
                PR_SI: sumInsured,
                lob: 'MOTO',
                companycode: companyCode,
                calcstep: 'NBQUOTE',
                suggestionmethod: 'SUITABILITY',
                productid: 0,
                riderid: 0,
                PANAMEDPA_FLAG: 'N',
                ND_FLAG: 'N',
                PAOD_FLAG: 'N',
                ODACCTHFT_FLAG: 'N',
                TP_FLAG: 'N',
                GEOEXT_FLAG: 'N',
                RSABASIC_FLAG: 'N',
                NCDCODE: '1',
                VEHICLEAGE: vehicleAge,
                VEHICLECLASSCODE: vehicleInfo?.vehicleClassCode
                    ? parseInt(vehicleInfo.vehicleClassCode, 10)
                    : 6,
                REGIONCODE: '1',
                BODYTYPECODE: vehicleInfo?.bodyTypeCode,
                MAKE: vehicleInfo?.make,
                MODEL: vehicleInfo?.modelCode || vehicleInfo?.model,
                MODELYEAR: vehicleInfo?.modelYear,
                PLATENO: vehicleInfo?.plateNumber || '',
                ARABIC_PLATENO: arabicPlateNo,
                SEQCUSTNO: vehicleSequenceNo,
                ADDRESS: englishAddress,
                ARABIC_ADDRESS: arabicAddress,
                PROPOSERNAME: personInfo?.firstName || '',
                PROPOSERMIDDLENAME: personInfo?.grandFatherName || '',
                PROPOSERLASTNAME: personInfo?.familyName || '',
                ARABIC_PROPOSERLASTNAME: personInfo?.familyNameT || '',
                ELMMODLECODE:
                    journeyData?.vehicleMakeModelData?.col_elmmodelcode,
                ELMMAKECODE: journeyData?.vehicleMakeModelData?.col_elmmakecode,
                DEDUCTIBLE: String(DEFAULT_DEDUCTIBLE),
                MARITALSTATUS: 'SINGLE',
                EDUCATIONCODE: 1,
                param: {
                    PROPOSERAGE: proposerAge,
                    PR_SI: sumInsured,
                },
            }

            if (journeyData?.JOURNEYID) {
                apiParams.journeyId = journeyData.JOURNEYID
            }
            if (journeyData?.PROSPECTID) {
                apiParams.prospectId = journeyData.PROSPECTID
            }
            if (journeyData?.NationalID) {
                apiParams.nationalId = journeyData.NationalID
            }

            const requestBody = {
                module: 'BUYSELLTRANSACTION',
                moduleformcode: 'VQDS',
                apiheaders: '',
                apirequest: JSON.stringify({
                    productid: '0',
                    riderid: '0',
                    lob: 'MOTO',
                    companycode: companyCode,
                    calcstep: 'NBQUOTE',
                    suggestionmethod: 'SUITABILITY',
                    param: apiParams,
                }),
                moduleapicode: 'GPS',
                param: apiParams,
                attributeupdate: [],
            }

            const response = await authAxios.post(
                '/UIConfig/api/GetModuleFormFieldAPIDetails',
                requestBody
            )

            const typedResponse = response.data as {
                response: {
                    moduleformapiresplst: Array<{
                        result: {
                            response: {
                                SuggestedProductList: ProductCover
                            }
                        }
                    }>
                }
            }

            const result =
                typedResponse.response.moduleformapiresplst[0].result.response
                    .SuggestedProductList

            return result
        },
    })

    if (error) {
        console.error('❌ getProductListing ERROR:', error)
        toast.error('Error fetching product listing')
    }

    return {
        data,
        loading: isLoading,
        refetch,
    }
}
