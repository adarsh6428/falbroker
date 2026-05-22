import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Checkbox } from 'src/components'

export interface FilterState {
    repairTypes: {
        [key: string]: boolean
    }
    insuranceProducts: {
        [key: string]: boolean
    }
    insuranceCompanies: {
        [key: string]: boolean
    }
    deductible: string
    covers: {
        [key: string]: boolean
    }
}

interface FilterSidebarProps {
    isOpen: boolean
    onClose: () => void
    onApplyFilters?: (filters: FilterState) => void
    repairTypeOptions?: string[]
    insuranceProductOptions?: string[]
    insuranceCompanies?: string[]
    deductibleOptions?: number[]
    coverOptions?: string[]
}

// Default fallback options
const defaultRepairTypeOptions: string[] = []
const defaultInsuranceProductOptions: string[] = []
const defaultInsuranceCompanies: string[] = []
const defaultDeductibleOptions: number[] = []
const defaultCoverOptions: string[] = []

function FilterSidebar({
    isOpen,
    onClose,
    onApplyFilters,
    repairTypeOptions = defaultRepairTypeOptions,
    insuranceProductOptions = defaultInsuranceProductOptions,
    insuranceCompanies = defaultInsuranceCompanies,
    deductibleOptions = defaultDeductibleOptions,
    coverOptions = defaultCoverOptions,
}: FilterSidebarProps) {
    const { t } = useTranslation()
    // Initialize filter state dynamically based on provided options
    const getInitialFilters = (): FilterState => {
        const initialRepairTypes: { [key: string]: boolean } = {}
        repairTypeOptions.forEach((type) => {
            initialRepairTypes[type] = false
        })

        const initialInsuranceProducts: { [key: string]: boolean } = {}
        insuranceProductOptions.forEach((product) => {
            initialInsuranceProducts[product] = false
        })

        const initialCompanies: { [key: string]: boolean } = {}
        insuranceCompanies.forEach((company) => {
            initialCompanies[company] = false
        })

        const initialCovers: { [key: string]: boolean } = {}
        coverOptions.forEach((cover) => {
            initialCovers[cover] = false
        })

        return {
            repairTypes: initialRepairTypes,
            insuranceProducts: initialInsuranceProducts,
            insuranceCompanies: initialCompanies,
            deductible: '',
            covers: initialCovers,
        }
    }

    const [filters, setFilters] = useState<FilterState>(getInitialFilters())

    const [showMoreCompanies, setShowMoreCompanies] = useState(false)
    const [showMoreCovers, setShowMoreCovers] = useState(false)

    const handleResetAll = () => {
        const resetRepairTypes: { [key: string]: boolean } = {}
        repairTypeOptions.forEach((type) => {
            resetRepairTypes[type] = false
        })

        const resetInsuranceProducts: { [key: string]: boolean } = {}
        insuranceProductOptions.forEach((product) => {
            resetInsuranceProducts[product] = false
        })

        const resetCompanies: { [key: string]: boolean } = {}
        insuranceCompanies.forEach((company) => {
            resetCompanies[company] = false
        })

        const resetCovers: { [key: string]: boolean } = {}
        coverOptions.forEach((cover) => {
            resetCovers[cover] = false
        })

        const resetFilters = {
            repairTypes: resetRepairTypes,
            insuranceProducts: resetInsuranceProducts,
            insuranceCompanies: resetCompanies,
            deductible: '',
            covers: resetCovers,
        }

        setFilters(resetFilters)
        // Apply reset filters immediately to notify parent component
        onApplyFilters?.(resetFilters)
    }

    const handleFilterChange = (
        category: keyof FilterState,
        key: string,
        value: boolean
    ) => {
        setFilters((prev) => {
            const prevCategory = prev[category]
            if (typeof prevCategory === 'object' && prevCategory !== null) {
                const updatedFilters = {
                    ...prev,
                    [category]: {
                        ...prevCategory,
                        [key]: value,
                    },
                }
                // Apply filters immediately
                onApplyFilters?.(updatedFilters)
                return updatedFilters
            }
            return prev
        })
    }

    const handleDeductibleChange = (value: string) => {
        setFilters((prev) => {
            const updatedFilters = {
                ...prev,
                deductible: value,
            }
            // Apply filters immediately
            onApplyFilters?.(updatedFilters)
            return updatedFilters
        })
    }

    if (!isOpen) return null

    return (
        <>
            {/* Overlay - Mobile only */}
            <div
                className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                onClick={onClose}
            />

            {/* Sidebar */}
            <div
                className={`fixed lg:relative lg:block left-0 top-0 h-full lg:h-auto w-full lg:w-110 bg-white shadow-lg lg:shadow-none z-50 overflow-y-auto transition-transform duration-300 ease-in-out ${
                    isOpen
                        ? 'translate-x-0'
                        : '-translate-x-full lg:translate-x-0'
                }`}
            >
                <div className="p-8 pb-0 lg:pl-20">
                    {/* Header with Close Button - Mobile only */}
                    <div className="lg:hidden mb-6">
                        <div className="flex items-center justify-between mb-2">
                            <h2 className="text-lg font-semibold text-gray-900">
                                {t('Filters')}
                            </h2>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-gray-100 rounded-lg"
                                aria-label="Close filters"
                            >
                                <img src="/assets/icons/x-close.svg" alt="" />
                            </button>
                        </div>
                    </div>

                    {/* Reset All Button */}
                    <div className="hidden lg:flex items-center justify-between mb-6 border-b border-gray-200 pb-6 ">
                        <h2 className="text-lg font-semibold text-gray-900">
                            {t('Filters')}
                        </h2>
                        <button
                            onClick={handleResetAll}
                            className="text-md font-semibold text-primary-700 hover:text-primary-800"
                        >
                            {t('Reset All')}
                        </button>
                    </div>

                    {/* Repair Types */}
                    {repairTypeOptions.length > 0 && (
                        <div className="mb-6 border-b border-gray-200 pb-6">
                            <h3 className="text-base font-semibold text-gray-900 mb-3">
                                {t('Repair Types?')}
                            </h3>
                            <div className="grid grid-cols-2 gap-3">
                                {repairTypeOptions.map((type) => (
                                    <Checkbox
                                        key={type}
                                        id={type}
                                        label={t(type)}
                                        checked={
                                            filters.repairTypes[type] || false
                                        }
                                        onChange={(e) =>
                                            handleFilterChange(
                                                'repairTypes',
                                                type,
                                                e.target.checked
                                            )
                                        }
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Insurance Products */}
                    {insuranceProductOptions.length > 0 && (
                        <div className="mb-6 border-b border-gray-200 pb-6">
                            <h3 className="text-base font-semibold text-gray-900 mb-3">
                                {t('Insurance Products')}
                            </h3>
                            <div className="grid grid-cols-2 gap-3">
                                {insuranceProductOptions.map((product) => (
                                    <Checkbox
                                        key={product}
                                        id={product}
                                        label={t(product)}
                                        checked={
                                            filters.insuranceProducts[
                                                product
                                            ] || false
                                        }
                                        onChange={(e) =>
                                            handleFilterChange(
                                                'insuranceProducts',
                                                product,
                                                e.target.checked
                                            )
                                        }
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Insurance Companies */}
                    <div className="mb-6 border-b border-gray-200 pb-6">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="text-base font-semibold text-gray-900 mb-3">
                                {t('Insurance Companies')}
                            </h3>
                            {insuranceCompanies.length > 2 && (
                                <button
                                    onClick={() =>
                                        setShowMoreCompanies(!showMoreCompanies)
                                    }
                                    className="text-base font-semibold text-primary-700 hover:text-primary-800 hidden lg:block"
                                >
                                    {showMoreCompanies
                                        ? t('Show Less')
                                        : t('Show All')}
                                </button>
                            )}
                        </div>
                        <div className="space-y-2 pb-6">
                            {insuranceCompanies
                                .slice(
                                    0,
                                    showMoreCompanies
                                        ? insuranceCompanies.length
                                        : 3
                                )
                                .map((company) => (
                                    <Checkbox
                                        key={company}
                                        id={company}
                                        label={company}
                                        checked={
                                            filters.insuranceCompanies[company]
                                        }
                                        onChange={(e) =>
                                            handleFilterChange(
                                                'insuranceCompanies',
                                                company,
                                                e.target.checked
                                            )
                                        }
                                    />
                                ))}
                        </div>
                        {insuranceCompanies.length > 2 && (
                            <button
                                onClick={() =>
                                    setShowMoreCompanies(!showMoreCompanies)
                                }
                                className="text-base font-semibold text-primary-700 hover:text-primary-800 block lg:hidden text-center m-auto"
                            >
                                {showMoreCompanies
                                    ? t('Show Less')
                                    : t('Show All')}
                            </button>
                        )}
                    </div>

                    {/* Deductible */}
                    <div className="mb-6 border-b border-gray-200 pb-6">
                        <h3 className="text-sm font-semibold text-gray-900 mb-3">
                            {t('Deductible')} (⃁)
                        </h3>
                        <select
                            value={filters.deductible}
                            onChange={(e) =>
                                handleDeductibleChange(e.target.value)
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="">{t('Select Value')}</option>
                            {deductibleOptions.map((value) => (
                                <option key={value} value={value}>
                                    {value}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Covers */}
                    <div className="mb-6 ">
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-base font-semibold text-gray-900 mb-3">
                                {t('Covers')}
                            </h3>
                            <button
                                onClick={() =>
                                    setShowMoreCovers(!showMoreCovers)
                                }
                                className="text-base font-semibold text-primary-700 hover:text-blue-00 hidden lg:block"
                            >
                                {showMoreCovers
                                    ? t('Show Less')
                                    : t('Show All')}
                            </button>
                        </div>
                        <div className="space-y-2 pb-6">
                            {coverOptions
                                .slice(
                                    0,
                                    showMoreCovers ? coverOptions.length : 4
                                )
                                .map((cover) => (
                                    <Checkbox
                                        key={cover}
                                        id={cover}
                                        label={t(cover)}
                                        checked={filters.covers[cover] || false}
                                        onChange={(e) =>
                                            handleFilterChange(
                                                'covers',
                                                cover,
                                                e.target.checked
                                            )
                                        }
                                    />
                                ))}
                        </div>
                        <button
                            onClick={() => setShowMoreCovers(!showMoreCovers)}
                            className="text-base font-semibold text-primary-700 hover:text-blue-00 block lg:hidden text-center m-auto"
                        >
                            {showMoreCovers ? 'Show Less' : 'Show All'}
                        </button>
                    </div>
                </div>
                {/* Action Buttons - Mobile only */}
                <div className="flex gap-3 p-4 border-t border-gray-200 lg:hidden">
                    <button
                        onClick={handleResetAll}
                        className="flex-1 px-4 py-2 rounded-lg text-sm font-semibold text-primary-700 hover:bg-primary-50"
                    >
                        Reset All
                    </button>
                    <button
                        onClick={onClose}
                        className="flex-1 px-4 py-2 border border-brand-300 rounded-lg text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700"
                    >
                        Apply Filters
                    </button>
                </div>
            </div>
        </>
    )
}

export default FilterSidebar
