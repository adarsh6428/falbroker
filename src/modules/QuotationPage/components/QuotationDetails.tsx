import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import Button from 'src/components/common/Button'
import { useLanguage } from 'src/context/Language/useLanguage'
import Accordion from '../../../components/common/Accordion/Accordion'
import { formatCurrency } from '../../../utils/formatCurrency'
import { useQuotationContext } from '../context/QuotationContext'
import { CoverageItem } from './shared/CoverageItem'

export const QuotationDetails = () => {
    const { t } = useTranslation()
    const { language } = useLanguage()
    const { quoteData, selectedCoverIds } = useQuotationContext()
    const [isMoreOpen, setIsMoreOpen] = useState(false)

    if (!quoteData) {
        return null
    }

    // Get vehicle info from API response input params
    const inputParams =
        quoteData.apiResponse?.suggestionoutput?.inputstring?.inputparams || {}

    const vehicleMake = (inputParams.MAKE as string) || 'N/A'
    const vehicleModel = (inputParams.MODEL as string) || 'N/A'
    const modelYear = (inputParams.MODELYEAR as string) || ''
    const plateNo = (inputParams.PLATENO as string) || 'N/A'

    // Filter covers to show: all included covers + selected paid covers
    const visibleCovers = quoteData.covers.filter(
        (cover) => cover.included || selectedCoverIds.includes(cover.id)
    )

    // Helper function to get translated cover name
    const getTranslatedCoverName = (cover: any) => {
        const metadata = cover.metadata as {
            bilingualName?: { en: string; ar: string }
        } | null

        if (metadata?.bilingualName) {
            return language === 'ar-SA'
                ? metadata.bilingualName.ar
                : metadata.bilingualName.en
        }

        return cover.name
    }

    return (
        <Accordion
            title="Quotation Details"
            defaultOpen={true}
            className="bg-white rounded-lg shadow-sm border border-gray-200"
            headerClassName="px-6 py-4 rounded-lg border-gray-200 hover:bg-white"
            contentClassName="p-6 pt-6"
            titleClassName="text-lg font-semibold text-gray-900"
        >
            <div className="flex items-start justify-between mb-6">
                <div className="flex items-start gap-4">
                    {/* Car Logo Placeholder */}
                    <div className="w-12 h-12 bg-gray-100 rounded shrink-0 flex items-center justify-center">
                        <img
                            src="/assets/icons/logomark.svg"
                            alt="Vehicle"
                            className="w-8 h-8 object-contain"
                        />
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-gray-700">
                            {vehicleMake} {vehicleModel} {modelYear}
                        </h3>
                        <p className="text-base text-gray-500">{plateNo}</p>
                    </div>
                </div>
            </div>

            <div>
                <h4 className="text-sm font-medium text-gray-700 mb-3">
                    {t('Includes the following covers:')}
                </h4>
                <div className="flex flex-wrap gap-2">
                    {visibleCovers.map((cover) => (
                        <CoverageItem
                            key={cover.id}
                            label={getTranslatedCoverName(cover)}
                            tag={cover.included ? 'FREE' : undefined}
                            amount={
                                !cover.included && cover.price !== 'FREE'
                                    ? formatCurrency(cover.price as number)
                                    : undefined
                            }
                        />
                    ))}
                    {!isMoreOpen && (
                        <Button
                            variant="text"
                            onClick={() => setIsMoreOpen((prev) => !prev)}
                        >
                            Show More
                        </Button>
                    )}
                </div>
            </div>
            {isMoreOpen && (
                <div className="grid grid-cols-4 gap-4 mt-4">
                    <AdditionalCoverData
                        title={t('Sequence No.')}
                        value="test"
                    />
                    <AdditionalCoverData
                        title={t('Policy Start Date')}
                        value="test"
                    />
                    <AdditionalCoverData
                        title={t('Policy End Date')}
                        value="test"
                    />
                    <AdditionalCoverData
                        title={t('Vehicle Value')}
                        value="test"
                    />
                    <AdditionalCoverData
                        title={t('Manufacturing Date')}
                        value="test"
                    />
                    <AdditionalCoverData
                        title={t('Policy Holder Name')}
                        value="test"
                    />
                    <AdditionalCoverData
                        title={t('Policy Holder ID')}
                        value="test"
                    />
                    <AdditionalCoverData title={t('Address')} value="test" />
                </div>
            )}
        </Accordion>
    )
}

const AdditionalCoverData = ({
    title,
    value,
}: {
    title: string
    value: string
}) => {
    return (
        <div className="flex flex-col gap-1">
            <p className="text-sm">{title}</p>
            <p className="text-sm font-semibold">{value}</p>
        </div>
    )
}
