import { useMutation } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { useAxiosInstance } from '../../../lib/http/useAxiosInstance'
import { JourneyStore } from '../../../store/JourneyStore'
import type {
    PaymentApiParams,
    PaymentApiResponse,
    PaymentPayload,
    UsePaymentApiReturn,
} from '../types'

export const usePaymentApi = (): UsePaymentApiReturn => {
    const { authAxios } = useAxiosInstance()
    const { journeyData } = JourneyStore()

    const mutation = useMutation<
        PaymentApiResponse | null,
        Error,
        PaymentApiParams
    >({
        mutationFn: async ({
            proposalid,
            paymentamount,
            paymentmethod,
            companycode,
        }: PaymentApiParams) => {
            const nationalId = journeyData.NationalID
            const prospectId = journeyData.PROSPECTID
            const personBasicInfo = journeyData.personBasicInfo

            const payerName = [
                personBasicInfo?.firstName,
                personBasicInfo?.fatherName,
                personBasicInfo?.grandFatherName,
                personBasicInfo?.familyName,
            ]
                .filter(Boolean)
                .join(' ')

            const effectiveDate = new Date().toISOString().split('T')[0]

            const formattedPaymentMethod =
                paymentmethod.charAt(0).toUpperCase() + paymentmethod.slice(1)

            const payload: PaymentPayload = {
                proposalid,
                instrument: 'CHEQ',
                currencycode: 'SAR',
                paymentamount,
                effectivedate: effectiveDate,
                referenceid: {},
                instrumentdetails: {
                    instrumentno: '1',
                    paymentmethod: formattedPaymentMethod,
                },
                payerdetails: {
                    payerid: nationalId ?? '',
                    payertype: 'CUST',
                    payername: payerName,
                },
                sourcedetails: {
                    source: 'DIGITAL',
                },
                param: {
                    prospectid: prospectId ?? '',
                },
                addedby: nationalId ?? '',
                companycode,
            }

            const response = await authAxios.post<PaymentApiResponse>(
                'http://15.207.48.230:45900/buyselltransaction/api/SavePaymentInfo',
                payload
            )

            return response.data
        },
        onSuccess: () => {
            toast.success('Payment processed successfully!')
        },
        onError: (error) => {
            toast.error(error.message || 'Payment failed. Please try again.')
        },
    })

    return {
        submitPayment: mutation.mutateAsync,
        isLoading: mutation.isPending,
        isSuccess: mutation.isSuccess,
        isError: mutation.isError,
        error: mutation.error,
        data: mutation.data ?? null,
    }
}
