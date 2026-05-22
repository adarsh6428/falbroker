import { useTranslation } from 'react-i18next'
import type { Language } from 'src/context/Language'
import type { VehicleApiResponse } from 'src/types/JourneyStore.types'
import type { PolicyDetails } from '../../../modules/QuotesListing/types'
import type { VehicleRateAPIData } from '../types'

export interface VehicleDetailsProps {
    vehicleData: VehicleApiResponse
    policy: PolicyDetails
    onClose?: () => void
    language: Language
    currentVehicleData: VehicleRateAPIData | undefined
}

const VehicleDetails = ({
    vehicleData,
    policy,
    onClose,
    language,
    currentVehicleData,
}: VehicleDetailsProps) => {
    const { t } = useTranslation()
    return (
        <div className="space-y-6">
            {/* Vehicle Info Section */}
            <div className="flex items-center gap-3 pb-4 ">
                {vehicleData.makeCode ? (
                    <img
                        src={`/assets/make-small/${vehicleData.makeCode}.svg`}
                        alt={`${vehicleData.makeCode} ${t('logo')}`}
                        className="h-14 w-auto object-contain"
                    />
                ) : null}
                <div>
                    <h3 className="text-base font-semibold text-gray-900">
                        {vehicleData.make} {vehicleData.model}
                    </h3>
                    <p className="text-sm text-gray-500">
                        {(language === 'en'
                            ? currentVehicleData?.col_bodytype
                            : currentVehicleData?.col_bodytypearabic) ??
                            ''}{' '}
                        | {vehicleData.plateNumber}
                    </p>
                </div>
            </div>

            {/* Details Grid */}
            <div className="space-y-4">
                {/* Row 1 */}
                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-gray-200">
                    <div>
                        <p className="text-xs text-gray-500 mb-1">
                            {t('Vehicle Value')}
                        </p>
                        <p className="text-sm font-medium text-gray-900">
                            {policy.vehicleValue}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 mb-1">
                            {t('Manufacturing Date')}
                        </p>
                        {/* <p className="text-sm font-medium text-gray-900">
                            {vehicleData.year}
                        </p> */}
                    </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-gray-200">
                    <div>
                        <p className="text-xs text-gray-500 mb-1">
                            {t('Policy Holder ID')}
                        </p>
                        <p className="text-sm font-medium text-gray-900">
                            712AJJSW
                        </p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 mb-1">
                            {t('Policy Holder Name')}
                        </p>
                        <p className="text-sm font-medium text-gray-900">
                            {policy.policyHolder}
                        </p>
                    </div>
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-gray-200">
                    <div>
                        <p className="text-xs text-gray-500 mb-1">
                            {t('Policy Start Date')}
                        </p>
                        <p className="text-sm font-medium text-gray-900">
                            {policy.policyStartDate}
                        </p>
                    </div>
                    <div>
                        <p className="text-xs text-gray-500 mb-1">
                            {t('Policy End Date')}
                        </p>
                        <p className="text-sm font-medium text-gray-900">
                            {policy.policyEndDate}
                        </p>
                    </div>
                </div>
            </div>

            {/* Close Button */}
            <div className="pt-4">
                <button
                    onClick={onClose}
                    className="w-full py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                    Close
                </button>
            </div>
        </div>
    )
}

export default VehicleDetails
