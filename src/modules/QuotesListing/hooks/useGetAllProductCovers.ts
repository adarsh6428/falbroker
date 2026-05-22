import { useQueries } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { useAxiosInstance } from '../../../lib/http/useAxiosInstance'
import { GlobalStore } from '../../../store/GlobalStore'
import { JourneyStore } from '../../../store/JourneyStore'
import type { CardAPIResponse } from '../types'

interface UseGetAllProductCoversParams {
    productIds: string[]
    enabled?: boolean
}

interface UseGetAllProductCoversReturn {
    data: Map<string, CardAPIResponse>
    loading: boolean
    allLoaded: boolean
}

export const useGetAllProductCovers = ({
    productIds,
    enabled = true,
}: UseGetAllProductCoversParams): UseGetAllProductCoversReturn => {
    const { authAxios } = useAxiosInstance()
    const { journeyData } = JourneyStore()

    const queries = useQueries({
        queries: productIds.map((productId) => ({
            queryKey: ['productCovers', productId, journeyData?.JOURNEYID],
            queryFn: async () => {
                // Get system-level config from GlobalStore
                const companyCode =
                    GlobalStore.getState().SystemStorage.COMPANYCODE ||
                    'FALBROKER'

                const requestBody = {
                    module: 'BUYSELLTRANSACTION',
                    moduleformcode: 'VQDS',
                    apiheaders: '',
                    apirequest: JSON.stringify({
                        productid: productId,
                        riderid: '0',
                        prodtype: 'PRODUCT',
                        lob: 'MOTO',
                        transactioncode: 'ISSU',
                        calcstep: 'NBQUOTE',
                        companycode: companyCode,
                        fkkeywordgroupid: '',
                    }),
                    moduleapicode: 'GPIDN',
                }

                const response = await authAxios.post(
                    '/UIConfig/api/GetModuleFormFieldAPIDetails',
                    requestBody
                )

                return {
                    productId,
                    data: response.data.response.moduleformapiresplst[0].result
                        .response as CardAPIResponse,
                }
            },
            enabled: enabled && !!productId,
        })),
    })

    // Check if any query has an error
    const hasError = queries.some((query) => query.error)
    if (hasError) {
        toast.error('Error fetching product covers')
    }

    // Convert results to a Map for easy lookup
    const dataMap = new Map<string, CardAPIResponse>()
    queries.forEach((query) => {
        if (query.data) {
            dataMap.set(query.data.productId, query.data.data)
        }
    })

    const loading = queries.some((query) => query.isLoading)
    const allLoaded = queries.every((query) => query.isFetched)

    return {
        data: dataMap,
        loading,
        allLoaded,
    }
}
