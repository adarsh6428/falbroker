import type { FilterState } from './FilterSidebar'

interface FilterChipsProps {
    appliedFilters: FilterState | null
    onResetAll: () => void
}

interface FilterChip {
    category: string
    values: string[]
    filterKey: keyof FilterState
}

function FilterChips({ appliedFilters }: FilterChipsProps) {
    if (!appliedFilters) return null

    // Build array of filter chips with grouped values
    const chips: FilterChip[] = []

    // Group Insurance Products
    const selectedProducts = Object.entries(appliedFilters.insuranceProducts)
        .filter(([_, isSelected]) => isSelected)
        .map(([product]) => product)
    if (selectedProducts.length > 0) {
        chips.push({
            category: 'Insurance Products',
            values: selectedProducts,
            filterKey: 'insuranceProducts',
        })
    }

    // Group Insurance Companies
    const selectedCompanies = Object.entries(appliedFilters.insuranceCompanies)
        .filter(([_, isSelected]) => isSelected)
        .map(([company]) => company)
    if (selectedCompanies.length > 0) {
        chips.push({
            category: 'Insurance Companies',
            values: selectedCompanies,
            filterKey: 'insuranceCompanies',
        })
    }

    // Group Repair Types
    const selectedRepairTypes = Object.entries(appliedFilters.repairTypes)
        .filter(([_, isSelected]) => isSelected)
        .map(([type]) => type)
    if (selectedRepairTypes.length > 0) {
        chips.push({
            category: 'Repair Types',
            values: selectedRepairTypes,
            filterKey: 'repairTypes',
        })
    }

    // Deductible
    if (appliedFilters.deductible) {
        chips.push({
            category: 'Deductible',
            values: [appliedFilters.deductible],
            filterKey: 'deductible',
        })
    }

    // Group Covers
    const selectedCovers = Object.entries(appliedFilters.covers)
        .filter(([_, isSelected]) => isSelected)
        .map(([cover]) => cover)
    if (selectedCovers.length > 0) {
        chips.push({
            category: 'Covers',
            values: selectedCovers,
            filterKey: 'covers',
        })
    }

    // If no filters applied, don't render anything
    if (chips.length === 0) return null

    return (
        <div className="mb-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 flex-wrap flex-1">
                {chips.map((chip, index) => (
                    <div
                        key={index}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-full text-sm"
                    >
                        <span className="text-gray-900 font-medium">
                            {chip.category}:
                        </span>
                        <span className="text-gray-700">
                            {chip.values.join(', ')}
                        </span>
                        {/* Close button could be added here if needed */}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default FilterChips
