import React, {
    forwardRef,
    memo,
    useCallback,
    useEffect,
    useImperativeHandle,
    useRef,
    useState,
} from 'react'
import { useTranslation } from 'react-i18next'

/**
 * Handle interface for DynamicOtpInput to expose imperative methods like reset.
 */
export interface DynamicOtpInputHandle {
    reset: () => void
}

/**
 * Interface for memoized OTP Input item to prevent unnecessary rerenders
 * when only the parent timer ticks.
 */
interface OtpInputItemProps {
    index: number
    value: string
    disabled: boolean
    onChange: (e: React.ChangeEvent<HTMLInputElement>, index: number) => void
    onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>, index: number) => void
    onPaste: (e: React.ClipboardEvent<HTMLInputElement>) => void
    inputRef: (el: HTMLInputElement | null) => void
    hasError?: boolean
}

/**
 * Memoized individual OTP input field.
 */
const OtpInputItem = memo(
    ({
        index,
        value,
        disabled,
        onChange,
        onKeyDown,
        onPaste,
        inputRef,
        hasError,
    }: OtpInputItemProps) => {
        return (
            <input
                ref={inputRef}
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={1}
                value={value || ''}
                onChange={(e) => onChange(e, index)}
                onKeyDown={(e) => onKeyDown(e, index)}
                onPaste={onPaste}
                disabled={disabled}
                className={`w-full h-10 text-center text-lg font-normal border rounded-sm focus:outline-none transition-colors ${
                    hasError
                        ? 'border-red-500 focus:border-red-500'
                        : 'border-gray-300 focus:border-brand-400'
                }`}
            />
        )
    }
)

OtpInputItem.displayName = 'OtpInputItem'

interface DynamicOtpInputProps {
    length?: number
    otp: string[]
    setOtp: (otp: string[]) => void
    onResend?: () => void
    disabled?: boolean
    timerDuration?: number
    error?: string
    required?: boolean
}

/**
 * Helper to format seconds into MM:SS format.
 */
const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs
        .toString()
        .padStart(2, '0')}`
}

/**
 * A dynamic and optimized OTP input component with auto-focus, backspace handling,
 * paste support, and an internal resend timer.
 */
const DynamicOtpInput = forwardRef<DynamicOtpInputHandle, DynamicOtpInputProps>(
    (
        {
            length = 6,
            otp,
            setOtp,
            onResend,
            disabled = false,
            timerDuration = 30,
            error,
        },
        ref
    ) => {
        const { t } = useTranslation()
        const [timeLeft, setTimeLeft] = useState(0)
        const inputRefs = useRef<(HTMLInputElement | null)[]>([])

        /**
         * Expose reset method to parent component.
         */
        useImperativeHandle(
            ref,
            () => ({
                reset: () => {
                    setOtp(new Array(length).fill(''))
                    setTimeLeft(0)
                    // Focus first field after reset
                    setTimeout(() => inputRefs.current[0]?.focus(), 0)
                },
            }),
            [length, setOtp]
        )

        /**
         * Timer logic for resend cooldown.
         */
        useEffect(() => {
            let timer: ReturnType<typeof setInterval>
            if (timeLeft > 0) {
                timer = setInterval(() => {
                    setTimeLeft((prev) => prev - 1)
                }, 1000)
            }
            return () => {
                if (timer) clearInterval(timer)
            }
        }, [timeLeft])

        /**
         * Handles digit changes and auto-focusing the next field.
         */
        const handleChange = useCallback(
            (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
                const val = e.target.value
                if (disabled) return

                // Only allow numbers
                if (val && !/^\d+$/.test(val)) return

                const newOtp = [...otp]
                // Store only the last character entered
                newOtp[index] = val.slice(-1)
                setOtp(newOtp)

                // Move focus to next input if a digit was entered
                if (val && index < length - 1) {
                    inputRefs.current[index + 1]?.focus()
                }
            },
            [disabled, length, otp, setOtp]
        )

        /**
         * Handles backspace for deleting and moving focus back.
         */
        const handleKeyDown = useCallback(
            (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
                if (disabled) return

                if (e.key === 'Backspace') {
                    if (!otp[index] && index > 0) {
                        // If current field is empty, move focus to previous and clear it
                        const newOtp = [...otp]
                        newOtp[index - 1] = ''
                        setOtp(newOtp)
                        inputRefs.current[index - 1]?.focus()
                    }
                } else if (e.key === 'ArrowLeft' && index > 0) {
                    inputRefs.current[index - 1]?.focus()
                } else if (e.key === 'ArrowRight' && index < length - 1) {
                    inputRefs.current[index + 1]?.focus()
                }
            },
            [disabled, length, otp, setOtp]
        )

        /**
         * Handles pasting the entire 6-digit OTP code.
         */
        const handlePaste = useCallback(
            (e: React.ClipboardEvent<HTMLInputElement>) => {
                e.preventDefault()
                if (disabled) return

                const pastedData = e.clipboardData
                    .getData('text')
                    .trim()
                    .slice(0, length)
                if (!/^\d+$/.test(pastedData)) return

                const newOtp = [...otp]
                pastedData.split('').forEach((char, i) => {
                    if (i < length) {
                        newOtp[i] = char
                    }
                })
                setOtp(newOtp)

                // Focus either next empty field or the very last field
                const nextIndex =
                    pastedData.length < length ? pastedData.length : length - 1
                inputRefs.current[nextIndex]?.focus()
            },
            [disabled, length, otp, setOtp]
        )

        /**
         * Handles the Resend OTP button click.
         */
        const handleResendClick = useCallback(() => {
            setOtp(new Array(length).fill(''))
            setTimeLeft(timerDuration)
            onResend?.()
            // Auto-focus first field for better UX
            setTimeout(() => inputRefs.current[0]?.focus(), 0)
        }, [length, onResend, setOtp, timerDuration])

        return (
            <div className="flex flex-col gap-4 w-full">
                {/* OTP Input Fields Container */}
                <div className="flex gap-2 justify-between w-full">
                    {Array.from({ length }).map((_, index) => (
                        <OtpInputItem
                            key={index}
                            index={index}
                            value={otp[index]}
                            disabled={disabled}
                            onChange={handleChange}
                            onKeyDown={handleKeyDown}
                            onPaste={handlePaste}
                            hasError={!!error}
                            inputRef={(el) => {
                                inputRefs.current[index] = el
                            }}
                        />
                    ))}
                </div>

                {error && (
                    <p className="text-red-500 text-sm mt-[-8px]">{error}</p>
                )}

                {/* Resend OTP Section */}
                <div className="text-left">
                    {timeLeft > 0 ? (
                        <p className="text-gray-500 text-sm">
                            {t('Retry in')}{' '}
                            <span className="">{formatTime(timeLeft)}</span>
                        </p>
                    ) : (
                        <button
                            type="button"
                            className="text-brand-600 font-medium text-[14px] hover:cursor-pointer flex justify-center w-full"
                            onClick={handleResendClick}
                            disabled={disabled}
                        >
                            {t('Resend OTP')}
                        </button>
                    )}
                </div>
            </div>
        )
    }
)

DynamicOtpInput.displayName = 'DynamicOtpInput'

export default DynamicOtpInput
