import {
    useEffect,
    useRef,
    useState,
    type ChangeEvent,
    type ClipboardEvent,
    type KeyboardEvent,
} from 'react'
import {
    useController,
    type FieldValues,
    type Path,
    type UseControllerProps,
} from 'react-hook-form'

export type OTPInputProps = {
    length?: number
    value?: string
    onChange?: (value: string) => void
    label?: string
    helperText?: string
    error?: string
    disabled?: boolean
    containerClassName?: string
    inputClassName?: string
    type?: 'number' | 'text'
    placeholder?: string
    name?: string
    id?: string
}

/**
 * Standalone OTP Input component
 */
export const OTPInput = ({
    length = 6,
    value = '',
    onChange,
    label,
    helperText,
    error,
    disabled = false,
    containerClassName = '',
    inputClassName = '',
    type = 'text',
    placeholder,
    name,
    id,
}: OTPInputProps) => {
    const [otp, setOtp] = useState<string[]>(new Array(length).fill(''))
    const inputRefs = useRef<(HTMLInputElement | null)[]>([])

    // Sync local state with prop value
    useEffect(() => {
        if (value !== undefined) {
            const newOtp = value.split('').slice(0, length)
            // Fill the rest with empty strings if value is shorter than length
            const filledOtp = [
                ...newOtp,
                ...new Array(length - newOtp.length).fill(''),
            ]
            setOtp(filledOtp)
        }
    }, [value, length])

    const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
        const val = e.target.value
        if (disabled) return

        // Handle last character entry (normal typing)
        // If user types in a field that already has a value, we take the last char
        const newValue = val.slice(-1)

        // Ensure only numbers if type is number
        if (type === 'number' && newValue && !/^\d+$/.test(newValue)) {
            return
        }

        const newOtp = [...otp]
        newOtp[index] = newValue
        updateOtp(newOtp)

        // Move to next input if value is entered
        if (newValue && index < length - 1) {
            inputRefs.current[index + 1]?.focus()
        }
    }

    const handleKeyDown = (
        e: KeyboardEvent<HTMLInputElement>,
        index: number
    ) => {
        if (disabled) return

        if (
            e.key === 'Backspace' &&
            !otp[index] &&
            index > 0 &&
            inputRefs.current[index - 1]
        ) {
            // Move to previous input on backspace if current is empty
            inputRefs.current[index - 1]?.focus()
        } else if (e.key === 'ArrowLeft' && index > 0) {
            e.preventDefault()
            inputRefs.current[index - 1]?.focus()
        } else if (e.key === 'ArrowRight' && index < length - 1) {
            e.preventDefault()
            inputRefs.current[index + 1]?.focus()
        }
    }

    const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault()
        if (disabled) return

        const pastedData = e.clipboardData.getData('text').slice(0, length)

        // Validate if type is number
        if (type === 'number' && !/^\d+$/.test(pastedData)) {
            return
        }

        const newOtp = [...otp]
        pastedData.split('').forEach((char, i) => {
            if (i < length) newOtp[i] = char
        })

        updateOtp(newOtp)

        // Focus successful pasted index or last index
        const focusIndex = Math.min(pastedData.length, length - 1)
        inputRefs.current[focusIndex]?.focus()
    }

    const updateOtp = (newOtp: string[]) => {
        setOtp(newOtp)
        onChange?.(newOtp.join(''))
    }

    // Common styling matching TextField
    const baseInputStyles =
        'w-10 h-10 text-center bg-gray-50 border rounded-md border-gray-300 focus:border-primary focus:ring-0 focus:outline-none placeholder:text-gray-400'
    const errorStyles = 'border-red-500 focus:border-red-500'

    return (
        <div className={`${containerClassName} flex flex-col gap-1.5`}>
            {label && (
                <label
                    htmlFor={id ? `${id}-0` : name ? `${name}-0` : undefined}
                    className="text-sm text-gray-700 font-medium"
                >
                    {label}
                </label>
            )}

            <div className="flex gap-2">
                {otp.map((digit, index) => (
                    <input
                        key={index}
                        ref={(ref) => {
                            inputRefs.current[index] = ref
                        }}
                        type={type === 'number' ? 'tel' : 'text'}
                        inputMode={type === 'number' ? 'numeric' : 'text'}
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleChange(e, index)}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                        onPaste={handlePaste}
                        disabled={disabled}
                        placeholder={placeholder}
                        className={`${baseInputStyles} ${
                            error ? errorStyles : ''
                        } ${inputClassName}`}
                        autoComplete="off"
                        name={name ? `${name}-${index}` : undefined}
                        id={id ? `${id}-${index}` : undefined}
                    />
                ))}
            </div>

            {error && (
                <span className="form-error text-red-500 text-sm" role="alert">
                    {error}
                </span>
            )}

            {!error && helperText && (
                <span className="form-helper text-gray-700 text-sm">
                    {helperText}
                </span>
            )}
        </div>
    )
}

/**
 * Props for FormOTPInput - React Hook Form integrated component
 */
export type FormOTPInputProps<T extends FieldValues> = Omit<
    OTPInputProps,
    'value' | 'onChange'
> &
    UseControllerProps<T> & {
        name: Path<T>
    }

/**
 * FormOTPInput - OTPInput integrated with React Hook Form
 */
export function FormOTPInput<T extends FieldValues>({
    name,
    control,
    rules,
    defaultValue,
    shouldUnregister,
    ...otpProps
}: FormOTPInputProps<T>) {
    const {
        field: { value, onChange },
        fieldState: { error },
    } = useController({
        name,
        control,
        rules,
        defaultValue,
        shouldUnregister,
    })

    return (
        <OTPInput
            {...otpProps}
            value={value}
            onChange={onChange}
            error={error?.message}
            name={name}
            id={name}
        />
    )
}

export default OTPInput
