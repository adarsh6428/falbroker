import { useState } from 'react'
import { useTranslation, type Language } from 'src/context/Language'
import type {
    VehicleApiResponse,
    VehicleModelCodes,
} from 'src/types/JourneyStore.types'
import BottomSheet from '../../../components/common/BottomSheet'
import type { PolicyDetails, VehicleRateAPIData } from '../types'
import VehicleDetails from './VehicleDetails'

interface VehicleHeaderProps {
    vehicleData?: VehicleApiResponse
    vehicleMakeModelData?: VehicleModelCodes
    AllVehicleData: VehicleRateAPIData[] | undefined
    policy: PolicyDetails
    language: Language
}

interface IDisplayValueComponentProps {
    title: string
    value: string
    icon?: React.ReactNode
}
const DisplayValueComponent = ({
    title,
    value,
    icon,
}: IDisplayValueComponentProps) => {
    return (
        <div className="flex flex-col">
            <div className="text-sm text-gray-600 mb-1 flex flex-row gap-2 items-center">
                {title} {icon}
            </div>

            <div className="text-sm font-semibold text-gray-800 whitespace-nowrap">
                {value}
            </div>
        </div>
    )
}

function VehicleHeader({
    vehicleData,
    vehicleMakeModelData,
    AllVehicleData,
    policy,
    language,
}: VehicleHeaderProps) {
    const { t } = useTranslation()
    const [isDetailsOpen, setIsDetailsOpen] = useState(false)

    if (!vehicleData) return

    const currentVehicleData = AllVehicleData?.find(
        (vehicle) =>
            vehicle.col_bodytypecode === vehicleData.bodyTypeCode &&
            vehicle.col_vehicleclasscode === vehicleData.vehicleClassCode
    )
    return (
        <>
            {/* Desktop View */}
            <div
                className="hidden md:flex bg-white border-b border-gray-200 
            items-center justify-between
            py-4 gap-8
            px-8 lg:px-6 xl:px-8 2xl:px-16"
            >
                <div className="flex flex-row gap-2 items-center">
                    {vehicleData.makeCode ? (
                        <img
                            src={`/assets/make-small/${vehicleData.makeCode}.svg`}
                            alt={`${vehicleData.makeCode} ${t('logo')}`}
                            className="h-14 w-auto object-contain"
                        />
                    ) : null}

                    <div className="flex flex-col">
                        <div className="text-lg font-bold text-gray-700">
                            {`${vehicleMakeModelData?.col_aminymakecode} ${vehicleMakeModelData?.col_aminymodelcode}`}
                        </div>
                        <div className="text-base text-gray-500">
                            {vehicleData.plateNumber}
                        </div>
                    </div>
                </div>

                <div className="flex flex-row items-center justify-between gap-4 flex-wrap flex-1 border-l border-gray-100 pl-8 border-r pr-8">
                    <DisplayValueComponent
                        title={t('Policyholder')}
                        value={policy.policyHolder}
                    />
                    <DisplayValueComponent
                        title={t('Vehicle Value')}
                        value={policy.vehicleValue.toLocaleString()}
                        icon={<img src="/assets/icons/info-circle.svg" />}
                    />
                    <DisplayValueComponent
                        title={t('Body Type')}
                        value={
                            (language === 'en'
                                ? currentVehicleData?.col_bodytype
                                : currentVehicleData?.col_bodytypearabic) ?? ''
                        }
                    />
                    <DisplayValueComponent
                        title={t('Purpose of Use')}
                        value={
                            (language === 'en'
                                ? currentVehicleData?.col_purposeofuse
                                : currentVehicleData?.col_purposeofusearabic) ??
                            ''
                        }
                    />
                </div>
                <div className="flex flex-row items-center justify-between gap-4 md:gap-8">
                    <DisplayValueComponent
                        title={t('Policy Start Date')}
                        value={policy.policyStartDate}
                    />
                    <DisplayValueComponent
                        title={t('Policy End Date')}
                        value={policy.policyEndDate}
                    />
                </div>
            </div>

            {/* Mobile View */}
            <div className="md:hidden bg-white border-b border-gray-200 px-4 py-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        {vehicleData.make ? (
                            <img
                                src={`/assets/make-small/${vehicleData.makeCode}.svg`}
                                alt={`${vehicleData.makeCode} ${t('logo')}`}
                                className="h-14 w-auto object-contain"
                            />
                        ) : null}
                        <div>
                            <div className="text-base font-semibold text-gray-700">
                                {vehicleData.make} {vehicleData.model}
                                {/* {vehicleData.year} */}
                            </div>
                            <div className="text-sm text-gray-500">
                                {(language === 'en'
                                    ? currentVehicleData?.col_bodytype
                                    : currentVehicleData?.col_bodytypearabic) ??
                                    ''}{' '}
                                | {vehicleData.plateNumber}
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsDetailsOpen(true)}
                        className="text-sm font-semibold text-primary-700 hover:text-primary-500 transition-colors"
                    >
                        View Details
                    </button>
                </div>
            </div>

            {/* Bottom Sheet for Mobile */}
            <BottomSheet
                isOpen={isDetailsOpen}
                onClose={() => setIsDetailsOpen(false)}
                title="Vehicle Details"
            >
                <VehicleDetails
                    vehicleData={vehicleData}
                    policy={policy}
                    language={language}
                    onClose={() => setIsDetailsOpen(false)}
                    currentVehicleData={currentVehicleData}
                />
            </BottomSheet>
        </>
    )
}

export default VehicleHeader
