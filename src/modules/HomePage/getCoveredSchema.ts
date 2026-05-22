import { z } from 'zod'

/**
 * Helpers
 */
// const onlyNumbers = (length?: number) =>
//     z
//         .string()
//         .regex(/^\d+$/, 'Only numbers are allowed')
//         .refine(
//             (val) => (length ? val.length === length : true),
//             `Must be exactly ${length} digits`
//         )

/**
 * Schema
 */
export const getCoveredSchema = z
    .object({
        vehicleOption: z.enum(['existing', 'new', 'transfer']),

        nationalId: z.string().regex(/^[12]\d{9}$/, {
            message:
                'National ID must start with 1 or 2 and be exactly 10 digits',
        }),

        mobile: z.string().regex(/^5\d{8}$/, {
            message: 'Mobile number must start with 5 and be exactly 9 digits',
        }),
        countryCode: z.string().min(1, 'Country code is required'),

        email: z.string().email('Invalid email').optional().or(z.literal('')),

        dob: z.string().min(1, 'Date of Birth is required'),

        /** Existing Vehicle */
        sequenceNo: z.string().optional(),

        /** New Vehicle */
        customNumber: z.string().optional(),
        modelYear: z
            .date()
            .optional()
            .refine(
                (date) => {
                    if (!date) return true
                    const year = date.getFullYear()
                    const currentYear = new Date().getFullYear()
                    return year >= 1930 && year <= currentYear + 1
                },
                {
                    message: `Year must be between 1930 and ${new Date().getFullYear() + 1}`,
                }
            ),

        /** Ownership Transfer */
        sellerNationalId: z.string().optional(),

        terms: z.boolean().refine((val) => val === true, {
            message: '',
        }),

        promotional: z.boolean().optional(),
    })
    .superRefine((data, ctx) => {
        /**
         * EXISTING VEHICLE
         */
        if (data.vehicleOption === 'existing') {
            if (!data.sequenceNo) {
                ctx.addIssue({
                    path: ['sequenceNo'],
                    message: 'Sequence number is required',
                    code: z.ZodIssueCode.custom,
                })
            } else if (!/^\d{2,9}$/.test(data.sequenceNo)) {
                ctx.addIssue({
                    path: ['sequenceNo'],
                    message: 'Sequence number must be between 2 and 9 digits',
                    code: z.ZodIssueCode.custom,
                })
            }
        }

        /**
         * NEW VEHICLE
         */
        if (data.vehicleOption === 'new') {
            if (!data.customNumber) {
                ctx.addIssue({
                    path: ['customNumber'],
                    message: 'Custom number is required',
                    code: z.ZodIssueCode.custom,
                })
            } else if (!/^[a-zA-Z0-9]{1,15}$/.test(data.customNumber)) {
                ctx.addIssue({
                    path: ['customNumber'],
                    message:
                        'Custom number must be alphanumeric and up to 15 characters',
                    code: z.ZodIssueCode.custom,
                })
            }

            if (!data.modelYear) {
                ctx.addIssue({
                    path: ['modelYear'],
                    message: 'Model year is required',
                    code: z.ZodIssueCode.custom,
                })
            }
        }

        /**
         * OWNERSHIP TRANSFER
         */
        if (data.vehicleOption === 'transfer') {
            if (!data.sequenceNo) {
                ctx.addIssue({
                    path: ['sequenceNo'],
                    message: 'Sequence number is required',
                    code: z.ZodIssueCode.custom,
                })
            } else if (!/^\d{2,9}$/.test(data.sequenceNo)) {
                ctx.addIssue({
                    path: ['sequenceNo'],
                    message: 'Sequence number must be between 2 and 9 digits',
                    code: z.ZodIssueCode.custom,
                })
            }

            if (!data.sellerNationalId) {
                ctx.addIssue({
                    path: ['sellerNationalId'],
                    message: 'Seller National ID is required',
                    code: z.ZodIssueCode.custom,
                })
            } else if (!/^[12]\d{9}$/.test(data.sellerNationalId)) {
                ctx.addIssue({
                    path: ['sellerNationalId'],
                    message:
                        'Seller National ID must start with 1 or 2 and be exactly 10 digits',
                    code: z.ZodIssueCode.custom,
                })
            }
        }
    })

export type GetCoveredFormValues = z.infer<typeof getCoveredSchema>
