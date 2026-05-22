import React from 'react'
import { useTranslation } from 'react-i18next'
import { formatCurrency } from '../../../utils'
import type { PolicyDiscounts } from '../types'

interface PremiumBreakdownProps {
    basicPremium: number
    discounts: PolicyDiscounts
    totalPremiumBeforeVAT: number
    vat: number
    vatPercentage: number
    totalPolicyPremium: number
}

export const PremiumBreakdown: React.FC<PremiumBreakdownProps> = ({
    basicPremium,
    discounts,
    totalPremiumBeforeVAT,
    vat,
    vatPercentage,
    totalPolicyPremium,
}) => {
    const { t } = useTranslation()
    return (
        <div className="bg-white rounded-lg border border-gray-200 ">
            <div className="p-5 space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                    <span className="text-gray-700">{t('Basic Premium')}</span>
                    <span className="font-semibold text-gray-900 whitespace-nowrap">
                        {formatCurrency(basicPremium)}
                    </span>
                </div>

                {/* Discounts Section */}
                <div className="space-y-3">
                    <div className="text-gray-700 font-medium">
                        {t('Discounts')}
                    </div>
                    <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                        <span className=" text-success-700">
                            {t('No Claim Discount')}
                        </span>
                        <span className="font-semibold text-lg text-success-70 whitespace-nowrap">
                            {formatCurrency(discounts.noClaimDiscount)}
                        </span>
                    </div>
                </div>

                {/* Total before VAT */}
                <div className="flex items-center justify-between ">
                    <span className="text-gray-600">
                        {t('Total Premium (before VAT)')}
                    </span>
                    <span className="font-semibold text-lg text-gray-700 whitespace-nowrap">
                        {formatCurrency(totalPremiumBeforeVAT)}
                    </span>
                </div>

                {/* VAT */}
                <div className="flex items-center justify-between">
                    <span className="text-gray-600">
                        {t('VAT')} ({vatPercentage.toFixed(2)}%)
                    </span>
                    <span className="font-semibold text-lg text-gray-700 whitespace-nowrap">
                        {formatCurrency(vat)}
                    </span>
                </div>
            </div>

            {/* Total Policy Premium */}
            <div className="flex items-center justify-between bg-brand-25 p-4">
                <div>
                    <div className="text-primary font-semibold text-base">
                        {t('Total Policy Premium')}
                    </div>
                    <div className="text-xs text-gray-500">
                        {t('This includes 15% broker commission')}
                    </div>
                </div>
                <span className="text-primary font-bold text-xl whitespace-nowrap">
                    {formatCurrency(totalPolicyPremium)}
                </span>
            </div>
        </div>
    )
}
