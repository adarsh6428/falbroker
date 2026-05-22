import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

// Define the validation schema
const otpVerificationSchema = z.object({
    countryCode: z.string().min(1, 'Country code is required'),
    phoneNumber: z.string().min(1, 'Phone number is required'),
    otp: z
        .string()
        .length(6, 'OTP must be 6 digits')
        .regex(/^\d+$/, 'OTP must be numbers'),
})

export type OTPVerificationFormValues = z.infer<typeof otpVerificationSchema>

export type TCurrentStats =
    | 'OTP_SUCCESS'
    | 'WELCOME'
    | 'PAYMENT_SUCCESS'
    | undefined

export const useOTPVerification = () => {
    const [isVerified, setIsVerified] = React.useState<TCurrentStats>(undefined)

    const form = useForm<OTPVerificationFormValues>({
        resolver: zodResolver(otpVerificationSchema),
        defaultValues: {
            countryCode: '+966', // Default as seen in image
            phoneNumber: '',
            otp: '',
        },
        mode: 'onBlur',
    })

    const onSubmit = async (data: OTPVerificationFormValues) => {
        console.log('OTP Verification Submitted:', data)
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000))
        setIsVerified('OTP_SUCCESS')
    }

    return {
        form,
        handleSubmit: form.handleSubmit(onSubmit),
        isVerified,
        setIsVerified,
    }
}
