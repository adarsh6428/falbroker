import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSubmitQuote } from '../hooks/useSubmitQuote'
import type { QuoteData } from '../types'

export function useQuoteCardCTA() {
    const navigate = useNavigate()
    const { submitQuote, isLoading } = useSubmitQuote()

    const handleCTA = useCallback(
        async (
            quote: QuoteData,
            selectedCoverIds: Set<string>,
            deductible: number
        ) => {
            if (!quote.apiResponse) {
                console.error('No API response data available')
                return
            }
            try {
                // Build the payload with current state
                // You may want to include deductible in the payload if needed
                const payload = {
                    ...quote.apiResponse,
                    selectedCoverIds: Array.from(selectedCoverIds),
                    deductible,
                }
                // Cast to allow flexibility - proper payload should be built using buildSubmitQuotePayload
                await submitQuote(
                    payload as unknown as Parameters<typeof submitQuote>[0]
                )
                navigate('/quotation')
            } catch (error) {
                console.error('Failed to submit quote:', error)
            }
        },
        [navigate, submitQuote]
    )

    return { handleCTA, isLoading }
}
