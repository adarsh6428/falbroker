import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'src/context/Language'
import { FormMobileNumberInput } from '../../../components/common/MobileNumberInput/MobileNumberInput'
import { FormTextField } from '../../../components/common/TextField/TextField'

export const OwnerDetails = () => {
    const { control } = useFormContext()
    const { t } = useTranslation()

    const countryOptions = [
        { code: '+966', display: '+966' },
        { code: '+971', display: '+971' },
        { code: '+1', display: '+1' },
    ]

    return (
        <section className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
                {t("Owner's Details")}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <FormTextField
                    name="email"
                    label={t('Email Address')}
                    type="email"
                    required
                    placeholder={t('Enter your email address')}
                />
                <FormMobileNumberInput
                    control={control}
                    name="phone"
                    label={t('Mobile Number')}
                    countryCodeName="countryCode"
                    countryOptions={countryOptions}
                    placeholder={t('000 000 0000')}
                    required
                />
            </div>

            <p className="text-xs p-3 rounded bg-indigo-50 text-gray-600">
                {t(
                    'We’ll send your policy details, assist you after your purchase, and help you easily access your saved quotes anytime.'
                )}
            </p>
        </section>
    )
}
