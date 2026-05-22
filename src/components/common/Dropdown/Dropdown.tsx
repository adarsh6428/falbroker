import clsx from 'clsx'
import {
    forwardRef,
    useCallback,
    useEffect,
    useRef,
    useState,
    type InputHTMLAttributes,
} from 'react'
import {
    useController,
    type FieldValues,
    type Path,
    type UseControllerProps,
} from 'react-hook-form'
import { useTranslation } from 'src/context/Language'

export type DropdownOption = {
    code: string
    display: string
    disabled?: boolean
}

export type DropdownProps = {
    label?: string
    options: DropdownOption[]
    placeholder?: string
    helperText?: string
    error?: string
    required?: boolean
    fullWidth?: boolean
    clearable?: boolean
    searchable?: boolean
    onClear?: () => void
    containerClassName?: string
    labelClassName?: string
    selectClassName?: string
    value?: string
    name?: string
    disabled?: boolean
    onChange?: (value: string) => void
    onBlur?: () => void
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'>

/**
 * Standalone Dropdown component (without React Hook Form)
 * Use this when you need a simple select without form integration
 */
export const Dropdown = forwardRef<HTMLInputElement, DropdownProps>(
    (
        {
            label,
            options,
            placeholder,
            helperText,
            error,
            required = false,
            fullWidth = true,
            clearable = false,
            searchable = true,
            onClear,
            containerClassName = '',
            labelClassName = '',
            selectClassName = '',
            className,
            id,
            name,
            value,
            disabled,
            onChange,
            onBlur,
            ...rest
        },
        ref
    ) => {
        const { t } = useTranslation()
        const [isOpen, setIsOpen] = useState(false)
        const [searchText, setSearchText] = useState('')
        const [highlightedIndex, setHighlightedIndex] = useState<number>(-1)
        const [openDirection, setOpenDirection] = useState<'up' | 'down'>(
            'down'
        )

        const containerRef = useRef<HTMLDivElement>(null)
        const inputRef = useRef<HTMLInputElement>(null)

        const containerStyles = fullWidth ? 'w-full' : ''
        const inputId = id || name
        const hasValue = value !== undefined && value !== '' && value !== null

        const selectedOption = options.find((opt) => opt.code === value)

        const filteredOptions = searchable
            ? options.filter((option) =>
                  option?.display
                      ?.toLowerCase()
                      ?.includes(searchText.toLowerCase())
              )
            : options

        const inputClasses = [
            'bg-gray-50 border rounded-lg px-[14px] py-[10px] border-gray-300',
            'focus:border-primary focus:ring-0 focus:outline-none',
            'text-gray-900 cursor-pointer',
            'appearance-none pr-5 w-full',
            !hasValue && !searchText ? 'text-gray-500' : '',
            error ? 'border-red-500' : '',
            disabled ? 'bg-gray-100 cursor-not-allowed' : '',
            selectClassName,
            className,
        ]
            .filter(Boolean)
            .join(' ')

        const handleClear = (e: React.MouseEvent) => {
            e.preventDefault()
            e.stopPropagation()
            setSearchText('')
            if (onClear) {
                onClear()
            } else if (onChange) {
                onChange('')
            }
        }

        const handleSelect = (option: DropdownOption) => {
            if (option.disabled) return
            if (onChange) {
                onChange(option.code)
            }
            setSearchText('')
            setIsOpen(false)
        }

        const handleInputClick = () => {
            if (!disabled) {
                setIsOpen(!isOpen)
                if (!isOpen) {
                    calculateOpenDirection()
                    setSearchText('')
                }
            }
        }

        const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            if (searchable) {
                setSearchText(e.target.value)
                if (!isOpen) {
                    setIsOpen(true)
                }
            }
        }

        const handleClickOutside = useCallback(
            (event: MouseEvent) => {
                if (
                    containerRef.current &&
                    !containerRef.current.contains(event.target as Node)
                ) {
                    setIsOpen(false)
                    setSearchText('')
                    if (onBlur) {
                        onBlur()
                    }
                }
            },
            [onBlur]
        )

        const calculateOpenDirection = useCallback(() => {
            if (!containerRef.current) return

            const rect = containerRef.current.getBoundingClientRect()
            const spaceBelow = window.innerHeight - rect.bottom
            const spaceAbove = rect.top

            // 160px threshold to prioritize downwards opening
            if (spaceBelow < 160 && spaceAbove > spaceBelow) {
                setOpenDirection('up')
            } else {
                setOpenDirection('down')
            }
        }, [])

        const handleKeyDown = useCallback(
            (e: React.KeyboardEvent<HTMLInputElement>) => {
                if (disabled) return

                switch (e.key) {
                    case 'ArrowDown':
                        e.preventDefault()
                        if (!isOpen) {
                            calculateOpenDirection()

                            setIsOpen(true)
                            return
                        }
                        setHighlightedIndex((prev) =>
                            Math.min(prev + 1, filteredOptions.length - 1)
                        )
                        break

                    case 'ArrowUp':
                        e.preventDefault()
                        if (!isOpen) return
                        setHighlightedIndex((prev) => Math.max(prev - 1, 0))
                        break

                    case 'Enter':
                        if (
                            isOpen &&
                            highlightedIndex >= 0 &&
                            filteredOptions[highlightedIndex]
                        ) {
                            e.preventDefault()
                            handleSelect(filteredOptions[highlightedIndex])
                        }
                        break

                    case 'Escape':
                        setIsOpen(false)
                        setSearchText('')
                        break

                    case 'Tab':
                        setIsOpen(false)
                        break
                }
            },
            [
                disabled,
                isOpen,
                highlightedIndex,
                filteredOptions,
                calculateOpenDirection,
                handleSelect,
            ]
        )

        useEffect(() => {
            document.addEventListener('mousedown', handleClickOutside)
            return () => {
                document.removeEventListener('mousedown', handleClickOutside)
            }
        }, [handleClickOutside])

        useEffect(() => {
            if (!isOpen) {
                setHighlightedIndex(-1)
            }
        }, [isOpen])

        const displayValue =
            isOpen && searchable ? searchText : selectedOption?.display || ''

        return (
            <div
                className={clsx(
                    containerClassName,
                    containerStyles,
                    'flex flex-col gap-1.5 w-full'
                )}
            >
                {label && (
                    <label
                        className={`text-sm text-gray-700 font-medium ${labelClassName}`}
                    >
                        {label}
                        {required && <span className="text-red-500">*</span>}
                    </label>
                )}

                <div className="relative" ref={containerRef}>
                    <input
                        ref={ref || inputRef}
                        type="text"
                        className={inputClasses}
                        id={inputId}
                        name={name}
                        value={displayValue}
                        placeholder={placeholder || t('Select')}
                        disabled={disabled}
                        readOnly={!searchable}
                        onChange={handleInputChange}
                        onClick={handleInputClick}
                        onKeyDown={handleKeyDown}
                        aria-invalid={!!error}
                        aria-expanded={isOpen}
                        aria-haspopup="listbox"
                        aria-describedby={
                            error
                                ? `${name}-error`
                                : helperText
                                  ? `${name}-helper`
                                  : undefined
                        }
                        {...rest}
                    />

                    {clearable && hasValue && !disabled ? (
                        <button
                            type="button"
                            onClick={handleClear}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                            aria-label={t('Clear selection')}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="w-4 h-4"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>
                    ) : (
                        <span
                            className={`absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="w-4 h-4"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                                />
                            </svg>
                        </span>
                    )}

                    {isOpen && (
                        <ul
                            className={`absolute z-50 w-full bg-white border border-primary rounded-lg shadow-lg max-h-60 overflow-auto
    ${openDirection === 'down' ? 'mt-1 top-full' : 'mb-1 bottom-full'}`}
                            role="listbox"
                        >
                            {filteredOptions.length > 0 ? (
                                filteredOptions.map((option, index) => (
                                    <li
                                        key={option.code}
                                        role="option"
                                        aria-selected={value === option.code}
                                        aria-disabled={option.disabled}
                                        className={`px-3.5 py-2.5 cursor-pointer flex items-center gap-2 ${
                                            option.disabled
                                                ? 'text-gray-400 cursor-not-allowed'
                                                : 'hover:bg-gray-50'
                                        } ${value === option.code ? 'bg-primary-50' : ''}${highlightedIndex === index ? 'bg-gray-50' : ''}`}
                                        onMouseEnter={() =>
                                            setHighlightedIndex(index)
                                        }
                                        onClick={() => handleSelect(option)}
                                    >
                                        {/* <span
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        value === option.value
                          ? "border-primary"
                          : "border-gray-300"
                      }`}
                    >
                      {value === option.value && (
                        <span className="w-2 h-2 rounded-full bg-primary" />
                      )}
                    </span> */}
                                        <span className="text-sm text-gray-900">
                                            {option.display}
                                        </span>
                                    </li>
                                ))
                            ) : (
                                <li className="px-3.5 py-2.5 text-sm text-gray-500">
                                    {t('No options found')}
                                </li>
                            )}
                        </ul>
                    )}
                </div>

                {error && (
                    <span
                        id={`${name}-error`}
                        className="form-error text-red-500 text-sm"
                        role="alert"
                    >
                        {error}
                    </span>
                )}

                {!error && helperText && (
                    <span
                        id={`${name}-helper`}
                        className="form-helper text-gray-700 text-sm"
                    >
                        {helperText}
                    </span>
                )}
            </div>
        )
    }
)

