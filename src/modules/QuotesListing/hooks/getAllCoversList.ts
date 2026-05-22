import { useQuery } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { useAxiosInstance } from '../../../lib/http/useAxiosInstance'
import { GlobalStore } from '../../../store/GlobalStore'
import { JourneyStore } from '../../../store/JourneyStore'
import type {
    ModuleFormFieldAPIResponse,
    UseGetAllCoversListReturn,
} from '../types'

export const useGetAllCoversList = (): UseGetAllCoversListReturn => {
    const { authAxios } = useAxiosInstance()
    const { journeyData } = JourneyStore()

    const { data, isLoading, refetch, error } = useQuery({
        queryKey: ['allCoversList', journeyData?.JOURNEYID],
        queryFn: async () => {
            const companyCode = GlobalStore.getState().SystemStorage.COMPANYCODE

            const vehicleInfo = journeyData?.vehicleInfo
            const personInfo = journeyData?.personBasicInfo

            const conditions: string[] = []

            if (vehicleInfo?.vehicleClassCode) {
                conditions.push(
                    `vehicleclasscode='${vehicleInfo.vehicleClassCode}'`
                )
            }
            if (vehicleInfo?.bodyTypeCode) {
                conditions.push(`bodytypecode='${vehicleInfo.bodyTypeCode}'`)
            }

            const conditionsString =
                conditions.length > 0 ? conditions.join(' AND ') : '@conditions'

            const filterparam: Record<string, unknown> = {
                includeDefaultRegCode: 'true',
                StartFrom: '0',
                NoOfRecord: '500',
            }

            if (vehicleInfo) {
                if (vehicleInfo.make) {
                    filterparam.make = vehicleInfo.make
                }
                if (vehicleInfo.modelYear) {
                    filterparam.modelYear = vehicleInfo.modelYear
                }
            }

            if (journeyData?.JOURNEYID) {
                filterparam.journeyId = journeyData.JOURNEYID
            }

            const joinedtabledetails = [
                {
                    databasename: 'productconfig',
                    tablename: 'productmaster',
                    jointype: 'INNER JOIN',
                    joincondition:
                        'productconfig.productcontent.productid = productconfig.productmaster.productid',
                    conditions: null,
                },
            ]

            const dynamicParams: Record<string, unknown> = {
                methodname: 'getdata',
                servicecode: 'BUYSELLTRANSACTION',
                databasename: 'productconfig',
                tablename: 'productcontent',
                joinedtabledetails,
                excludedcolumns: null,
                includeDefaultRegCode: true,
                StartFrom: 0,
                NoOfRecord: 500,
                companycode: companyCode,
                filterdate: '',
                query: '',
                orderbylogic: '',
                isreplaceparam: false,
                reqparams: {},
                updatedfilterparamsstring: '',
            }

            if (journeyData?.vehicleValue) {
                dynamicParams.vehicleValue = journeyData.vehicleValue
            }

            if (personInfo?.nationalityCode) {
                dynamicParams.nationalityCode = personInfo.nationalityCode
            }

            const requestBody = {
                methodname: 'getdata',
                req: {
                    databasename: 'productconfig',
                    tablename: 'productcontent',
                    joinedtabledetails,
                    conditions: conditionsString,
                    excludedcolumns: null,
                    filterparam,
                    query: '',
                    orderbylogic: '',
                },
                isreplaceparam: 'false',
                reqparams: {},
                updatedfilterparamsstring: '',
                param: dynamicParams,
            }

            const response = await authAxios.post(
                '/buyselltransaction/api/CommonCRUDOperation',
                requestBody
            )

            return response.data as ModuleFormFieldAPIResponse
        },
    })

    if (error) {
        console.error('❌ getAllCoversList ERROR:', error)
        toast.error('Error fetching covers list')
    }

    return {
        data,
        loading: isLoading,
        refetch,
    }
}
