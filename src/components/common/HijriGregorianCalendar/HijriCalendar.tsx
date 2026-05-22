import clsx from 'clsx'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
    useController,
    useFormContext,
    useWatch,
    type Control,
    type FieldValues,
    type Path,
} from 'react-hook-form'
import useHijriCalendar from './Hooks/useHijriCalendar'
import { t } from 'i18next'

// SVG Icons
export const CalendarIcon = () => (
    <svg
        width="17"
        height="19"
        viewBox="0 0 17 19"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M15.75 7.41667H0.75M11.5833 0.75V4.08333M4.91667 0.75V4.08333M4.75 17.4167H11.75C13.1501 17.4167 13.8502 17.4167 14.385 17.1442C14.8554 16.9045 15.2378 16.522 15.4775 16.0516C15.75 15.5169 15.75 14.8168 15.75 13.4167V6.41667C15.75 5.01654 15.75 4.31647 15.4775 3.78169C15.2378 3.31129 14.8554 2.92883 14.385 2.68915C13.8502 2.41667 13.1501 2.41667 11.75 2.41667H4.75C3.34987 2.41667 2.6498 2.41667 2.11502 2.68915C1.64462 2.92883 1.26217 3.31129 1.02248 3.78169C0.75 4.31647 0.75 5.01654 0.75 6.41667V13.4167C0.75 14.8168 0.75 15.5169 1.02248 16.0516C1.26217 16.522 1.64462 16.9045 2.11502 17.1442C2.6498 17.4167 3.34987 17.4167 4.75 17.4167Z"
            stroke="#A4A7AE"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export const CloseIcon = () => (
    <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M12 4L4 12M4 4L12 12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

const ChevronLeftIcon = () => (
    <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M10 12L6 8L10 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

const ChevronRightIcon = () => (
    <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M6 12L10 8L6 4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

// Types
export type HijriCalendarValue = string | null

export type HijriCalendarProps = {
    value?: HijriCalendarValue
    onChange?: (value: HijriCalendarValue) => void
    onBlur?: () => void
    name?: string
    label?: string
    placeholder?: string
    error?: string
    helperText?: string
    required?: boolean
    disabled?: boolean
    containerClassName?: string
    showHijri?: boolean
    nationalIdFieldName?: string
    driverIdFieldName?: string
}

/**
 * Standalone HijriCalendar component
 * A dual calendar picker supporting both Hijri and Gregorian calendars
 */
export const HijriCalendar = ({
    value,
    onChange,
    onBlur,
    label,
    placeholder = 'MM/YYYY',
    error,
    helperText,
    required,
    disabled,
    containerClassName,
    showHijri: showHijriProp,
}: HijriCalendarProps) => {
    const { getMonthNames, getCurrentHijriDate } = useHijriCalendar()

    const today = new Date()
    const hijriToday = getCurrentHijriDate()

    // Popover state
    const [isOpen, setIsOpen] = useState(false)
    const popoverRef = useRef<HTMLDivElement>(null)
    const triggerRef = useRef<HTMLButtonElement>(null)

    // Tab states
    const [tabIndex, setTabIndex] = useState(0) // 0 = Hijri, 1 = Gregorian
    const [monthOrYearTab, setMonthOrYearTab] = useState(0) // 0 = Month, 1 = Year

    // Hijri selection state
    const visualHijriMonth = hijriToday.month
    const [selectedHijriMonth, setSelectedHijriMonth] = useState<number | null>(
        null
    )
    const [selectedHijriYear, setSelectedHijriYear] = useState<number | null>(
        null
    )

    // Gregorian selection state
    const [selectedGregDay, setSelectedGregDay] = useState<number | null>(null)
    const [selectedGregMonth, setSelectedGregMonth] = useState<number | null>(
        null
    )
    const [selectedGregYear, setSelectedGregYear] = useState<number | null>(
        null
    )

    const [gregMonthView, setGregMonthView] = useState(today.getMonth() + 1)
    const [gregYearView, setGregYearView] = useState(today.getFullYear())

    const [showGregMonthList, setShowGregMonthList] = useState(false)

    // Determine if we should show Hijri tab based on ID
    const showHijri = showHijriProp !== undefined ? showHijriProp : true

    // Compute display value from external value prop
    const displayValue = useMemo(() => {
        return value || ''
    }, [value])

    // Sync internal state with external value prop (for react-hook-form compatibility)
    useEffect(() => {
        if (!value) {
            // Clear all selections when value is null/undefined/empty
            setSelectedHijriMonth(null)
            setSelectedHijriYear(null)
            setSelectedGregDay(null)
            setSelectedGregMonth(null)
            setSelectedGregYear(null)
            return
        }

        const parts = value.split('/')

        // Parse Gregorian value (DD/MM/YYYY format)
        if (parts.length === 3) {
            const day = parseInt(parts[0], 10)
            const month = parseInt(parts[1], 10)
            const year = parseInt(parts[2], 10)
            if (!isNaN(day) && !isNaN(month) && !isNaN(year)) {
                setSelectedGregDay(day)
                setSelectedGregMonth(month)
                setSelectedGregYear(year)
                setGregMonthView(month)
                setGregYearView(year)
                setTabIndex(1) // Switch to Gregorian tab
            }
        }
        // Parse Hijri value (MM/YYYY format)
        else if (parts.length === 2) {
            const month = parseInt(parts[0], 10)
            const year = parseInt(parts[1], 10)
            if (!isNaN(month) && !isNaN(year)) {
                setSelectedHijriMonth(month)
                setSelectedHijriYear(year)
                setTabIndex(0) // Switch to Hijri tab
            }
        }
    }, [value])

    // Close popover on outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                popoverRef.current &&
                !popoverRef.current.contains(event.target as Node) &&
                triggerRef.current &&
                !triggerRef.current.contains(event.target as Node)
            ) {
                setShowGregMonthList(false)
                setIsOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () =>
            document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    // Initialize tab based on showHijri
    useEffect(() => {
        if (!showHijri) setTabIndex(1)
    }, [showHijri])

    useEffect(() => {
        if (tabIndex === 1) {
            setMonthOrYearTab(1)
        }
    }, [tabIndex])

    // Year calculations
    const currentGregorian = new Date().getFullYear()
    const gregorianCutoff = currentGregorian - 18
    const currentHijri = hijriToday.year
    const hijriCutoff = currentHijri - 18

    const gregorianYears = Array.from(
        { length: gregorianCutoff - 1925 + 1 },
        (_, i) => 1925 + i
    )
    const hijriYears = Array.from(
        { length: hijriCutoff - 1347 + 1 },
        (_, i) => 1347 + i
    )

    const years = tabIndex === 0 ? hijriYears : gregorianYears

    // Year pagination
    const [yearPage, setYearPage] = useState(0)
    const yearsPerPage = 12
    const totalPages = Math.ceil(years.length / yearsPerPage)
    const visibleYears = years.slice(
        yearPage * yearsPerPage,
        (yearPage + 1) * yearsPerPage
    )

    useEffect(() => {
        setYearPage(Math.ceil(years.length / yearsPerPage) - 1)
    }, [years.length, tabIndex])

    const handlePrevPage = () => setYearPage((p) => Math.max(0, p - 1))
    const handleNextPage = () =>
        setYearPage((p) => Math.min(totalPages - 1, p + 1))

    // Month names
    const monthNames = useMemo(() => {
        return tabIndex === 0
            ? getMonthNames('hijri')
            : getMonthNames('gregorian')
    }, [tabIndex, getMonthNames])

    // Event handlers
    const handleOpen = () => {
        if (!disabled) setIsOpen(true)
    }

    const handleClose = () => {
        setShowGregMonthList(false)
        setIsOpen(false)
        onBlur?.()
    }

    const handleClear = (e: React.MouseEvent) => {
        e.stopPropagation()
        // Clear internal state
        setSelectedHijriMonth(null)
        setSelectedHijriYear(null)
        setSelectedGregDay(null)
        setSelectedGregMonth(null)
        setSelectedGregYear(null)
        // Reset tabs
        setTabIndex(showHijri ? 0 : 1)
        setMonthOrYearTab(0)
        // Notify parent (react-hook-form)
        onChange?.(null)
    }

    const onClickHijriMonth = (m: number) => {
        setSelectedHijriMonth(m)
        if (selectedHijriYear) {
            const val = `${String(m).padStart(2, '0')}/${selectedHijriYear}`
            onChange?.(val)
            handleClose()
        } else {
            setMonthOrYearTab(1)
        }
    }

    const onClickHijriYear = (y: number) => {
        setSelectedHijriYear(y)
        if (selectedHijriMonth) {
            const val = `${String(selectedHijriMonth).padStart(2, '0')}/${y}`
            onChange?.(val)
            handleClose()
        } else {
            setMonthOrYearTab(0)
        }
    }

    const onClickGregMonthList = (m: number) => {
        setSelectedGregMonth(m)
        setGregMonthView(m)
        if (!selectedGregYear) setMonthOrYearTab(1)
        setShowGregMonthList(false)
    }

    const onClickGregYear = (y: number) => {
        setSelectedGregYear(y)
        setGregYearView(y)
        setMonthOrYearTab(0)
    }

    const daysInMonth = (m: number, y: number) => new Date(y, m, 0).getDate()

    const buildMonthGrid = (m: number, y: number) => {
        const first = new Date(y, m - 1, 1).getDay()
        const start = (first + 6) % 7
        const total = daysInMonth(m, y)

        const grid: (number | null)[] = Array(42).fill(null)
        for (let d = 1; d <= total; d++) grid[start + d - 1] = d

        const weeks: Array<Array<number | null>> = []
        for (let i = 0; i < 42; i += 7) weeks.push(grid.slice(i, i + 7))
        return weeks
    }

    const onSelectGregorianDay = (day: number) => {
        const dd = String(day).padStart(2, '0')
        const mm = String(gregMonthView).padStart(2, '0')
        const yyyy = selectedGregYear ?? gregYearView
        const gregVal = `${dd}/${mm}/${yyyy}`

        // Update internal state
        setSelectedGregDay(day)
        setSelectedGregMonth(gregMonthView)
        setSelectedGregYear(yyyy)
        setGregYearView(yyyy)
        setGregMonthView(gregMonthView)

        // Notify parent (react-hook-form) - return Gregorian date string
        onChange?.(gregVal)
        handleClose()
    }

    const currentSelectionMonth =
        tabIndex === 0
            ? (selectedHijriMonth ?? visualHijriMonth)
            : (selectedGregMonth ?? gregMonthView)

    // Week days
    const weekDays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']

    return (
        <div
            className={clsx(
                'flex flex-col align-items-center gap-1.5',
                containerClassName
            )}
        >
            {label && (
                <label className="text-sm text-gray-700 font-medium">
                    {t(label)}
                    {required && <span className="text-red-500">*</span>}
                </label>
            )}

            <div className="relative">
                {/* Input Trigger */}
                <button
                    ref={triggerRef}
                    type="button"
                    onClick={handleOpen}
                    disabled={disabled}
                    className={clsx(
                        'w-full flex items-center justify-between',
                        'bg-white border rounded-md py-2.5 px-3.5 border-gray-300',
                        'focus:border-primary focus:ring-0 focus:outline-none',
                        'text-left transition-colors',
                        error && 'border-red-500',
                        disabled && 'bg-gray-100 cursor-not-allowed opacity-60'
                    )}
                >
                    <span
                        className={clsx(
                            displayValue ? 'text-gray-900' : 'text-gray-400'
                        )}
                    >
                        {displayValue || placeholder}
                    </span>
                    <div className="flex items-center gap-1">
                        {displayValue && !disabled && (
                            <span
                                role="button"
                                onClick={handleClear}
                                className="p-1 hover:bg-gray-200 rounded text-gray-500"
                            >
                                <CloseIcon />
                            </span>
                        )}
                        <span className="text-gray-500">
                            <CalendarIcon />
                        </span>
                    </div>
                </button>

                {/* Popover */}
                {isOpen && (
                    <div
                        ref={popoverRef}
                        className="absolute z-50 mt-1 left-0 bg-white border border-gray-200 rounded-lg shadow-lg p-4 min-w-[320px]"
                    >
                        {/* Main Tabs: Hijri / Gregorian */}
                        <div className="flex justify-center mb-4">
                            <div className="flex bg-gray-100 rounded-lg p-1 w-full">
                                {showHijri && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowGregMonthList(false)
                                            setTabIndex(0)
                                        }}
                                        className={clsx(
                                            'flex-1 py-2 px-4 text-sm font-medium rounded-md transition-all',
                                            tabIndex === 0
                                                ? 'bg-white text-primary-600 border border-primary-600 shadow-sm'
                                                : 'text-gray-600 hover:text-gray-900'
                                        )}
                                    >
                                        {t('Hijri')}
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowGregMonthList(false)
                                        setTabIndex(1)
                                    }}
                                    className={clsx(
                                        'flex-1 py-2 px-4 text-sm font-medium rounded-md transition-all',
                                        tabIndex === 1
                                            ? 'bg-white text-primary-600 border border-primary-600 shadow-sm'
                                            : 'text-gray-600 hover:text-gray-900'
                                    )}
                                >
                                    {t('Gregorian')}
                                </button>
                            </div>
                        </div>

                        {/* Sub Tabs: Month / Year */}
                        <div className="flex border-b border-gray-200 mb-4">
                            <button
                                type="button"
                                onClick={() => setMonthOrYearTab(0)}
                                className={clsx(
                                    'flex-1 py-2 text-sm font-medium border-b-2 transition-colors',
                                    monthOrYearTab === 0
                                        ? 'border-primary-600 text-primary-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700'
                                )}
                            >
                                {t('Month')}
                            </button>
                            <button
                                type="button"
                                onClick={() => setMonthOrYearTab(1)}
                                className={clsx(
                                    'flex-1 py-2 text-sm font-medium border-b-2 transition-colors',
                                    monthOrYearTab === 1
                                        ? 'border-primary-600 text-primary-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700'
                                )}
                            >
                                {t('Year')}
                            </button>
                        </div>

                        {/* Year Tab Content */}
                        {monthOrYearTab === 1 ? (
                            <div>
                                {/* Year Navigation */}
                                <div className="flex justify-between items-center mb-3">
                                    <button
                                        type="button"
                                        onClick={handlePrevPage}
                                        disabled={yearPage === 0}
                                        className={clsx(
                                            'p-2 rounded-md hover:bg-gray-100 transition-colors',
                                            yearPage === 0 &&
                                                'opacity-50 cursor-not-allowed'
                                        )}
                                    >
                                        <ChevronLeftIcon />
                                    </button>
                                    <span className="text-sm font-semibold text-gray-900">
                                        {visibleYears[0]} -{' '}
                                        {visibleYears[visibleYears.length - 1]}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={handleNextPage}
                                        disabled={yearPage >= totalPages - 1}
                                        className={clsx(
                                            'p-2 rounded-md hover:bg-gray-100 transition-colors',
                                            yearPage >= totalPages - 1 &&
                                                'opacity-50 cursor-not-allowed'
                                        )}
                                    >
                                        <ChevronRightIcon />
                                    </button>
                                </div>

                                {/* Year Grid */}
                                <div className="grid grid-cols-4 gap-2">
                                    {visibleYears.map((y) => {
                                        const selected =
                                            tabIndex === 0
                                                ? y === selectedHijriYear
                                                : y === selectedGregYear
                                        const isDisabled =
                                            tabIndex === 1 &&
                                            y > gregorianCutoff

                                        return (
                                            <button
                                                key={y}
                                                type="button"
                                                onClick={() =>
                                                    tabIndex === 0
                                                        ? onClickHijriYear(y)
                                                        : onClickGregYear(y)
                                                }
                                                disabled={isDisabled}
                                                className={clsx(
                                                    'py-3 text-sm rounded-lg transition-all',
                                                    selected
                                                        ? 'bg-primary-50 text-primary-600 border border-primary-600 font-semibold'
                                                        : 'hover:bg-gray-100 text-gray-700',
                                                    isDisabled &&
                                                        'opacity-50 cursor-not-allowed'
                                                )}
                                            >
                                                {y}
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>
                        ) : tabIndex === 1 ? (
                            /* Gregorian Day Calendar */
                            <div className="border border-gray-200 rounded-lg p-4">
                                {/* Month/Year Header */}
                                <div className="flex justify-between items-center mb-4">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setGregMonthView((m) => {
                                                if (m === 1) {
                                                    const prev =
                                                        (selectedGregYear ??
                                                            gregYearView) - 1
                                                    setSelectedGregYear(prev)
                                                    return 12
                                                }
                                                return m - 1
                                            })
                                        }}
                                        className="p-2 rounded-md hover:bg-gray-100 transition-colors"
                                    >
                                        <ChevronLeftIcon />
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowGregMonthList((s) => !s)
                                        }
                                        className="text-lg font-bold text-gray-900 hover:text-primary-600 cursor-pointer"
                                    >
                                        {monthNames[gregMonthView - 1]}{' '}
                                        {selectedGregYear ?? gregorianCutoff}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            const displayYear =
                                                selectedGregYear ??
                                                gregorianCutoff
                                            const disableNextMonth =
                                                displayYear ===
                                                    gregorianCutoff &&
                                                gregMonthView === 12
                                            if (disableNextMonth) return

                                            setGregMonthView((m) => {
                                                if (m === 12) {
                                                    const nextY =
                                                        displayYear + 1
                                                    if (nextY > gregorianCutoff)
                                                        return 12
                                                    setSelectedGregYear(nextY)
                                                    return 1
                                                }
                                                return m + 1
                                            })
                                        }}
                                        disabled={
                                            (selectedGregYear ??
                                                gregorianCutoff) ===
                                                gregorianCutoff &&
                                            gregMonthView === 12
                                        }
                                        className={clsx(
                                            'p-2 rounded-md hover:bg-gray-100 transition-colors',
                                            (selectedGregYear ??
                                                gregorianCutoff) ===
                                                gregorianCutoff &&
                                                gregMonthView === 12 &&
                                                'opacity-50 cursor-not-allowed'
                                        )}
                                    >
                                        <ChevronRightIcon />
                                    </button>
                                </div>

                                {/* Month Dropdown */}
                                {showGregMonthList && (
                                    <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-3 mb-4">
                                        <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto">
                                            {monthNames.map((label, i) => {
                                                const m = i + 1
                                                const sel =
                                                    selectedGregMonth === m
                                                return (
                                                    <button
                                                        key={label}
                                                        type="button"
                                                        onClick={() =>
                                                            onClickGregMonthList(
                                                                m
                                                            )
                                                        }
                                                        className={clsx(
                                                            'text-left px-3 py-2 text-sm rounded-lg transition-colors',
                                                            sel
                                                                ? 'bg-primary-50 text-primary-600 border border-primary-600'
                                                                : 'hover:bg-gray-100 text-gray-700'
                                                        )}
                                                    >
                                                        {m}. {label}
                                                    </button>
                                                )
                                            })}
                                        </div>
                                    </div>
                                )}

                                {/* Week Header */}
                                <div className="grid grid-cols-7 gap-1 mb-2">
                                    {weekDays.map((d) => (
                                        <div
                                            key={d}
                                            className="text-center text-xs font-semibold text-gray-500 py-1"
                                        >
                                            {d}
                                        </div>
                                    ))}
                                </div>

                                {/* Days Grid */}
                                <div className="space-y-1">
                                    {buildMonthGrid(
                                        gregMonthView,
                                        selectedGregYear ?? gregorianCutoff
                                    ).map((week, i) => (
                                        <div
                                            key={i}
                                            className="grid grid-cols-7 gap-1"
                                        >
                                            {week.map((d, di) => {
                                                if (!d)
                                                    return (
                                                        <div
                                                            key={di}
                                                            className="h-10"
                                                        />
                                                    )

                                                const displayYear =
                                                    selectedGregYear ??
                                                    gregorianCutoff
                                                const isToday =
                                                    d === today.getUTCDate() &&
                                                    gregMonthView ===
                                                        today.getUTCMonth() +
                                                            1 &&
                                                    displayYear ===
                                                        today.getFullYear()

                                                const isSelected =
                                                    d === selectedGregDay &&
                                                    gregMonthView ===
                                                        selectedGregMonth &&
                                                    displayYear ===
                                                        selectedGregYear

                                                return (
                                                    <button
                                                        key={di}
                                                        type="button"
                                                        onClick={() =>
                                                            selectedGregYear
                                                                ? onSelectGregorianDay(
                                                                      d
                                                                  )
                                                                : setMonthOrYearTab(
                                                                      1
                                                                  )
                                                        }
                                                        className={clsx(
                                                            'h-10 w-10 rounded-full text-sm transition-colors',
                                                            isSelected
                                                                ? 'bg-primary-600 text-white'
                                                                : 'hover:bg-gray-100 text-gray-700',
                                                            isToday &&
                                                                !isSelected &&
                                                                'border border-gray-300'
                                                        )}
                                                    >
                                                        {d}
                                                    </button>
                                                )
                                            })}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            /* Hijri Month List */
                            <div className="border border-gray-200 rounded-lg p-4">
                                <div className="grid grid-cols-2 gap-2">
                                    {monthNames.map((label, i) => {
                                        const m = i + 1
                                        const selected =
                                            currentSelectionMonth === m
                                        return (
                                            <button
                                                key={label}
                                                type="button"
                                                onClick={() =>
                                                    tabIndex === 0
                                                        ? onClickHijriMonth(m)
                                                        : onClickGregMonthList(
                                                              m
                                                          )
                                                }
                                                className={clsx(
                                                    'text-left px-4 py-3 text-sm rounded-lg transition-colors',
                                                    selected
                                                        ? 'bg-primary-50 text-primary-600 border border-primary-600 font-medium'
                                                        : 'hover:bg-gray-100 text-gray-700'
                                                )}
                                            >
                                                {m}. {label}
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {error && (
                <span className="form-error text-red-500 text-sm" role="alert">
                    {t(error)}
                </span>
            )}

            {!error && helperText && (
                <span className="form-helper text-gray-700 text-sm">
                    {t(helperText)}
                </span>
            )}
        </div>
    )
}

HijriCalendar.displayName = 'HijriCalendar'

/**
 * Props for FormHijriCalendar - React Hook Form integrated component
 */
export type FormHijriCalendarProps<T extends FieldValues> = Omit<
    HijriCalendarProps,
    'value' | 'onChange' | 'onBlur' | 'showHijri'
> & {
    control?: Control<T>
    name: Path<T>
    rules?: any
    nationalIdFieldName?: Path<T>
    driverIdFieldName?: Path<T>
}

/**
 * FormHijriCalendar - HijriCalendar integrated with React Hook Form
 * Automatically determines whether to show Hijri based on National ID / Driver ID
 */
export function FormHijriCalendar<T extends FieldValues>({
    name,
    control,
    rules,
    nationalIdFieldName,
    driverIdFieldName,
    ...props
}: FormHijriCalendarProps<T>) {
    const formContext = useFormContext<T>()
    const resolvedControl = control || formContext?.control

    const {
        field: { value, onChange, onBlur },
        fieldState: { error },
    } = useController({
        name,
        control: resolvedControl,
        rules,
    })

    // Watch National ID and Driver ID for determining calendar type
    const watchedNationalId = useWatch({
        control: resolvedControl,
        name: nationalIdFieldName as Path<T>,
    })

    const watchedDriverId = useWatch({
        control: resolvedControl,
        name: driverIdFieldName as Path<T>,
    })

    const nationalIdStr = watchedNationalId ? String(watchedNationalId) : ''
    const driverIdStr = watchedDriverId ? String(watchedDriverId) : ''

    // Track if ID was previously filled (for clearing DOB when ID is cleared)
    const prevIsIdEmpty = useRef<boolean | null>(null)
    const isIdEmpty = !nationalIdStr && !driverIdStr

    // Clear DOB when both ID fields become empty (were previously filled)
    useEffect(() => {
        if (prevIsIdEmpty.current === false && isIdEmpty === true) {
            // Clear DOB form value when IDs are cleared
            onChange(null)
        }
        prevIsIdEmpty.current = isIdEmpty
    }, [isIdEmpty, onChange])

    // Show Hijri only if National ID / Driver ID doesn't start with '2'
    const showHijri = !(
        nationalIdStr.startsWith('2') || driverIdStr.startsWith('2')
    )

    return (
        <HijriCalendar
            {...props}
            name={name}
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            error={error?.message}
            showHijri={showHijri}
        />
    )
}

export default HijriCalendar
