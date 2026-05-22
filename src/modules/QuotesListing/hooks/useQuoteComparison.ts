import { useState } from 'react'

interface UseQuoteComparisonReturn {
    selectedQuotes: string[]
    isCompareDrawerOpen: boolean
    setIsCompareDrawerOpen: (value: boolean) => void
    handleCompare: (id: string, checked: boolean) => void
    handleRemoveFromCompare: (id: string) => void
    handleCompareQuotes: () => void
}

export function useQuoteComparison(): UseQuoteComparisonReturn {
    const [selectedQuotes, setSelectedQuotes] = useState<string[]>([])
    const [isCompareDrawerOpen, setIsCompareDrawerOpen] = useState(false)

    const handleCompare = (id: string, checked: boolean) => {
        setSelectedQuotes((prev) =>
            checked ? [...prev, id] : prev.filter((qid) => qid !== id)
        )
    }

    const handleRemoveFromCompare = (id: string) => {
        setSelectedQuotes((prev) => prev.filter((qid) => qid !== id))
    }

    const handleCompareQuotes = () => {
        setIsCompareDrawerOpen(true)
    }

    return {
        // State
        selectedQuotes,
        isCompareDrawerOpen,

        // Setters
        setIsCompareDrawerOpen,

        // Handlers
        handleCompare,
        handleRemoveFromCompare,
        handleCompareQuotes,
    }
}
