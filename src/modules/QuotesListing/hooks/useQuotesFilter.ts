import { useMemo, useState } from 'react'
import type { FilterState } from '../components/FilterSidebar'
import type { QuoteData, TSortValues } from '../types'

interface UseQuotesFilterReturn {
    isFilterOpen: boolean
    appliedFilters: FilterState | null
    sortBy: TSortValues
    filterCount: number
    filteredQuotes: QuoteData[]
    setIsFilterOpen: (value: boolean) => void
    setAppliedFilters: (filters: FilterState | null) => void
    setSortBy: (value: TSortValues) => void
    handleResetAllFilters: () => void
}

export function useQuotesFilter(
    quotes: QuoteData[]
): UseQuotesFilterReturn {
    const [isFilterOpen, setIsFilterOpen] = useState(false)
    const [appliedFilters, setAppliedFilters] = useState<FilterState | null>(
        null
    )
    const [sortBy, setSortBy] = useState<TSortValues>('lowToHigh')

    const getFilterCount = (filters: FilterState | null) => {
        if (!filters) return 0
        let count = 0

        count += Object.values(filters.repairTypes).filter((val) => val).length

        count += Object.values(filters.insuranceProducts).filter(
            (val) => val
        ).length

        count += Object.values(filters.insuranceCompanies).filter(
            (val) => val
        ).length

        if (filters.deductible) count++

        count += Object.values(filters.covers).filter((val) => val).length

        return count
    }

    const filterCount = getFilterCount(appliedFilters)

    const filteredQuotes = useMemo(() => {
        let filtered = quotes

        // Apply filters if they exist
        if (appliedFilters) {
            filtered = quotes.filter((quote) => {
                // Filter by Insurance Companies
                const selectedCompanies = Object.entries(
                    appliedFilters.insuranceCompanies
                )
                    .filter(([_, isSelected]) => isSelected)
                    .map(([company]) => company)
                if (
                    selectedCompanies.length > 0 &&
                    !selectedCompanies.includes(quote.companyName)
                ) {
                    return false
                }

                // Filter by Deductible - check if quote has this deductible option available
                if (appliedFilters.deductible) {
                    const selectedDeductible = Number(appliedFilters.deductible)

                    // Get available deductible options from the quote
                    const availableDeductibles =
                        quote.deductibleConfig?.options || []

                    // Also check productkeywordvalue for deductible options if config is not available
                    if (quote.apiResponse?.productkeywordvalue) {
                        const deductiblesFromAPI =
                            quote.apiResponse.productkeywordvalue
                                .filter((item) => item.keyword === 'DEDUCTIBLE')
                                .map((item) => Number(item.keywordvalue))

                        deductiblesFromAPI.forEach((d) => {
                            if (!availableDeductibles.includes(d)) {
                                availableDeductibles.push(d)
                            }
                        })
                    }

                    // Filter out quotes that don't have this deductible option
                    if (!availableDeductibles.includes(selectedDeductible)) {
                        return false
                    }
                }

                // Filter by Insurance Products (sublob from API)
                const selectedProducts = Object.entries(
                    appliedFilters.insuranceProducts
                )
                    .filter(([_, isSelected]) => isSelected)
                    .map(([product]) => product)

                if (selectedProducts.length > 0) {
                    const sublob = quote.sublob
                    if (!sublob) {
                        return false
                    }
                    // Get the formatted badge label from the quote's sublob
                    const quoteSublob = quote.badges.find(
                        (b) => b.type === sublob
                    )?.label
                    if (
                        !quoteSublob ||
                        !selectedProducts.includes(quoteSublob)
                    ) {
                        return false
                    }
                }

                // Filter by Repair Types (REPAIRTYPE from API)
                const selectedRepairTypes = Object.entries(
                    appliedFilters.repairTypes
                )
                    .filter(([_, isSelected]) => isSelected)
                    .map(([type]) => type)

                if (selectedRepairTypes.length > 0) {
                    const repairType = quote.repairType
                    if (!repairType) {
                        return false
                    }
                    // Get the formatted badge label from the quote's repair type
                    const quoteRepairType = quote.badges.find(
                        (b) => b.type === repairType
                    )?.label
                    if (
                        !quoteRepairType ||
                        !selectedRepairTypes.includes(quoteRepairType)
                    ) {
                        return false
                    }
                }

                // Filter by Covers
                const selectedCovers = Object.entries(appliedFilters.covers)
                    .filter(([_, isSelected]) => isSelected)
                    .map(([cover]) => cover)
                if (selectedCovers.length > 0) {
                    const quoteCoverNames = quote.covers.map((c) => c.name)
                    const hasAllSelectedCovers = selectedCovers.every((cover) =>
                        quoteCoverNames.includes(cover)
                    )
                    if (!hasAllSelectedCovers) {
                        return false
                    }
                }

                return true
            })
        }

        // Apply sorting
        const sorted = [...filtered]
        switch (sortBy) {
            case 'highToLow':
                sorted.sort(
                    (a, b) => b.pricing.totalPrice - a.pricing.totalPrice
                )
                break
            case 'lowToHigh':
                sorted.sort(
                    (a, b) => a.pricing.totalPrice - b.pricing.totalPrice
                )
                break
            default:
                break
        }

        return sorted
    }, [quotes, appliedFilters, sortBy])

    const handleResetAllFilters = () => {
        setAppliedFilters(null)
    }

    return {
        // State
        isFilterOpen,
        appliedFilters,
        sortBy,
        filterCount,
        filteredQuotes,

        // Setters
        setIsFilterOpen,
        setAppliedFilters,
        setSortBy,

        // Handlers
        handleResetAllFilters,
    }
}
