import { useQuery } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { useAxiosInstance } from '../../../lib/http/useAxiosInstance'
import { GlobalStore } from '../../../store/GlobalStore'
import type { CardAPIResponse } from '../types'

interface UseGetProductCoversParams {
    productId: string
    enabled?: boolean
}

interface UseGetProductCoversReturn {
    data: CardAPIResponse | undefined
    loading: boolean
    refetch: () => void
}

export const useGetProductCovers = ({
    productId,
    enabled = true,
}: UseGetProductCoversParams): UseGetProductCoversReturn => {
    const { authAxios } = useAxiosInstance()

    const { data, isLoading, refetch, error } = useQuery({
        queryKey: ['productCovers', productId],
        queryFn: async () => {
            const companyCode =
                GlobalStore.getState().SystemStorage.COMPANYCODE || 'FALBROKER'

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

            return response.data.response.moduleformapiresplst[0].result
                .response
        },
        enabled: enabled && !!productId,
    })

    // Handle error with toast
    if (error) {
        toast.error(`Error fetching covers for product ${productId}`)
    }

    return {
        data,
        loading: isLoading,
        refetch,
    }
}
