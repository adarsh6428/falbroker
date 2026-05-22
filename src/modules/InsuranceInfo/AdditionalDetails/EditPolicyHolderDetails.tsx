import { zodResolver } from '@hookform/resolvers/zod'
import { forwardRef, useImperativeHandle } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { DateField } from 'src/components/common/DateField/DateField'
import type { Language } from 'src/context/Language'
import { GlobalStore } from 'src/store/GlobalStore'
import { JourneyStore } from 'src/store/JourneyStore'
import type { IndividualAddress } from 'src/types/JourneyStore.types'
import { getDriverFullName, type PersonInfo } from 'src/utils/getDriverFullName'
import { getDriverNationalId } from 'src/utils/getDriverNationalId'
import * as z from 'zod'
import { FormDropdown } from '../../../components/common/Dropdown'
import { FormTextField } from '../../../components/common/TextField/TextField'

// Inline UserIcon to avoid circular import
const UserIcon = () => (
    <svg
        className="w-6 h-6 text-gray-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
    </svg>
)

interface NationalityOption {
    keywordname: string
    keywordvalue: string
    keyworddescription?: string
}

interface EditPolicyHolderDetailsProps {
    initialData?: Partial<IndividualAddress>
    nationalityOptions?: NationalityOption[]
    onSave?: () => void
    onCancel?: () => void
}

export interface EditPolicyHolderDetailsHandle {
    submitForm: () => void;
}

