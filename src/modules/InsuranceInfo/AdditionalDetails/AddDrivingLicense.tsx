import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import ImageCompoent from 'src/components/common/SVGComponent/ImageCompoent'
import Button from '../../../components/common/Button'
import { Dropdown } from '../../../components/common/Dropdown'
import { TextField } from '../../../components/common/TextField'

interface LicenseRecord {
    country: string
    experience: string
}

interface OtherDrivingLicenseProps {
    countries?: { code: string; display: string }[]
    onChange?: (licenses: LicenseRecord[]) => void
}

const AddDrivingLicense: React.FC<OtherDrivingLicenseProps> = ({
    countries = [
        { code: 'UAE', display: 'United Arab Emirates' },
        { code: 'BHR', display: 'Bahrain' },
        { code: 'KWT', display: 'Kuwait' },
        { code: 'OMN', display: 'Oman' },
        { code: 'QAT', display: 'Qatar' },
    ],
    onChange,
}) => {
    const { t } = useTranslation()
    const [licenses, setLicenses] = useState<LicenseRecord[]>([])
    const [currentCountry, setCurrentCountry] = useState('')
    const [currentExp, setCurrentExp] = useState('')
    const [error, setError] = useState('')

    const handleAdd = () => {
        setError('')
        if (!currentCountry || !currentExp) {
            setError('Please select a country and enter experience')
            return
        }

        const isDuplicate = licenses.some(
            (item) => item.country === currentCountry
        )
        if (isDuplicate) {
            setError('License for this country already added')
            return
        }

        const newList = [
            ...licenses,
            { country: currentCountry, experience: currentExp },
        ]
        setLicenses(newList)
        setCurrentCountry('')
        setCurrentExp('')
        onChange?.(newList)
    }

    const handleDelete = (index: number) => {
        const newList = licenses.filter((_, i) => i !== index)
        setLicenses(newList)
        onChange?.(newList)
    }

    return (
        <div className="space-y-4">
            {/* Input Section */}
            <div className="flex flex-col md:flex-row items-start md:items-end gap-3">
                <div className="w-full md:flex-1">
                    <Dropdown
                        label={t('Select Country')}
                        placeholder="Select"
                        options={countries}
                        value={currentCountry}
                        onChange={(val: string) => {
                            setCurrentCountry(val)
                            setError('')
                        }}
                    />
                </div>

                <div className="w-full md:flex-1">
                    <TextField
                        label={t('Driving Experience (in yrs)')}
                        placeholder="Enter years"
                        value={currentExp}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            setCurrentExp(e.target.value)
                            setError('')
                        }}
                    />
                </div>

                <div className="w-full md:w-auto">
                    <Button
                        className="w-full md:w-auto px-6 text-sm font-semibold bg-white text-primary-700 border border-primary-300 rounded hover:bg-primary-50 hover:text-primary-800 transition-colors"
                        variant="outlined"
                        size="large"
                        onClick={handleAdd}
                    >
                        {t('Add Driver')}
                    </Button>
                </div>
            </div>

            {/* Error */}
            {error && <p className="text-xs text-red-500 ml-1">{error}</p>}

            {/* Licenses Grid */}
            {licenses.length > 0 && (
                <div className="mt-4 grid gap-3 grid-cols-1 lg:grid-cols-2">
                    {licenses.map((item, index) => {
                        const countryLabel =
                            countries.find((c) => c.code === item.country)
                                ?.display || item.country

                        return (
                            <div
                                key={index}
                                className="flex items-center justify-between gap-4 p-6 border border-primary-500 rounded-lg transition-all duration-200 shadow-sm hover:shadow"
                            >
                                {/* Info */}
                                <div className="flex items-center gap-8">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400">
                                            {t('Country')}
                                        </span>
                                        <span className="text-sm font-semibold text-gray-800">
                                            {countryLabel}
                                        </span>
                                    </div>

                                    <div className="flex flex-col">
                                        <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400">
                                            {t('Experience')}
                                        </span>
                                        <span className="text-sm font-semibold text-gray-800">
                                            {item.experience} Years
                                        </span>
                                    </div>
                                </div>

                                {/* Delete */}
                                <button
                                    onClick={() => handleDelete(index)}
                                    className="px-3 py-3 text-xs font-semibol rounded-md transition bg-gray-100 cursor-pointer"
                                >
                                    <ImageCompoent src="/assets/icons/deleteIcon.svg" />
                                </button>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}

export default AddDrivingLicense
