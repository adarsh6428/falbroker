import type { PaymentMethodType } from './domain'

export interface PaymentPayload {
    proposalid: string
    instrument: string
    currencycode: string
    paymentamount: number
    effectivedate: string
    referenceid: Record<string, never>
    instrumentdetails: {
        instrumentno: string
        paymentmethod: string
    }
    payerdetails: {
        payerid: string
        payertype: string
        payername: string
    }
    sourcedetails: {
        source: string
    }
    param: {
        prospectid: string
    }
    addedby: string
    companycode: string
}

export interface PaymentApiParams {
    proposalid: string
    paymentamount: number
    paymentmethod: PaymentMethodType
    companycode: string
}

export interface PaymentApiResponse {
    success?: boolean
    message?: string
    transactionId?: string
    [key: string]: unknown
}

export interface UsePaymentApiReturn {
    submitPayment: (params: PaymentApiParams) => Promise<PaymentApiResponse | null>
    isLoading: boolean
    isSuccess: boolean
    isError: boolean
    error: Error | null
    data: PaymentApiResponse | null
}
