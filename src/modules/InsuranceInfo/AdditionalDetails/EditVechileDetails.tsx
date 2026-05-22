import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { FormDropdown } from '../../../components/common/Dropdown'
import { FormTextField } from '../../../components/common/TextField/TextField'

const EditVechileDetails = () => {
    const { t } = useTranslation()
    const { control } = useForm()

    return (
        <div className="space-y-6 rounded-lg border border-gray-200 px-4 m-4">
            <div className="px-6 py-6">
                {/* Vehicle Info Header */}
                <div className="flex items-center gap-3 pb-6 ">
                    <div className="w-13 h-12 flex items-center justify-center border border-gray-200 p-1 rounded-sm">
                        <img
                            src="../assets/images/vechiledetails.png"
                            alt="vehicledetails"
                        />
                    </div>
                    <div>
                        <p className="text-base font-semibold text-gray-800">
                            Lexus LX 2022
                        </p>
                        <p className="text-sm text-gray-500">SUV | 7653 TNJ</p>
                    </div>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-4">
                    <FormTextField
                        name="make"
                        label={t('make')}
                        placeholder=""
                        control={control}
                        required
                    />
                    <FormTextField
                        name="model"
                        label={t('model')}
                        placeholder=""
                        control={control}
                        required
                    />

                    <FormDropdown
                        name="transmission"
                        label={t('transmission')}
                        placeholder="Automatic"
                        control={control}
                        options={[
                            { code: 'manual', display: 'Manual' },
                            { code: 'automatic', display: 'Automatic' },
                        ]}
                        required
                    />

                    <FormTextField
                        name="useOfVehicle"
                        label={t('useOfVehicle')}
                        placeholder=""
                        control={control}
                        required
                    />

                    <FormTextField
                        name="seatingCapacity"
                        label={t('seatingCapacity')}
                        placeholder=""
                        control={control}
                        required
                    />

                    <FormTextField
                        name="engineSize"
                        label={t('engineSize')}
                        placeholder="Enter engine size"
                        control={control}
                        required
                    />

                    <FormTextField
                        name="ncdLevel"
                        label={t('ncdLevel')}
                        placeholder=""
                        control={control}
                        required
                    />
                </div>
            </div>
        </div>
    )
}

export default EditVechileDetails
