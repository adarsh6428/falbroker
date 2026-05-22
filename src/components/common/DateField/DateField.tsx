import { startOfDay } from 'date-fns'
import { useCallback, useEffect, useRef, useState } from 'react'
import { DayPicker } from 'react-day-picker'
import 'react-day-picker/style.css'
import { formatDate, parseDateString } from 'src/utils'
import {
    CalendarIcon,
    CloseIcon,
} from '../HijriGregorianCalendar/HijriCalendar'
import { TextField } from '../TextField'

type Mode = 'single' | 'range'
type PickerType = 'date' | 'month-year' | 'year'
type ViewType = 'days' | 'months' | 'years'

const MONTHS = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
]

const MONTHS_SHORT = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
]

export function DateField({
    value,
    onChange,
    label,
    mode = 'single',
    pickerType = 'date',
    minDate,
    maxDate,
    disableFuture,
    disablePast,
    className,
    required,
    disabled,
    placeholder,
    ...props
}: {
    value?: any
    onChange?: (v: any) => void
    label?: string
    mode?: Mode
    pickerType?: PickerType
    minDate?: Date
    maxDate?: Date
    disableFuture?: boolean
    disablePast?: boolean
    className?: string
    required?: boolean
    disabled?: boolean
    placeholder?: string
    error?: string
}) {
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    // Determine initial view based on pickerType
    const getInitialView = useCallback((): ViewType => {
        if (pickerType === 'year') return 'years'
        if (pickerType === 'month-year') return 'months'
        return 'days'
    }, [pickerType])

    const [view, setView] = useState<ViewType>(getInitialView())

    // Convert string value to Date if needed
    const normalizedValue =
        typeof value === 'string' ? parseDateString(value) : value
    const [month, setMonth] = useState<Date>(
        normalizedValue instanceof Date ? normalizedValue : new Date()
    )

    // Update month when value changes from outside
    useEffect(() => {
        if (normalizedValue instanceof Date) {
            setMonth(normalizedValue)
        }
    }, [normalizedValue])

    // Reset view when opening based on pickerType
    useEffect(() => {
        if (open) {
            setView(getInitialView())
        }
    }, [open, getInitialView])

    // ---------- Click outside to close ----------
    useEffect(() => {
        function handler(e: MouseEvent) {
            if (!ref.current?.contains(e.target as Node)) {
                setOpen(false)
            }
        }
        document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [])

    // ---------- Derived display value ----------
    const getDisplayValue = () => {
        if (!normalizedValue) return ''

        if (pickerType === 'year') {
            return normalizedValue.getFullYear().toString()
        }
        if (pickerType === 'month-year') {
            return `${MONTHS[normalizedValue.getMonth()]} ${normalizedValue.getFullYear()}`
        }
        if (mode === 'single') {
            return formatDate(normalizedValue)
        }
        if (normalizedValue?.from) {
            return `${formatDate(normalizedValue.from)} - ${normalizedValue?.to ? formatDate(normalizedValue.to) : ''}`
        }
        return ''
    }

    const getPlaceholder = () => {
        console.log('placeholder', placeholder)
        if (placeholder) return placeholder
        if (pickerType === 'year') return 'YYYY'
        if (pickerType === 'month-year') return 'MMM YYYY'
        return mode === 'single' ? 'DD/MM/YYYY' : 'DD/MM/YYYY - DD/MM/YYYY'
    }

    const textValue = getDisplayValue()

    // ---------- Disabled day rules ----------
    const disabledRules = [
        minDate && { before: minDate },
        maxDate && { after: maxDate },
        disablePast && { before: startOfDay(new Date()) },
        disableFuture && { after: startOfDay(new Date()) },
    ].filter(Boolean)

    // Dynamic year range: 100 years back to 1 year ahead (or user-defined maxDate)
    const currentYear = new Date().getFullYear()
    const currentMonth = new Date().getMonth()
    const endYear = maxDate
        ? maxDate.getFullYear()
        : disableFuture
          ? currentYear
          : currentYear + 1
    const startYear = minDate ? minDate.getFullYear() : currentYear - 100
    const years = Array.from(
        { length: endYear - startYear + 1 },
        (_, i) => startYear + i
    )

    // Check if a month is disabled based on constraints
    const isMonthDisabled = (monthIndex: number) => {
        const year = month.getFullYear()
        const testDate = new Date(year, monthIndex, 1)

        if (
            minDate &&
            testDate < new Date(minDate.getFullYear(), minDate.getMonth(), 1)
        )
            return true
        if (
            maxDate &&
            testDate > new Date(maxDate.getFullYear(), maxDate.getMonth(), 1)
        )
            return true
        if (disablePast && testDate < new Date(currentYear, currentMonth, 1))
            return true
        if (disableFuture && testDate > new Date(currentYear, currentMonth, 1))
            return true

        return false
    }

    // Check if a year is disabled based on constraints
    const isYearDisabled = (year: number) => {
        if (minDate && year < minDate.getFullYear()) return true
        if (maxDate && year > maxDate.getFullYear()) return true
        if (disablePast && year < currentYear) return true
        if (disableFuture && year > currentYear) return true
        return false
    }

    // Handle year selection
    const handleYearSelect = (year: number) => {
        const newDate = new Date(year, month.getMonth(), 1)
        setMonth(newDate)

        if (pickerType === 'year') {
            onChange?.(newDate)
            setOpen(false)
        } else {
            setView('months')
        }
    }

    // Handle month selection
    const handleMonthSelect = (monthIndex: number) => {
        const newDate = new Date(month.getFullYear(), monthIndex, 1)
        setMonth(newDate)

        if (pickerType === 'month-year') {
            onChange?.(newDate)
            setOpen(false)
        } else {
            setView('days')
        }
    }

    const handleClear = (e: React.MouseEvent) => {
        e.stopPropagation()
        // Notify parent (react-hook-form)
        onChange?.(null)
    }

    return (
        <div className={`relative ${className || ''}`} ref={ref}>
            <style>{`
                .custom-scrollbar::-webkit-scrollbar { width: 4px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: #e5e7eb; border-radius: 10px; }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #d1d5db; }
                .date-chip-active { background-color: var(--color-primary); color: var(--color-primary-foreground); border-color: var(--color-primary); }
                .date-chip-inactive { color: var(--color-primary); background-color: var(--color-primary-50); border-color: var(--color-primary-100); }
                .date-chip-inactive:hover { background-color: var(--color-primary-100); }
                .date-item-selected { background-color: var(--color-primary); color: var(--color-primary-foreground); }
                .date-item-current { background-color: var(--color-primary-50); color: var(--color-primary); border: 2px solid var(--color-primary); }
                .date-item-hover:hover { color: var(--color-primary); }
                .date-nav-hover:hover { color: var(--color-primary); }
            `}</style>

            <TextField
                {...props}
                label={label}
                required={required}
                disabled={disabled}
                type="text"
                value={textValue}
                readOnly
                placeholder={getPlaceholder()}
                error={props.error}
                endIcon={{
                    icon: (
                        <span className="flex items-center gap-1">
                            {textValue && !disabled && (
                                <span
                                    role="button"
                                    onClick={handleClear}
                                    className="p-1 hover:bg-gray-200 rounded text-gray-500"
                                >
                                    <CloseIcon />
                                </span>
                            )}
                            <CalendarIcon />
                        </span>
                    ),
                    onClick: () => !disabled && setOpen(!open),
                }}
                onFocus={() => !disabled && setOpen(true)}
            />

            {open && (
                <div className="absolute top-full left-0 mt-2 z-50 bg-white border border-primary-500 shadow-xl rounded-2xl p-4 min-w-[320px]">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setView('years')}
                                className={`px-3 py-1.5 text-sm font-semibold rounded-full transition-all flex items-center gap-1 border
                                    ${view === 'years' ? 'date-chip-active' : 'date-chip-inactive'}`}
                                type="button"
                            >
                                {month.getFullYear()}
                                <svg
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    className={`w-3.5 h-3.5 transition-transform ${view === 'years' ? 'rotate-180' : ''}`}
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M5.23 7.21a.75.75 0 10-1.06 1.06l3.5 3.5a.75.75 0 001.06 0l3.5-3.5a.75.75 0 10-1.06-1.06L10 10.183 5.23 7.21z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </button>
                            {pickerType !== 'year' && (
                                <button
                                    onClick={() =>
                                        setView(
                                            view === 'months'
                                                ? pickerType === 'date'
                                                    ? 'days'
                                                    : 'months'
                                                : 'months'
                                        )
                                    }
                                    className={`px-3 py-1.5 text-sm font-semibold rounded-full transition-all flex items-center gap-1 border
                                        ${view === 'months' ? 'date-chip-active' : 'date-chip-inactive'}`}
                                    type="button"
                                >
                                    {MONTHS_SHORT[month.getMonth()]}
                                    <svg
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                        className={`w-3.5 h-3.5 transition-transform ${view === 'months' ? 'rotate-180' : ''}`}
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M5.23 7.21a.75.75 0 10-1.06 1.06l3.5 3.5a.75.75 0 001.06 0l3.5-3.5a.75.75 0 10-1.06-1.06L10 10.183 5.23 7.21z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </button>
                            )}
                        </div>

                        {/* Navigation Arrows for Days view */}
                        {view === 'days' && (
                            <div className="flex items-center gap-1">
                                <button
                                    onClick={() =>
                                        setMonth(
                                            new Date(
                                                month.getFullYear(),
                                                month.getMonth() - 1
                                            )
                                        )
                                    }
                                    className="p-1.5 hover:bg-gray-100 rounded-full text-gray-500 date-nav-hover transition-colors"
                                    type="button"
                                >
                                    <svg
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                        className="w-5 h-5"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M12.79 5.23a.75.75 0 01.02 1.06L8.832 10l3.978 3.71a.75.75 0 11-1.02 1.1l-4.5-4.25a.75.75 0 010-1.1l4.5-4.25a.75.75 0 011.06.02z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </button>
                                <button
                                    onClick={() =>
                                        setMonth(
                                            new Date(
                                                month.getFullYear(),
                                                month.getMonth() + 1
                                            )
                                        )
                                    }
                                    className="p-1.5 hover:bg-gray-100 rounded-full text-gray-500 date-nav-hover transition-colors"
                                    type="button"
                                >
                                    <svg
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                        className="w-5 h-5"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M7.21 14.77a.75.75 0 01-.02-1.06L11.168 10 7.19 6.29a.75.75 0 111.02-1.1l4.5 4.25a.75.75 0 010 1.1l-4.5 4.25a.75.75 0 01-1.06-.02z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Days View */}
                    {view === 'days' && (
                        <DayPicker
                            month={month}
                            onMonthChange={setMonth}
                            mode={mode as any}
                            selected={normalizedValue}
                            onSelect={(d: any) => {
                                onChange?.(d)
                                if (mode === 'single') setOpen(false)
                            }}
                            disabled={disabledRules as any}
                            showOutsideDays
                            className="m-0"
                            classNames={{
                                month_caption: 'hidden',
                                caption_label: 'hidden',
                                nav: 'hidden',
                            }}
                        />
                    )}

                    {/* Months View */}
                    {view === 'months' && (
                        <div className="grid grid-cols-3 gap-2 py-2">
                            {MONTHS.map((monthName, index) => {
                                const isSelected =
                                    normalizedValue instanceof Date &&
                                    normalizedValue.getMonth() === index &&
                                    normalizedValue.getFullYear() ===
                                        month.getFullYear()
                                const isCurrent = month.getMonth() === index
                                const isDisabled = isMonthDisabled(index)

                                return (
                                    <button
                                        key={monthName}
                                        onClick={() =>
                                            !isDisabled &&
                                            handleMonthSelect(index)
                                        }
                                        disabled={isDisabled}
                                        className={`px-3 py-3 text-sm rounded-xl transition-all font-medium
                                            ${
                                                isSelected
                                                    ? 'date-item-selected shadow-lg scale-105'
                                                    : isCurrent
                                                      ? 'date-item-current'
                                                      : isDisabled
                                                        ? 'text-gray-300 cursor-not-allowed'
                                                        : 'hover:bg-gray-50 text-gray-600 date-item-hover'
                                            }`}
                                        type="button"
                                    >
                                        {MONTHS_SHORT[index]}
                                    </button>
                                )
                            })}
                        </div>
                    )}

                    {/* Years View */}
                    {view === 'years' && (
                        <div className="grid grid-cols-3 gap-2 max-h-[280px] overflow-y-auto px-1 py-1 custom-scrollbar">
                            {years
                                .slice()
                                .reverse()
                                .map((y) => {
                                    const isSelected =
                                        normalizedValue instanceof Date &&
                                        normalizedValue.getFullYear() === y
                                    const isCurrent = month.getFullYear() === y
                                    const isDisabled = isYearDisabled(y)

                                    return (
                                        <button
                                            key={y}
                                            onClick={() =>
                                                !isDisabled &&
                                                handleYearSelect(y)
                                            }
                                            disabled={isDisabled}
                                            className={`px-2 py-2.5 text-sm rounded-xl transition-all font-medium
                                            ${
                                                isSelected
                                                    ? 'date-item-selected shadow-lg scale-105'
                                                    : isCurrent
                                                      ? 'date-item-current'
                                                      : isDisabled
                                                        ? 'text-gray-300 cursor-not-allowed'
                                                        : 'hover:bg-gray-50 text-gray-600 date-item-hover'
                                            }`}
                                            type="button"
                                        >
                                            {y}
                                        </button>
                                    )
                                })}
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}