const EditPolicyHolderDetails = forwardRef<EditPolicyHolderDetailsHandle, EditPolicyHolderDetailsProps>(({ initialData, nationalityOptions, onSave }, ref) => {
    const { t } = useTranslation()

    const schema = z.object({
        maritialStatus: z.string().min(1, t('Required')),
        occupation: z.string().min(1, t('Required')),
        education: z.string().min(1, t('Required')),
        nationality: z.string().min(1, t('Required')),
        gender: z.string().min(1, t('Required')),
        buildingNumber: z.string().min(1, t('Required')),
        streetName: z.string().min(1, t('Required')),
        additionalNo: z.string().min(1, t('Required')),
        district: z.string().min(1, t('Required')),
        postalCode: z.string().min(1, t('Required')),
        city: z.string().min(1, t('Required')),
        address: z.string().optional(),
        kidsBelow16: z.string().optional(),
    })

    type FormValues = z.infer<typeof schema>
    const { control, handleSubmit } = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: initialData as FormValues
    })
    const { journeyData } = JourneyStore()
    const { SystemStorage } = GlobalStore()

    const onSubmit = (data: z.infer<typeof schema>) => {
        console.log('Form Submitted:', data)
        onSave?.()
    }

    useImperativeHandle(ref, () => ({
        submitForm: () => {
            handleSubmit(onSubmit)()
        }
    }))

    return (
        <div className="space-y-6 rounded-lg border border-gray-200 px-4 m-4">
            <div className=" py-6">
                <div className="flex items-start justify-between py-2">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                            <UserIcon />
                        </div>
                        <div>
                            <p className="text-base font-semibold text-gray-800">
                                {getDriverFullName(
                                    journeyData?.personBasicInfo as PersonInfo | undefined,
                                    SystemStorage.APP_LANG as Language
                                )}
                            </p>
                            <p className="text-sm text-gray-500">
                                {getDriverNationalId(
                                    journeyData?.NationalID as string,
                                    'Insured / Driver (Policyholder)'
                                )}
                            </p>
                        </div>
                    </div>
                </div>
                <div>
                    <p className="text-base font-semibold text-gray-800">
                        {getDriverFullName(
                            journeyData?.personBasicInfo as PersonInfo | undefined,
                            SystemStorage.APP_LANG as Language
                        )}
                    </p>
                    <p className="text-sm text-gray-500">
                        {getDriverNationalId(
                            journeyData?.NationalID as string,
                            'Insured / Driver (Policyholder)'
                        )}
                    </p>
                </div>
            </div>

            {/* Personal Details - Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                <DateField
                    className="w-full"
                    label={t('Date of Birth')}
                    required
                    pickerType="date"
                />
                <FormDropdown
                    name="gender"
                    label={t('Gender')}
                    placeholder="Select Gender"
                    control={control}
                    options={[
                        { code: 'male', display: 'Male' },
                        { code: 'female', display: 'Female' },
                    ]}
                    required
                />
                <FormDropdown
                    name="maritialStatus"
                    label={t('Marital Status')}
                    placeholder={t('Marital Status')}
                    control={control}
                    options={[
                        { code: 'single', display: 'Single' },
                        { code: 'married', display: 'Married' },
                        { code: 'widowed', display: 'Widowed' },
                        { code: 'divorced', display: 'Divorced' },
                        { code: 'separated', display: 'Separated' },
                    ]}
                    required
                />
            </div>

            {/* Personal Details - Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                <FormDropdown
                    name="nationality"
                    label={t('Nationality')}
                    placeholder={t('Nationality')}
                    control={control}
                    options={
                        nationalityOptions?.length && nationalityOptions?.length > 0
                            ? nationalityOptions.map((opt) => ({
                                code: opt.keywordvalue,
                                display: opt.keyworddescription || opt.keywordvalue,
                            }))
                            : [
                                { code: 'saudi', display: 'Saudi Arabia' },
                                { code: 'india', display: 'India' },
                                { code: 'china', display: 'China' },
                                { code: 'iran', display: 'Iran' },
                            ]
                    }
                    required
                />
                <FormDropdown
                    name="occupation"
                    label={t('Occupation')}
                    placeholder={t('Occupation')}
                    control={control}
                    options={[
                        { code: 'gov', display: 'Government' },
                        { code: 'other', display: 'Other' },
                        { code: 'Retired', display: 'Retired' },
                    ]}
                    required
                />
                <FormDropdown
                    name="education"
                    label={t('Education')}
                    placeholder={t('Education')}
                    control={control}
                    options={[
                        { code: 'primary', display: 'Bachelors' },
                        { code: 'Mid school', display: 'Masters' },
                        { code: 'High school', display: 'PhD' },
                        { code: 'Diploma', display: 'Diploma' },
                        { code: 'Bachelor', display: 'Bachelor' },
                        { code: 'Masters', display: 'Masters' },
                        { code: 'Doctoral', display: 'Doctoral' },
                        { code: 'Uneducated', display: 'Uneducated' },
                    ]}
                    required
                />
            </div>

            {/* Kids Below 16 - Standalone */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <FormDropdown
                    name="kidsBelow16"
                    label={t('Kids Below 15 yrs')}
                    placeholder={t('Kids Below 15 yrs')}
                    control={control}
                    options={[
                        { code: '0', display: '0' },
                        { code: '1', display: '1' },
                        { code: '2', display: '2' },
                        { code: '3', display: '3' },
                        { code: '4', display: '4' },
                        { code: '5', display: '5' },
                        { code: '6', display: '6' },
                    ]}
                />
            </div>

            {/* National Address Section Header */}
            <p className="text-sm font-medium text-gray-700 mb-3">{t('National Address')}</p>

            {/* Address Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                <FormTextField
                    name="buildingNumber"
                    label={t('Building No.')}
                    placeholder={t('Building No.')}
                    control={control}
                    required
                    type="text"
                />
                <FormTextField
                    name="streetName"
                    label={t('Street Name')}
                    placeholder={t('Street Name')}
                    control={control}
                    required
                    type="text"
                />
                <FormTextField
                    name="additionalNo"
                    label={t('Additional No.')}
                    placeholder={t('Additional No.')}
                    control={control}
                    required
                    type="text"
                />
            </div>

            {/* Address Row 2 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                <FormTextField
                    name="district"
                    label={t('District')}
                    placeholder={t('District')}
                    control={control}
                    required
                    type="text"
                />
                <FormTextField
                    name="postalCode"
                    label={t('Postal Code')}
                    placeholder={t('Postal Code')}
                    control={control}
                    required
                    type="text"
                />
                <FormTextField
                    name="city"
                    label={t('City')}
                    placeholder={t('City')}
                    control={control}
                    required
                    type="text"
                />
            </div>

            {/* Full Address */}
            <FormTextField
                name="address"
                label={t('Address')}
                placeholder={t('Address')}
                multiline
                rows={2}
                control={control}
            />
        </div>
    )
})

export default EditPolicyHolderDetails
