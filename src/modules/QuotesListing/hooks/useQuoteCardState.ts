import { useCallback, useEffect, useState } from 'react'
import type { CoverItem, QuoteData } from '../types'

interface UseQuoteCardStateProps {
    quote: QuoteData
    isDeductibleOpen?: boolean
}

interface UseQuoteCardStateReturn {
    localQuote: QuoteData
    setLocalQuote: React.Dispatch<React.SetStateAction<QuoteData>>
    selectedCoverIds: Set<string>
    setSelectedCoverIds: React.Dispatch<React.SetStateAction<Set<string>>>
    coversForCalc: CoverItem[]
    setCoversForCalc: React.Dispatch<React.SetStateAction<CoverItem[]>>
    resetCoverToOriginal: (coverId: string) => void
}

export function useQuoteCardState({
    quote,
    isDeductibleOpen,
}: UseQuoteCardStateProps): UseQuoteCardStateReturn {
    const [localQuote, setLocalQuote] = useState<QuoteData>(quote)
    const [selectedCoverIds, setSelectedCoverIds] = useState<Set<string>>(
        new Set()
    )
    const [coversForCalc, setCoversForCalc] = useState<CoverItem[]>(
        quote.covers
    )

    useEffect(() => {
        setLocalQuote(quote)

        if (!isDeductibleOpen) {
            setCoversForCalc(quote.covers)
        }
    }, [quote, isDeductibleOpen])

    const resetCoverToOriginal = useCallback(
        (coverId: string) => {
            const originalCover = localQuote.covers.find(
                (c) => c.id === coverId
            )
            if (originalCover) {
                setCoversForCalc((prev) =>
                    prev.map((cover) =>
                        cover.id === coverId ? originalCover : cover
                    )
                )
            }
        },
        [localQuote.covers]
    )

    return {
        localQuote,
        setLocalQuote,
        selectedCoverIds,
        setSelectedCoverIds,
        coversForCalc,
        setCoversForCalc,
        resetCoverToOriginal,
    }
}
