import { useEffect, useMemo, useState } from 'react'
import Button from '../common/Button/Button'
import { OTPInput } from '../common/OTPInput/OTPInput'

export type AuthOtpStepProps = {
    phoneNumber?: string
    otpLength?: number
    initialSeconds?: number
    submitLabel?: string
    onBack?: () => void
    onSubmit?: (otp: string) => void
    onResend?: () => void
}

const pad2 = (n: number) => String(n).padStart(2, '0')

export default function AuthOtpStep({
    otpLength = 6,
    initialSeconds = 19,
    submitLabel = 'Log In',
    onSubmit,
    onResend,
}: AuthOtpStepProps) {
    const [otp, setOtp] = useState('')
    const [secondsLeft, setSecondsLeft] = useState(initialSeconds)
    const [error, setError] = useState('')

    useEffect(() => {
        setSecondsLeft(initialSeconds)
    }, [initialSeconds])

    useEffect(() => {
        if (secondsLeft <= 0) return
        const t = window.setInterval(() => {
            setSecondsLeft((s) => (s > 0 ? s - 1 : 0))
        }, 1000)
        return () => window.clearInterval(t)
    }, [secondsLeft])

    const timerLabel = useMemo(() => {
        const s = Math.max(0, secondsLeft)
        return `00:${pad2(s)}`
    }, [secondsLeft])

    const handleVerify = (e: React.FormEvent) => {
        e.preventDefault()
        const trimmed = otp.trim()
        if (trimmed.length !== otpLength) {
            setError(`OTP must be ${otpLength} digits`)
            return
        }
        if (!/^\d+$/.test(trimmed)) {
            setError('OTP must be numbers')
            return
        }
        setError('')
        onSubmit?.(trimmed)
    }

    const handleResend = () => {
        onResend?.()
        setSecondsLeft(initialSeconds)
        setError('')
        setOtp('')
    }

    return (
        <div className="w-full">
            <div className="mt-6 text-center">
                <h2 className="text-2xl font-semibold text-blue-900 m-0">
                    Just One More Step!
                </h2>
                <p className="mt-2 text-sm text-gray-600">
                    Please enter the OTP we just sent to your number
                </p>
            </div>

            <form onSubmit={handleVerify} className="mt-8">
                <div className="space-y-2">
                    <div className="text-sm font-medium text-gray-800">
                        Enter OTP
                    </div>
                    <OTPInput
                        length={otpLength}
                        type="number"
                        value={otp}
                        onChange={(v) => {
                            setOtp(v)
                            if (error) setError('')
                        }}
                        error={error}
                        containerClassName="!gap-2"
                        inputClassName="!w-12 !h-12 !rounded-lg !border-blue-600 focus:!border-blue-600"
                    />

                    <div className="text-sm text-gray-600">
                        Didn’t receive the code?{' '}
                        {secondsLeft > 0 ? (
                            <span>Retry in {timerLabel}</span>
                        ) : (
                            <button
                                type="button"
                                className="text-blue-600 font-medium hover:underline"
                                onClick={handleResend}
                            >
                                Resend
                            </button>
                        )}
                    </div>
                </div>

                <div className="mt-10">
                    <Button
                        type="submit"
                        variant="filled"
                        color="primary"
                        fullWidth
                        size="large"
                    >
                        {submitLabel}
                    </Button>
                </div>
            </form>
        </div>
    )
}
