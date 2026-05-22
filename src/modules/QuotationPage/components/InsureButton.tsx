import { useFormContext } from 'react-hook-form'
import { useTranslation } from 'src/context/Language'
import Button from '../../../components/common/Button/Button'
import { FormCheckbox } from '../../../components/common/Checkbox/Checkbox'
import type { QuotationFormData } from '../schemas/quotationSchema'

export const InsureButton = () => {
    const { t } = useTranslation()
    const {
        control,
        formState: { isSubmitting },
    } = useFormContext<QuotationFormData>()

    return (
        <div className="md:fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-center gap-3 md:gap-4 max-w-7xl mx-auto px-4 py-3 md:py-4">
                <FormCheckbox
                    name="termsAgreed"
                    control={control}
                    label={t(
                        'By clicking, I have read and agree to the Terms and conditions of the insurance policy, without any liability on Aminy, and I declare that the information entered above is true and related to me.'
                    )}
                />

                <Button
                    type="submit"
                    disabled={isSubmitting}
                    fullWidth
                    size="large"
                    color="primary"
                    className="max-w-80 md:max-w-80"
                    isLoading={isSubmitting}
                >
                    {t('Buy Now')}
                </Button>
            </div>
        </div>
    )
}
