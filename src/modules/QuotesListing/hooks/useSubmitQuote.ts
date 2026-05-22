import { useMutation } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { useAxiosInstance } from '../../../lib/http/useAxiosInstance'

interface SubmitQuotePayload {
    module: string
    moduleformcode: string
    apiheaders: string
    apirequest: string
    moduleapicode: string
    param: Record<string, unknown>
    attributeupdate: unknown[]
    riderid: string
    lob: string
}

export interface SubmitQuoteResult {
    quotationid?: string
    proposalid?: string
    quotationgroupid?: string
    [key: string]: unknown
}

interface SubmitQuoteResponse {
    response: {
        moduleformapiresplst: Array<{
            result: {
                response: SubmitQuoteResult
            }
        }>
    }
}

interface UseSubmitQuoteReturn {
    submitQuote: (
        payload: SubmitQuotePayload
    ) => Promise<SubmitQuoteResult | null>
    isLoading: boolean
    isSuccess: boolean
    isError: boolean
    error: Error | null
    data: SubmitQuoteResult | null
}

export const useSubmitQuote = (): UseSubmitQuoteReturn => {
    const { authAxios } = useAxiosInstance()

    const mutation = useMutation<
        SubmitQuoteResult | null,
        Error,
        SubmitQuotePayload
    >({
        mutationFn: async (payload: SubmitQuotePayload) => {
            const response = await authAxios.post<SubmitQuoteResponse>(
                '/UIConfig/api/GetModuleFormFieldAPIDetails',
                payload
            )

            // Extract the result from the nested response structure
            const result =
                response.data?.response?.moduleformapiresplst?.[0]?.result
                    ?.response

            if (!result) {
                throw new Error('Invalid response structure from SUQD API')
            }

            return result
        },
        onSuccess: () => {
            toast.success('Quote submitted successfully!')
        },
        onError: (error) => {
            toast.error(
                error.message || 'Failed to submit quote. Please try again.'
            )
        },
    })

    return {
        submitQuote: mutation.mutateAsync,
        isLoading: mutation.isPending,
        isSuccess: mutation.isSuccess,
        isError: mutation.isError,
        error: mutation.error,
        data: mutation.data ?? null,
    }
}
