import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { useForm, type UseFormReturn } from 'react-hook-form'
import { z } from 'zod'

// Define the validation schema
const contactFormValidationSchema = z.object({
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    email: z
        .string()
        .min(1, 'Email is required')
        .regex(
            /^[a-zA-Z0-9._%+-]+@(([a-zA-Z0-9]+(-+[a-zA-Z0-9]+)*)\.)+[a-zA-Z]{2,}$/,
            'Please enter a valid email address'
        ),
    countryCode: z.string().min(1, 'Country code is required'),
    phoneNumber: z
        .string()
        .min(1, 'Phone number is required')
        .regex(/^\d+$/, 'Phone number must contain only digits'),
    inquiryType: z.string().min(1, 'Type of inquiry is required'),
    inquiryDetails: z
        .string()
        .min(1, 'Inquiry details are required')
        .min(10, 'Inquiry details must be at least 10 characters'),
    attachedFile: z.instanceof(File).optional().nullable(),
})

export type ContactFormValues = z.infer<typeof contactFormValidationSchema>

export type UseContactFormValidationReturn = {
    form: UseFormReturn<ContactFormValues>
    handleSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>
}

export const useContactFormValidation = (): UseContactFormValidationReturn => {
    const form = useForm<ContactFormValues>({
        resolver: zodResolver(contactFormValidationSchema),
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            countryCode: '+966',
            phoneNumber: '',
            inquiryType: '',
            inquiryDetails: '',
            attachedFile: null,
        },
        mode: 'onBlur',
    })

    const onSubmit = (data: ContactFormValues) => {
        console.log('Contact Form Submitted:', data)
        // Add API call or further logic here
    }

    return {
        form,
        handleSubmit: form.handleSubmit(onSubmit),
    }
}
