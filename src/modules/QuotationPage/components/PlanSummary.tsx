import { useTranslation } from 'react-i18next'
import { formatCurrency } from '../../../utils/formatCurrency'
import { useQuotationContext } from '../context/QuotationContext'
import { PaymentMethod } from './PaymentMethod'
import { PriceRow } from './shared/PriceRow'

export const PlanSummary = () => {
    const { quoteData, adjustedPricing } = useQuotationContext()
    const { t } = useTranslation()

    if (!quoteData || !adjustedPricing) {
        return null
    }

    // Get NCD percent from API response
    const ncdPercent =
        quoteData.apiResponse?.suggestionoutput?.calcoutput?.PR
            ?.NCDPERCENT?.[0] || 0

    // Get broker commission percent from API response
    const brokerCommissionPercent =
        quoteData.apiResponse?.suggestionoutput?.calcoutput?.PR
            ?.COMMISSIONPERCENT?.[0] || 10

    return (
        <section className="bg-white border border-gray-200 rounded-lg shadow-sm mb-6 md:mb-0">
            {/* Header */}
            <div className="px-4 md:px-6 py-4">
                <h2 className="text-lg font-semibold text-gray-900">
                    Plan Summary
                </h2>
            </div>

            {/* Content */}
            <div className="px-4 md:px-6 pb-6 space-y-4">
                <div className="bg-indigo-50 rounded-lg p-4 flex items-center gap-3">
                    <div className="bg-white p-3 border border-gray-200 rounded-md shadow">
                        <img
                            src="/assets/icons/info-secondary-circle.svg"
                            alt="Info"
                        />
                    </div>
                    <div className="flex-1">
                        <p className="text-sm text-gray-700">
                            Quotation will be saved and you can complete your
                            purchase anytime from your profile.
                        </p>
                    </div>
                </div>

                <div className="border border-secondary rounded-lg overflow-hidden">
                    <div className="flex items-center justify-between p-4">
                        <div className="flex flex-col">
                            <h3 className="text-base font-semibold text-gray-900">
                                {quoteData.companyName}
                            </h3>
                            <p className="text-sm text-gray-600">
                                {quoteData.insuranceName}
                            </p>
                        </div>
                        <div className="w-12 h-12 p-2 rounded flex items-center justify-center border border-gray-200">
                            <img
                                src="/assets/icons/logomark.svg"
                                alt={quoteData.companyName}
                                className="w-9 h-9 object-contain"
                            />
                        </div>
                    </div>

                    {/* Price Breakdown */}
                    <div className="space-y-3 pb-4 px-4 border-b border-secondary">
                        <PriceRow
                            label={t('Basic Premium')}
                            amount={adjustedPricing.updatedBasePremium.toString()}
                        />
                        <PriceRow
                            label={`${t('No Claim Discount')} ${ncdPercent > 0 ? `(${ncdPercent}%)` : ''}`}
                            amount={quoteData.pricing.noClaimDiscount.toString()}
                            isDiscount
                        />
                        <PriceRow
                            label={t('Total Premium (before VAT)')}
                            amount={adjustedPricing.grossPremiumAfterDisc.toString()}
                        />
                        <PriceRow
                            label={t('VAT (15%)')}
                            amount={adjustedPricing.vat.toString()}
                        />
                        <div className="pt-3 border-t border-gray-200">
                            <PriceRow
                                label={t('Total Policy Premium*')}
                                amount={adjustedPricing.totalPremium.toString()}
                                isHighlighted
                            />
                        </div>
                        <p className="text-xs text-gray-500">
                            *This includes {brokerCommissionPercent}% broker
                            commission*
                        </p>
                    </div>
                    <div className="bg-secondary-100 p-4 flex items-center justify-between">
                        <span className="text-base font-semibold text-gray-900">
                            {t('Total Amount')}
                        </span>
                        <span className="text-lg font-bold text-secondary whitespace-nowrap">
                            {formatCurrency(adjustedPricing.totalPremium)}
                        </span>
                    </div>

                    {/* Show quotation ID if available from SUQD response */}
                    {/* {suqdResponse?.quotationid && (
                        <div className="px-4 py-2 bg-gray-50 border-t border-gray-200">
                            <p className="text-xs text-gray-600">
                                Quotation ID:{' '}
                                <span className="font-semibold text-gray-900">
                                    {suqdResponse.quotationid}
                                </span>
                            </p>
                        </div>
                    )} */}
                </div>
                <PaymentMethod />
            </div>
        </section>
    )
}
