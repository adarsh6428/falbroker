import { useQuery } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { useAxiosInstance } from '../../../lib/http/useAxiosInstance'
import { GlobalStore } from '../../../store/GlobalStore'
import { JourneyStore } from '../../../store/JourneyStore'
import type { CompanyDataResp } from '../types'

interface UseGetCompanyNamesListReturn {
    data: CompanyDataResp[] | undefined
    loading: boolean
    refetch: () => void
}

export const useGetCompanyNamesList = (): UseGetCompanyNamesListReturn => {
    const { authAxios } = useAxiosInstance()
    const { journeyData } = JourneyStore()

    const { data, isLoading, refetch, error } = useQuery({
        queryKey: ['companyNamesList', journeyData?.JOURNEYID],
        queryFn: async () => {
            // Get system-level config from GlobalStore
            const companyCode = GlobalStore.getState().SystemStorage.COMPANYCODE

            // Extract relevant data from JourneyStore
            const vehicleInfo = journeyData?.vehicleInfo
            const personInfo = journeyData?.personBasicInfo
            const addressInfo = journeyData?.personNationalAddressInfo

            // Build dynamic filter parameters from JourneyStore
            const filterparam: Record<string, unknown> = {}

            // Add vehicle-related filters if available
            if (vehicleInfo) {
                if (vehicleInfo.vehicleClassCode) {
                    filterparam.vehicleClassCode = vehicleInfo.vehicleClassCode
                }
                if (vehicleInfo.bodyTypeCode) {
                    filterparam.bodyTypeCode = vehicleInfo.bodyTypeCode
                }
                if (vehicleInfo.modelYear) {
                    filterparam.modelYear = vehicleInfo.modelYear
                }
                if (vehicleInfo.make) {
                    filterparam.make = vehicleInfo.make
                }
            }

            // Add region/location filters if available
            if (addressInfo?.Addresses?.[0]) {
                const primaryAddress =
                    addressInfo.Addresses.find(
                        (addr) => addr.IsPrimaryAddress === 'true'
                    ) || addressInfo.Addresses[0]

                if (primaryAddress.RegionID) {
                    filterparam.regionId = primaryAddress.RegionID
                }
                if (primaryAddress.CityID) {
                    filterparam.cityId = primaryAddress.CityID
                }
            }

            // Add journey identifiers
            if (journeyData?.JOURNEYID) {
                filterparam.journeyId = journeyData.JOURNEYID
            }
            if (journeyData?.PROSPECTID) {
                filterparam.prospectId = journeyData.PROSPECTID
            }

            // Build dynamic param object
            const dynamicParams: Record<string, unknown> = {
                lob: 'MOTO', // Line of business
                companycode: companyCode,
            }

            // Add vehicle value if available
            if (journeyData?.vehicleValue) {
                dynamicParams.vehicleValue = journeyData.vehicleValue
            }

            // Add person details if available
            if (personInfo) {
                if (personInfo.nationalityCode) {
                    dynamicParams.nationalityCode = personInfo.nationalityCode
                }
            }

            const requestBody = {
                module: 'BUYSELLTRANSACTION',
                moduleformcode: 'VQDS',
                apiheaders: '',
                apirequest: JSON.stringify({
                    filterparam,
                    inforequired: { INSURERDETAILS: '' },
                    companycode: companyCode,
                }),
                moduleapicode: 'GAIL',
                param: dynamicParams,
            }

            const response = await authAxios.post(
                '/UIConfig/api/GetModuleFormFieldAPIDetails',
                requestBody
            )

            // Type assertion to help TypeScript understand the structure
            const respData = response.data as {
                response: {
                    moduleformapiresplst: Array<{
                        result: { response: unknown }
                    }>
                }
            }

            return respData.response.moduleformapiresplst[0].result
                .response as CompanyDataResp[]
        },
    })

    // Handle error with toast
    if (error) {
        toast.error('Error fetching company names list')
    }

    return {
        data,
        loading: isLoading,
        refetch,
    }
}
