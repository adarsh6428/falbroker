import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormDropdown } from '../../../components/common/Dropdown'
import Switch from '../../../components/common/Switch'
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

interface EditDriverDetailsProps {
    driverData?: {
        name: string
        subtitle: string
        drivingExperience?: string
        medicalConditions?: string
        trafficViolations?: string
        atFaultAccidentCount?: string
        atFaultClaimCount?: string
        occupation?: string
        maritalStatus?: string
        kidsBelow16?: string
        hasValidLicense?: boolean
    }
    isAdditionalDriver?: boolean
}

const EditDriverDetails: React.FC<EditDriverDetailsProps> = ({
    driverData = {
        name: 'Mr. Charbel Chabarekh',
        subtitle: '2345678901 | Insured / Driver (Policyholder)',
        drivingExperience: '15',
        medicalConditions: 'lenses_eyesight',
        trafficViolations: 'no_violations',
        atFaultAccidentCount: '02',
        atFaultClaimCount: '03',
        occupation: '',
        maritalStatus: '',
        kidsBelow16: '',
        hasValidLicense: true,
    },
    isAdditionalDriver = false,
}) => {
    const { t } = useTranslation()
    const [hasValidLicense, setHasValidLicense] = useState(
        driverData.hasValidLicense ?? true
    )

    const { control } = useForm({
        defaultValues: {
            drivingExperience: driverData.drivingExperience || '',
            medicalConditions: driverData.medicalConditions || '',
            trafficViolations: driverData.trafficViolations || '',
            atFaultAccidentCount: driverData.atFaultAccidentCount || '',
            atFaultClaimCount: driverData.atFaultClaimCount || '',
            occupation: driverData.occupation || '',
            maritalStatus: driverData.maritalStatus || '',
            kidsBelow16: driverData.kidsBelow16 || '',
        },
    })

    // const countries = [
    //     { code: 'UAE', display: 'United Arab Emirates' },
    //     { code: 'BHR', display: 'Bahrain' },
    //     { code: 'KWT', display: 'Kuwait' },
    //     { code: 'OMN', display: 'Oman' },
    //     { code: 'QAT', display: 'Qatar' },
    //     { code: 'Qatar', display: 'Qatar' },
    // ]

    const medicalConditionsOptions = [
        { code: 'none', display: 'Prosthetic Limb(s)' },
        { code: 'lenses_eyesight', display: 'Lenses for eyesight' },
        { code: 'hearing_aid', display: 'Daytime Only' },
        { code: 'other', display: 'Earpiece' },
        { code: 'other', display: 'Vechile for Specific Condition(s)' },
    ]

    const trafficViolationsOptions = [
        { code: 'no_violations', display: 'Driving Oppoite Direction' },
        { code: '1', display: 'No Violation(s)' },
        { code: '2', display: 'Speed Ticket' },
        { code: '3', display: 'Override Traffic Light' },
        { code: '4+', display: 'Drifting' },
        { code: '4+', display: 'Parking Violation' },
    ]

    const occupationOptions = [
        { code: 'salaried', display: 'Salaried' },
        { code: 'self_employed', display: 'Self Employed' },
        { code: 'student', display: 'Student' },
        { code: 'retired', display: 'Retired' },
        { code: 'unemployed', display: 'Unemployed' },
    ]

    const maritalStatusOptions = [
        { code: 'single', display: 'Single' },
        { code: 'married', display: 'Married' },
        { code: 'divorced', display: 'Divorced' },
        { code: 'widowed', display: 'Widowed' },
    ]

    const kidsBelow16Options = [
        { code: '01', display: '01' },
        { code: '02', display: '02' },
        { code: '03', display: '03' },
        { code: '04', display: '04' },
        { code: '05', display: '05' },
        { code: 'above_05', display: 'Above 05' },
    ]

    const atFaultClaimCountOptions = [
        { code: '01', display: '01' },
        { code: '02', display: '02' },
        { code: '03', display: '03' },
        { code: '04', display: '04' },
        { code: '05', display: '05' },
        { code: 'above_05', display: 'Above 05' },
    ]

    return (
        <div className="space-y-6 rounded-lg border border-gray-200 px-4 m-4">
            <div className="px-6 py-6">
                {/* Driver Info */}
                <div className="flex items-center gap-3 pb-6">
                    <div className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center">
                        <UserIcon />
                    </div>
                    <div>
                        <p className="text-base font-semibold text-gray-800">
                            {driverData.name}
                        </p>
                        <p className="text-sm text-gray-500">
                            {driverData.subtitle}
                        </p>
                    </div>
                </div>

                {/* Form Fields */}
                <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        <FormTextField
                            name="drivingExperience"
                            label={t('drivingExperience')}
                            placeholder=""
                            control={control}
                            required
                        />
                        <FormDropdown
                            name="medicalConditions"
                            label={t('medicalConditions')}
                            placeholder="Select"
                            control={control}
                            options={medicalConditionsOptions}
                            required
                        />
                        <FormDropdown
                            name="trafficViolations"
                            label={t('trafficViolations')}
                            placeholder="Select"
                            control={control}
                            options={trafficViolationsOptions}
                            required
                        />
                        <FormDropdown
                            name="atFaultAccidentCount"
                            label={t('atFaultAccidentCount')}
                            placeholder="Select"
                            control={control}
                            options={[
                                { code: '0', display: '0' },
                                { code: '1', display: '1' },
                                { code: '2', display: '2' },
                                { code: '3', display: '3' },
                                { code: '4', display: '4' },
                                { code: '5+', display: '5+' },
                            ]}
                            required
                        />
                        <FormDropdown
                            name="atFaultClaimCount"
                            label={t('atFaultClaimCount')}
                            placeholder="Select"
                            control={control}
                            options={atFaultClaimCountOptions}
                            required
                        />

                        {/* Additional Driver Specific Fields */}
                        {isAdditionalDriver && (
                            <>
                                <FormDropdown
                                    name="occupation"
                                    label={t('occupation')}
                                    placeholder="Select"
                                    control={control}
                                    options={occupationOptions}
                                    required
                                />
                                <FormDropdown
                                    name="maritalStatus"
                                    label={t('maritalStatus')}
                                    placeholder="Select"
                                    control={control}
                                    options={maritalStatusOptions}
                                    required
                                />
                                <FormDropdown
                                    name="kidsBelow16"
                                    label={t('kidsBelow16')}
                                    placeholder="Select"
                                    control={control}
                                    options={kidsBelow16Options}
                                    required
                                />
                            </>
                        )}
                    </div>

                    {/* Valid Driving License Question for Additional Driver */}
                    {isAdditionalDriver && (
                        <div className="border border-gray-200 rounded-lg p-4 mt-4">
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-sm font-medium text-gray-800 flex-1">
                                    {t(
                                        'Does policyholder have valid driving license ?'
                                    )}
                                </span>
                                <div className="shrink-0">
                                    <Switch
                                        checked={hasValidLicense}
                                        onChange={setHasValidLicense}
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default EditDriverDetails