Dropdown.displayName = 'Dropdown'

/**
 * Props for FormDropdown - React Hook Form integrated component
 */
export type FormDropdownProps<T extends FieldValues> = Omit<
    DropdownProps,
    'name' | 'error' | 'value' | 'onChange' | 'onBlur' | 'onClear'
> &
    UseControllerProps<T> & {
        name: Path<T>
    }

/**
 * FormDropdown - Dropdown integrated with React Hook Form
 * Use this inside a FormProvider or pass control prop
 *
 * @example
 * ```tsx
 * // With FormProvider
 * <FormProvider {...methods}>
 *   <FormDropdown
 *     name="country"
 *     label="Country"
 *     options={[
 *       { value: "us", label: "United States" },
 *       { value: "uk", label: "United Kingdom" },
 *     ]}
 *     clearable
 *     searchable
 *     required
 *   />
 * </FormProvider>
 *
 * // With control prop
 * <FormDropdown
 *   control={control}
 *   name="country"
 *   label="Country"
 *   options={countryOptions}
 *   rules={{ required: "Country is required" }}
 *   clearable
 *   searchable
 * />
 * ```
 */
export function FormDropdown<T extends FieldValues>({
    name,
    control,
    rules,
    defaultValue,
    shouldUnregister,
    ...dropdownProps
}: FormDropdownProps<T>) {
    const {
        field: { value, onChange, onBlur, ref, disabled },
        fieldState: { error },
    } = useController({
        name,
        control,
        rules,
        defaultValue,
        shouldUnregister,
    })

    const handleClear = () => {
        onChange('' as T[Path<T>])
    }

    const handleChange = (newValue: string) => {
        onChange(newValue as T[Path<T>])
    }

    return (
        <Dropdown
            {...dropdownProps}
            ref={ref}
            name={name}
            value={value ?? ''}
            onChange={handleChange}
            onBlur={onBlur}
            onClear={handleClear}
            disabled={disabled || dropdownProps.disabled}
            error={error?.message}
            required={dropdownProps.required || !!rules?.required}
        />
    )
}

export default Dropdown
