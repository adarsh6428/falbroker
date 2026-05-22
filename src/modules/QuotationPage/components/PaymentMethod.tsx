import { Controller, useFormContext } from 'react-hook-form'
import { useTranslation } from 'src/context/Language'
import { PaymentOption } from './shared/PaymentOption'

// type PaymentMethodType = 'tabby' | 'mada' | 'sadad' | 'visa' | 'amex'

export const PaymentMethod = () => {
    const { control } = useFormContext()
    const { t } = useTranslation()

    return (
        <section className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
                {t('Select Payment Method')}
            </h2>

            <Controller
                name="paymentMethod"
                control={control}
                render={({
                    field: { value, onChange },
                    fieldState: { error },
                }) => (
                    <>
                        <div className="space-y-2">
                            <PaymentOption
                                id="tabby"
                                name={t('Tabby - Pay in installments')}
                                logo="/assets/icons/payment/img_Tabby.svg"
                                isSelected={value === 'tabby'}
                                onChange={() => onChange('tabby')}
                            />
                            <PaymentOption
                                id="mada"
                                name={t('MADA')}
                                logo="/assets/icons/payment/img_Mada.svg"
                                isSelected={value === 'mada'}
                                onChange={() => onChange('mada')}
                            />
                            <PaymentOption
                                id="sadad"
                                name={t('Sadad')}
                                logo="/assets/icons/payment/img_Sadad.svg"
                                isSelected={value === 'sadad'}
                                onChange={() => onChange('sadad')}
                            />
                            <PaymentOption
                                id="visa"
                                name={t('Visa - MasterCard')}
                                logo="/assets/icons/payment/img_VisaMasterCard.svg"
                                isSelected={value === 'visa'}
                                onChange={() => onChange('visa')}
                            />
                            <PaymentOption
                                id="amex"
                                name={t('American Express')}
                                logo="/assets/icons/payment/img_AmericanExpress.svg"
                                isSelected={value === 'amex'}
                                onChange={() => onChange('amex')}
                            />
                        </div>
                        {error && (
                            <p
                                className="text-sm text-red-500 mt-2"
                                role="alert"
                            >
                                {error.message}
                            </p>
                        )}
                    </>
                )}
            />
        </section>
    )
}
