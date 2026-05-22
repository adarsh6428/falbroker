import { z } from 'zod'

export const quotationFormSchema = z.object({
    // Owner Details
    email: z
        .string()
        .min(1, 'Email is required')
        .email('Please enter a valid email address'),

    phone: z
        .string()
        .min(1, 'Mobile number is required')
        .regex(
            /^[0-9]{9,10}$/,
            'Please enter a valid mobile number (9-10 digits)'
        ),

    countryCode: z.string().default('+966'),

    // Vehicle Images
    vehicleImages: z
        .object({
            front: z.instanceof(File).nullable().optional(),
            right: z.instanceof(File).nullable().optional(),
            back: z.instanceof(File).nullable().optional(),
            left: z.instanceof(File).nullable().optional(),
            chassis: z.instanceof(File).nullable().optional(),
        })
        .optional(),

    // Payment Method
    paymentMethod: z.enum(['tabby', 'mada', 'sadad', 'visa', 'amex'] as const, {
        message: 'Please select a payment method',
    }),

    // Terms Agreement
    termsAgreed: z.boolean().refine((val) => val === true, {
        message: 'You must agree to the terms and conditions',
    }),
})

export type QuotationFormData = z.infer<typeof quotationFormSchema>
