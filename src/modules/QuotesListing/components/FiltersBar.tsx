import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import BottomSheet from 'src/components/common/BottomSheet/BottomSheet'
import type { TSortValues } from '../types'

interface FiltersBarProps {
    title: string
    onFiltersClick?: () => void
    onSortChange?: (sort: TSortValues) => void
    currentSort?: string
    filterCount?: number
}

function FiltersBar({
    title,
    onFiltersClick,
    onSortChange,
    currentSort,
    filterCount = 0,
}: FiltersBarProps) {
    const { t } = useTranslation()
    const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false)
    const [isMobileSortOpen, setIsMobileSortOpen] = useState(false)
    const sortDropdownRef = useRef<HTMLDivElement | null>(null)

    const handleSortSelect = (option: TSortValues) => {
        onSortChange?.(option)
        setIsSortDropdownOpen(false)
        setIsMobileSortOpen(false)
    }

    useEffect(() => {
        if (!isSortDropdownOpen) return

        const handleClickOutside = (event: MouseEvent) => {
            if (
                sortDropdownRef.current &&
                !sortDropdownRef.current.contains(event.target as Node)
            ) {
                setIsSortDropdownOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [isSortDropdownOpen])

    return (
        <>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-base md:text-xl font-semibold text-indigo-900">
                    {title}
                </h2>

                <div className="flex items-center gap-3">
                    {/* Desktop Filters Button */}
                    <button
                        onClick={onFiltersClick}
                        className="px-4 py-2 bg-white border border-gray-200 rounded hover:bg-gray-50 transition-colors hidden md:flex items-center gap-2 relative"
                    >
                        <span className="text-sm font-medium text-gray-700">
                            {t('Filters')}
                        </span>
                        <img
                            src="/assets/icons/filter-icon.svg"
                            alt="Filter Icon"
                            className="w-4 h-4"
                        />
                        {filterCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                                {filterCount}
                            </span>
                        )}
                    </button>

                    {/* Desktop Sort Dropdown */}
                    <div
                        ref={sortDropdownRef}
                        className="relative hidden md:inline-block"
                    >
                        <button
                            onClick={() =>
                                setIsSortDropdownOpen((prev) => !prev)
                            }
                            className="px-4 py-2 bg-white border border-gray-200 rounded hover:bg-gray-50 transition-colors flex items-center gap-2"
                        >
                            <span className="text-sm font-medium text-gray-700">
                                {t('Sort by')}
                            </span>
                            <img
                                src={
                                    isSortDropdownOpen
                                        ? '/assets/icons/chevron-up.svg'
                                        : '/assets/icons/chevron-down.svg'
                                }
                                alt="Toggle"
                                className="w-4 h-4"
                            />
                        </button>

                        {isSortDropdownOpen && (
                            <div className="absolute ltr:right-0 rtl:left-0 mt-2 w-80 rounded-lg border border-brand-500 bg-white shadow-lg z-50">
                                <ul className="py-1 px-1">
                                    <li>
                                        <button
                                            onClick={() =>
                                                handleSortSelect('lowToHigh')
                                            }
                                            className={`w-full px-4 py-2 text-sm flex items-center justify-between hover:bg-gray-50 ${
                                                currentSort === 'lowToHigh'
                                                    ? 'font-semibold text-gray-900 bg-brand-50 rounded '
                                                    : 'text-gray-700'
                                            }`}
                                        >
                                            Price (Low to High)
                                            {currentSort === 'lowToHigh' && (
                                                <span className="text-blue-600">
                                                    ✓
                                                </span>
                                            )}
                                        </button>
                                    </li>
                                    <li>
                                        <button
                                            onClick={() =>
                                                handleSortSelect('highToLow')
                                            }
                                            className={`w-full px-4 py-2 text-sm flex items-center justify-between hover:bg-gray-50 ${
                                                currentSort === 'highToLow'
                                                    ? 'font-semibold text-gray-900 bg-brand-50 rounded'
                                                    : 'text-gray-700'
                                            }`}
                                        >
                                            Price (High to Low)
                                            {currentSort === 'highToLow' && (
                                                <span className="text-blue-600">
                                                    ✓
                                                </span>
                                            )}
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile Bottom Sticky Bar */}
            <div className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-gray-200 px-4 py-3 md:hidden flex items-center gap-3">
                <button
                    onClick={() => setIsMobileSortOpen(true)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 rounded-xl bg-white active:bg-gray-50 transition-colors"
                >
                    <span className="text-sm font-semibold text-gray-700">
                        {t('Sort By')}
                    </span>
                    <img
                        src={
                            isSortDropdownOpen
                                ? '/assets/icons/chevron-up.svg'
                                : '/assets/icons/chevron-down.svg'
                        }
                        alt="Sort"
                        className="w-5 h-5 opacity-60"
                    />
                </button>

                <button
                    onClick={onFiltersClick}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 rounded-xl bg-white active:bg-gray-50 transition-colors relative"
                >
                    <span className="text-sm font-semibold text-gray-700">
                        Filters
                    </span>
                    <img
                        src="/assets/icons/filter-icon.svg"
                        alt="Filters"
                        className="w-5 h-5 opacity-60"
                    />
                    {filterCount > 0 && (
                        <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                            {filterCount}
                        </span>
                    )}
                </button>
            </div>

            {/* Mobile Sort Bottom Selection */}
            <BottomSheet
                isOpen={isMobileSortOpen}
                onClose={() => setIsMobileSortOpen(false)}
                title={t('Sort By')}
            >
                <div className="space-y-4 pb-4">
                    <button
                        onClick={() => handleSortSelect('lowToHigh')}
                        className={`w-full flex items-center justify-between p-4 rounded-xl  ${
                            currentSort === 'lowToHigh'
                                ? 'bg-brand-50 font-semibold'
                                : 'text-gray-700'
                        }`}
                    >
                        <span className="font-medium text-base">
                            {t('Price (Low to High)')}
                        </span>
                        {currentSort === 'lowToHigh' && (
                            <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center">
                                <span className="text-brand-600 text-xs">
                                    ✓
                                </span>
                            </div>
                        )}
                    </button>
                    <button
                        onClick={() => handleSortSelect('highToLow')}
                        className={`w-full flex items-center justify-between p-4 rounded-xl  ${
                            currentSort === 'highToLow'
                                ? 'bg-brand-50 font-semibold'
                                : 'text-gray-700'
                        }`}
                    >
                        <span className="font-medium text-base">
                            {t('Price (High to Low)')}
                        </span>
                        {currentSort === 'highToLow' && (
                            <div className="w-5 h-5   flex items-center justify-center">
                                <span className="text-brand-600 text-xs">
                                    <img
                                        src="/assets/icons/check.svg"
                                        alt="check"
                                    />
                                </span>
                            </div>
                        )}
                    </button>
                </div>
            </BottomSheet>
        </>
    )
}

export default FiltersBar
