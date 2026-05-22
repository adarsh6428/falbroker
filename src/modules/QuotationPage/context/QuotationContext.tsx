import { createContext, useContext, type ReactNode } from 'react'
import type { SubmitQuoteResult } from '../../QuotesListing/hooks/useSubmitQuote'
import type { QuoteData } from '../../QuotesListing/types'

export interface AdjustedPricing {
    updatedBasePremium: number
    grossPremiumAfterDisc: number
    vat: number
    totalPremium: number
}

interface QuotationContextValue {
    suqdResponse: SubmitQuoteResult | null
    quoteData: QuoteData | null
    selectedCoverIds: string[]
    adjustedPricing: AdjustedPricing | null
}

const QuotationContext = createContext<QuotationContextValue | null>(null)

interface QuotationProviderProps {
    children: ReactNode
    value: QuotationContextValue
}

export const QuotationProvider = ({
    children,
    value,
}: QuotationProviderProps) => {
    return (
        <QuotationContext.Provider value={value}>
            {children}
        </QuotationContext.Provider>
    )
}

export const useQuotationContext = () => {
    const context = useContext(QuotationContext)
    if (!context) {
        throw new Error(
            'useQuotationContext must be used within QuotationProvider'
        )
    }
    return context
}
