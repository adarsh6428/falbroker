import clsx from 'clsx'
import { useRef, useState, type InputHTMLAttributes } from 'react'
import {
    useController,
    type Control,
    type FieldValues,
    type Path,
    type RegisterOptions,
} from 'react-hook-form'
import { Dropdown, type DropdownOption } from '../Dropdown/Dropdown'
import { t } from 'i18next'

export type IconProps = {
    icon: React.ReactNode
    onClick?: () => void
    onMouseEnter?: () => void
    onMouseLeave?: () => void
    ariaLabel?: string
}

export type MobileNumberInputProps = {
    countryCode?: string
    phoneNumber?: string
    // countryCodeChange might handle the code string directly
    onCountryCodeChange?: (code: string) => void
    onPhoneNumberChange?: (number: string) => void
    countryOptions: DropdownOption[]
    label?: string
    error?: string
    helperText?: string
    disabled?: boolean
    required?: boolean
    containerClassName?: string
    placeholder?: string
    name?: string
    id?: string
    countryCodeName?: string
    countryCodeId?: string
    dropdownSelectClass?: string
    dropdownContainerClass?: string
    endIcon?: IconProps
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'>

/**
 * Standalone MobileNumberInput component
 * Combines a Country Code dropdown and a Phone Number input
 */
export const MobileNumberInput = ({
    countryCode,
    phoneNumber,
    onCountryCodeChange,
    onPhoneNumberChange,
    countryOptions,
    label,
    error,
    helperText,
    disabled,
    required,
    containerClassName,
    placeholder = '000 000 0000',
    name,
    id,
    countryCodeName,
    countryCodeId,
    dropdownContainerClass,
    dropdownSelectClass,
    endIcon,
    ...rest
}: MobileNumberInputProps) => {
    const [isFocused, setIsFocused] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)

    // Handle focus for the entire container
    const handleFocus = () => setIsFocused(true)
    const handleBlur = () => setIsFocused(false)

    // Base styles reusing design system tokens
    // We recreate the look of a TextField container
    const containerClasses = clsx(
        'flex items-center border rounded-md transition-shadow duration-200',
        'border-gray-300',
        isFocused && 'border-primary ring-0 ring-primary',
        error && !isFocused && 'border-red-500',
        disabled && 'bg-gray-100 cursor-not-allowed',
        containerClassName
    )

    const renderIcon = (icon?: IconProps) =>
        icon && (
            <span
                role={icon.onClick ? 'button' : undefined}
                aria-label={icon.ariaLabel}
                className="flex items-center px-3 text-gray-500 cursor-pointer"
                onClick={icon.onClick}
                onMouseEnter={icon.onMouseEnter}
                onMouseLeave={icon.onMouseLeave}
            >
                {icon.icon}
            </span>
        )

    return (
        <div className="flex flex-col gap-1.5 w-full">
            {label && (
                <label
                    htmlFor={id || name}
                    className="text-sm text-gray-700 font-medium"
                >
                    {t(label)}
                    {required && <span className="text-red-500">*</span>}
                </label>
            )}

            <div
                className={`relative ${containerClasses}`}
                onFocus={handleFocus}
                onBlur={(e) => {
                    // Check if focus is moving outside the component
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                        handleBlur()
                    }
                }}
            >
                {/* Country Code Dropdown */}
                <div className={`w-27.5 shrink-0 ${dropdownContainerClass}`}>
                    <Dropdown
                        options={countryOptions}
                        value={countryCode}
                        onChange={(val) => onCountryCodeChange?.(val)}
                        placeholder="+000"
                        searchable={true}
                        disabled={disabled}
                        // Override styles to remove borders and blend in
                        selectClassName={`!border-none !bg-transparent !shadow-none !rounded-r-none focus:!ring-0 pl-3 pr-8 ${dropdownSelectClass}`}
                        containerClassName="!w-full"
                        name={countryCodeName}
                        id={countryCodeId}
                    />
                </div>

                {/* Phone Number Input */}
                <input
                    ref={inputRef}
                    type="tel"
                    inputMode="numeric"
                    value={phoneNumber}
                    onChange={(e) => {
                        const val = e.target.value
                        // Allow only numbers
                        if (/^\d*$/.test(val)) {
                            onPhoneNumberChange?.(val)
                        }
                    }}
                    disabled={disabled}
                    placeholder={placeholder}
                    className={clsx(
                        'flex-1 bg-transparent border-none focus:ring-0 focus:outline-none px-3 py-2.5 text-gray-900',
                        'placeholder:text-gray-400 w-full',
                        disabled && 'cursor-not-allowed text-gray-500',
                        endIcon && 'pr-8'
                    )}
                    name={name}
                    id={id}
                    {...rest}
                />

                {/* End Icon */}
                {endIcon && (
                    <span className="absolute inset-y-0 right-0 flex items-center pl-3 cursor-pointer text-inherit">
                        {renderIcon(endIcon)}
                    </span>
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

/**
 * Props for FormMobileNumberInput
 * Requires separate control/name for country code and phone number
 */
export type FormMobileNumberInputProps<T extends FieldValues> = Omit<
    MobileNumberInputProps,
    | 'countryCode'
    | 'phoneNumber'
    | 'onCountryCodeChange'
    | 'onPhoneNumberChange'
    | 'name'
    | 'error'
> & {
    control: Control<T>
    name: Path<T> // Name for the phone number field
    countryCodeName: Path<T> // Name for the country code field
    rules?: RegisterOptions<T>
    onChange?: (
        e: React.ChangeEvent<HTMLInputElement>,
        onChange: (value: unknown) => void
    ) => void
}

/**
 * FormMobileNumberInput - Integrated with React Hook Form
 */
export function FormMobileNumberInput<T extends FieldValues>({
    name,
    countryCodeName,
    control,
    rules,
    onChange,
    ...props
}: FormMobileNumberInputProps<T>) {
    const {
        field: { value: phoneNumberValue, onChange: onPhoneNumberChange },
        fieldState: { error: phoneNumberError },
    } = useController({
        name,
        control,
        rules,
    })

    const {
        field: {
            value: countryCodeValue,
            onChange: onCountryCodeChange,
            name: countryName,
        },
        fieldState: { error: countryCodeError },
    } = useController({
        name: countryCodeName,
        control,
    })

    // Combine errors if both exist, or prioritize one
    const error = phoneNumberError?.message || countryCodeError?.message

    return (
        <MobileNumberInput
            {...props}
            phoneNumber={phoneNumberValue ?? ''}
            onPhoneNumberChange={(val) => {
                if (onChange) {
                    const e = {
                        target: { value: val },
                    } as React.ChangeEvent<HTMLInputElement>
                    onChange(e, onPhoneNumberChange)
                } else {
                    onPhoneNumberChange(val)
                }
            }}
            countryCode={countryCodeValue}
            onCountryCodeChange={(val) => onCountryCodeChange(val)}
            error={error}
            name={name}
            id={name}
            countryCodeName={countryName}
            countryCodeId={countryName}
        />
    )
}

export default MobileNumberInput
