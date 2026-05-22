import { useQuery } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { useAxiosInstance } from '../../../lib/http/useAxiosInstance'
import { GlobalStore } from '../../../store/GlobalStore'
import { JourneyStore } from '../../../store/JourneyStore'
import type {
    ModuleFormFieldAPIResponse,
    UseGetCardsListingReturn,
} from '../types'

export const useGetCardsListing = (): UseGetCardsListingReturn => {
    const { authAxios } = useAxiosInstance()
    const { journeyData } = JourneyStore()

    const { data, isLoading, refetch, error } =
        useQuery<ModuleFormFieldAPIResponse>({
            queryKey: ['cardsListing', journeyData?.JOURNEYID],
            queryFn: async () => {
                const companyCode =
                    GlobalStore.getState().SystemStorage.COMPANYCODE

                const vehicleInfo = journeyData?.vehicleInfo
                const personInfo = journeyData?.personBasicInfo

                const dynamicParams: Record<string, unknown> = {
                    companycode: companyCode,
                    lob: 'MOTO',
                }

                if (vehicleInfo) {
                    if (vehicleInfo.vehicleClassCode) {
                        dynamicParams.vehicleClassCode =
                            vehicleInfo.vehicleClassCode
                    }
                    if (vehicleInfo.bodyTypeCode) {
                        dynamicParams.bodyTypeCode = vehicleInfo.bodyTypeCode
                    }
                    if (vehicleInfo.make) {
                        dynamicParams.make = vehicleInfo.make
                    }
                    if (vehicleInfo.modelYear) {
                        dynamicParams.modelYear = vehicleInfo.modelYear
                    }
                }

                if (journeyData?.vehicleValue) {
                    dynamicParams.vehicleValue = journeyData.vehicleValue
                }

                if (personInfo) {
                    if (personInfo.nationalityCode) {
                        dynamicParams.nationalityCode =
                            personInfo.nationalityCode
                    }
                }

                if (journeyData?.JOURNEYID) {
                    dynamicParams.journeyId = journeyData.JOURNEYID
                }
                if (journeyData?.PROSPECTID) {
                    dynamicParams.prospectId = journeyData.PROSPECTID
                }

                const requestBody = {
                    module: 'BUYSELLTRANSACTION',
                    moduleformcode: 'VQDS',
                    apiheaders: '',
                    apirequest: JSON.stringify({
                        productid: 0,
                        riderid: 0,
                        lob: 'MOTO',
                        companycode: companyCode,
                        param: {
                            companycode: companyCode,
                        },
                    }),
                    moduleapicode: 'GPML',
                    param: dynamicParams,
                    productid: null,
                    riderid: null,
                    lob: null,
                    sublob: null,
                    transactioncode: null,
                    calcstep: null,
                    effectivedate: null,
                    prodtype: null,
                    versionid: null,
                    companycode: null,
                    attributeupdate: [],
                }

                const response =
                    await authAxios.post<ModuleFormFieldAPIResponse>(
                        '/UIConfig/api/GetModuleFormFieldAPIDetails',
                        requestBody
                    )

                return response.data
            },
        })

    if (error) {
        toast.error('Error fetching cards listing data')
    }

    return {
        data,
        loading: isLoading,
        refetch,
    }
}
