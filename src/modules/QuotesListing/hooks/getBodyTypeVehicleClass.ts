import { useQuery } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { useAxiosInstance } from '../../../lib/http/useAxiosInstance'
import { GlobalStore } from '../../../store/GlobalStore'
import { JourneyStore } from '../../../store/JourneyStore'
import type {
    VehicleRateAPIData,
    UseGetBodyTypeVehicleClassReturn,
} from '../types'

export const useGetBodyTypeVehicleClass =
    (): UseGetBodyTypeVehicleClassReturn => {
        const { authAxios } = useAxiosInstance()
        const { journeyData } = JourneyStore()

        const { data, isLoading, refetch, error } = useQuery({
            queryKey: ['bodyTypeVehicleClass', journeyData?.JOURNEYID],
            queryFn: async () => {
                const companyCode =
                    GlobalStore.getState().SystemStorage.COMPANYCODE

                const vehicleInfo = journeyData?.vehicleInfo

                const dynamicParams: Record<string, unknown> = {
                    INCLUDECOLUMNS:
                        'COL_PURPOSEOFUSE,COL_BODYTYPE,COL_BODYTYPECODE, COL_VEHICLECLASSCODE, COL_PURPOSEOFUSEARABIC, COL_BODYTYPEARABIC',
                    CONDITIONS: '',
                    ratename: 'bodytypevehicleclassloding',
                    lob: 'MOTO',
                    transactioncode: 'ISSU',
                    calcstep: 'NBQUOTE',
                    productid: 0,
                    riderid: 0,
                    includedcolumns:
                        'COL_PURPOSEOFUSE,COL_BODYTYPE,COL_BODYTYPECODE, COL_VEHICLECLASSCODE, COL_PURPOSEOFUSEARABIC, COL_BODYTYPEARABIC',
                    companycode: companyCode,
                }

                if (vehicleInfo) {
                    if (vehicleInfo.bodyTypeCode) {
                        dynamicParams.bodyTypeCode = vehicleInfo.bodyTypeCode
                    }
                    if (vehicleInfo.vehicleClassCode) {
                        dynamicParams.vehicleClassCode =
                            vehicleInfo.vehicleClassCode
                    }
                    if (vehicleInfo.make) {
                        dynamicParams.make = vehicleInfo.make
                    }
                    if (vehicleInfo.modelYear) {
                        dynamicParams.modelYear = vehicleInfo.modelYear
                    }
                }

                if (journeyData?.JOURNEYID) {
                    dynamicParams.journeyId = journeyData.JOURNEYID
                }

                const requestBody = {
                    module: 'BUYSELLTRANSACTION',
                    moduleformcode: 'VQDS',
                    apiheaders: '',
                    apirequest: JSON.stringify({
                        productid: '0',
                        riderid: '0',
                        lob: 'MOTO',
                        versionid: '@versionid',
                        sublob: '@sublob',
                        transactioncode: 'ISSU',
                        companycode: companyCode,
                        calcstep: 'NBQUOTE',
                        param: dynamicParams,
                    }),
                    moduleapicode: 'RATEAPI',
                    param: dynamicParams,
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
                                    RateData: VehicleRateAPIData[]
                                }
                            }
                        }>
                    }
                }

                return typedResponse.response.moduleformapiresplst[0].result
                    .response.RateData
            },
        })

        if (error) {
            toast.error('Error fetching body type and vehicle class data')
        }

        return {
            data,
            loading: isLoading,
            refetch,
        }
    }
