import React, { useCallback, useEffect } from 'react'
import type { Control, FieldValues } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Dropdown, FormTextField } from 'src/components'
import Switch from 'src/components/common/Switch'
import { useAdditionalDetails } from 'src/hooks/useAdditionalDetails'
import { HelpCircle } from 'src/modules/HomePage/GetCoveredForm'
import { JourneyStore } from 'src/store/JourneyStore'
import type { TJourneyData } from 'src/types/JourneyStore.types'
import DetailItem from '../DetailItem'
import { EditIcon } from '../UserCardInfo'

interface VehicleDetailsTabProps {
    journeyData: TJourneyData
    vechileDetails: {
        hasantiTheftAlarm: boolean
        hasantiLockBrakingSystem: boolean
        hasautomaticBrakingSystem: boolean
        hasCruiseControl: boolean
        hasAdaptiveCruiseControl: boolean
        hasRearParkingSensors: boolean
        hasFrontSensors: boolean
        hasRearCamera: boolean
        hasFrontCamera: boolean
        has360DegreeCamera: boolean
    }
    handleVechileDetailsChange: (
        key:
            | 'hasantiTheftAlarm'
            | 'hasantiLockBrakingSystem'
            | 'hasautomaticBrakingSystem'
            | 'hasCruiseControl'
            | 'hasAdaptiveCruiseControl'
            | 'hasRearParkingSensors'
            | 'hasFrontSensors'
            | 'hasRearCamera'
            | 'hasFrontCamera'
            | 'has360DegreeCamera',
        value: boolean
    ) => void
    control: Control<FieldValues>
    onEdit: () => void
}

const VehicleDetailsTab: React.FC<VehicleDetailsTabProps> = ({
    journeyData,
    vechileDetails,
    handleVechileDetailsChange,
    control,
    onEdit,
}) => {
    const { t } = useTranslation()
    const vehicleInfo = journeyData?.vehicleInfo
    const { fetchAddionalDetailsMutation } = useAdditionalDetails()
    const { updateJourney } = JourneyStore()

    const handleFetchAdditionalData = useCallback(async () => {
        if (!journeyData?.JOURNEYID) return

        try {
            const response = await fetchAddionalDetailsMutation.mutateAsync({
                journeystep: 'VEHICLEDETAILS',
                journeyid: journeyData.JOURNEYID,
            })
            return response
        } catch (error) {
            console.error('Error fetching additional details:', error)
        }
    }, [journeyData?.JOURNEYID, updateJourney])

    useEffect(() => {
        handleFetchAdditionalData()
    }, [handleFetchAdditionalData])

    return (
        <div className="space-y-6 rounded-lg border border-gray-200 ">
            {/* Vehicle Details Content */}
            <div className="flex items-start justify-between p-4  ">
                <div className="flex items-center gap-3">
                    <div className="w-13 h-12  flex items-center justify-center border border-gray-200 p-1 rounded-sm">
                        <img
                            src="/assets/images/vechiledetails.png"
                            alt="vehicledetails"
                        />
                    </div>
                    <div>
                        <p className="text-base font-semibold text-gray-800">
                            {vehicleInfo?.make || 'Vehicle'}{' '}
                            {vehicleInfo?.model || ''}{' '}
                            {vehicleInfo?.modelYear || ''}
                        </p>
                        <p className="text-sm text-gray-500">
                            {vehicleInfo?.bodyTypeDescAr || ''} |{' '}
                            {vehicleInfo?.plateNumber || ''}{' '}
                            {vehicleInfo?.plateText1 || ''}{' '}
                            {vehicleInfo?.plateText2 || ''}{' '}
                            {vehicleInfo?.plateText3 || ''}
                        </p>
                    </div>
                </div>
                <button
                    className="p-2 transition-colors rounded-sm bg-gray-100"
                    onClick={onEdit}
                >
                    <EditIcon />
                </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4 py-2 border-b border-gray-200 my-4">
                <DetailItem
                    label={t('Make')}
                    value={(journeyData?.make as string) || vehicleInfo?.make || '-'}
                />
                <DetailItem
                    label={t('Model')}
                    value={(journeyData?.model as string) || vehicleInfo?.model || '-'}
                />
                <DetailItem
                    label={t('Transmission')}
                    value={
                        (journeyData?.transmissionArabic as string) ||
                        (journeyData?.transmission as string) ||
                        'Automatic'
                    }
                />
                <DetailItem
                    label={t('Use of Vehicle')}
                    value={
                        (journeyData?.useOfVehicleArabic as string) ||
                        (journeyData?.useOfVehicle as string) ||
                        'Personal'
                    }
                />
                <DetailItem
                    label={t('Seating Capacity')}
                    value={`${(journeyData?.seatingArabic as string) || (journeyData?.seating as string) || vehicleInfo?.capacity || '-'} seater`}
                />
                <DetailItem
                    label={t('Engine Size (CC/Ltr)')}
                    value={
                        (journeyData?.engineArabic as string) ||
                        (journeyData?.engine as string) ||
                        '3.5L'
                    }
                />
                <DetailItem
                    label={t('NCD Level')}
                    value={(journeyData?.NCDFreeYears as string) || '-'}
                />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-4 px-4 py-2  border-b border-gray-200 my-4">
                <Dropdown
                    label={t('Current Mileage')}
                    name="CurrentMileage"
                    options={[
                        {
                            code: 'low',
                            display: 'Less than 50,000 KM',
                        },
                        {
                            code: 'medium',
                            display: '50,000 KM to 100,000 KM',
                        },
                        {
                            code: 'high',
                            display: 'More than 100,000 KM',
                        },
                    ]}
                    value={'currentMileage'}
                    onChange={(e) => console.log(e)}
                    placeholder="Select"
                />
                <Dropdown
                    label={t('Expected Mileage')}
                    name="ExpectedMileage"
                    options={[
                        {
                            code: 'low',
                            display: 'Less than 20,000 KM',
                        },
                        {
                            code: 'medium',
                            display: '20,000 KM to 40,000 KM',
                        },
                        {
                            code: 'high',
                            display: 'More than 40,000 KM',
                        },
                    ]}
                    value={'expectedMileage'}
                    onChange={(e) => console.log(e)}
                    placeholder="Select"
                />
                <Dropdown
                    label={t('Overnight Parking Location')}
                    name="Mileage"
                    options={[
                        { code: 'low', display: 'Road Side ' },
                        { code: 'medium', display: 'Drive Way' },
                        { code: 'high', display: 'Garaged' },
                    ]}
                    value={'currentMileage'}
                    onChange={(e) => console.log(e)}
                    placeholder="Road-side"
                />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-4 px-4 py-2  border-b border-gray-200 my-4">
                <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-gray-600 flex-1">
                        {t('Has Anti-Theft Alarm?')}
                    </span>
                    <div className="shrink-0">
                        <Switch
                            checked={vechileDetails.hasantiTheftAlarm}
                            onChange={(checked) =>
                                handleVechileDetailsChange(
                                    'hasantiTheftAlarm',
                                    checked
                                )
                            }
                        />
                    </div>
                </div>
                <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-gray-600 flex-1">
                        {t('Has Anti-Lock Braking System?')}
                    </span>
                    <div className="shrink-0">
                        <Switch
                            checked={vechileDetails.hasantiLockBrakingSystem}
                            onChange={(checked) =>
                                handleVechileDetailsChange(
                                    'hasantiLockBrakingSystem',
                                    checked
                                )
                            }
                        />
                    </div>
                </div>
                <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-gray-600 flex-1">
                        {t('Has Automatic Braking System?')}
                    </span>
                    <div className="shrink-0">
                        <Switch
                            checked={vechileDetails.hasautomaticBrakingSystem}
                            onChange={(checked) =>
                                handleVechileDetailsChange(
                                    'hasautomaticBrakingSystem',
                                    checked
                                )
                            }
                        />
                    </div>
                </div>
                <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-gray-600 flex-1">
                        {t('Has Cruise Control?')}
                    </span>
                    <div className="shrink-0">
                        <Switch
                            checked={vechileDetails.hasCruiseControl}
                            onChange={(checked) =>
                                handleVechileDetailsChange(
                                    'hasCruiseControl',
                                    checked
                                )
                            }
                        />
                    </div>
                </div>
                <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-gray-600 flex-1">
                        {t('Has Adaptive Cruise Control?')}
                    </span>
                    <div className="shrink-0">
                        <Switch
                            checked={vechileDetails.hasAdaptiveCruiseControl}
                            onChange={(checked) =>
                                handleVechileDetailsChange(
                                    'hasAdaptiveCruiseControl',
                                    checked
                                )
                            }
                        />
                    </div>
                </div>
                <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-gray-600 flex-1">
                        {t('Has Rear Parking sensors?')}
                    </span>
                    <div className="shrink-0">
                        <Switch
                            checked={vechileDetails.hasRearParkingSensors}
                            onChange={(checked) =>
                                handleVechileDetailsChange(
                                    'hasRearParkingSensors',
                                    checked
                                )
                            }
                        />
                    </div>
                </div>
                <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-gray-600 flex-1">
                        {t('Has Front sensors?')}
                    </span>
                    <div className="shrink-0">
                        <Switch
                            checked={vechileDetails.hasFrontSensors}
                            onChange={(checked) =>
                                handleVechileDetailsChange(
                                    'hasFrontSensors',
                                    checked
                                )
                            }
                        />
                    </div>
                </div>
                <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-gray-600 flex-1">
                        {t('Has Rear camera?')}
                    </span>
                    <div className="shrink-0">
                        <Switch
                            checked={vechileDetails.hasRearCamera}
                            onChange={(checked) =>
                                handleVechileDetailsChange(
                                    'hasRearCamera',
                                    checked
                                )
                            }
                        />
                    </div>
                </div>
                <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-gray-600 flex-1">
                        {t('Has Front camera?')}
                    </span>
                    <div className="shrink-0">
                        <Switch
                            checked={vechileDetails.hasFrontCamera}
                            onChange={(checked) =>
                                handleVechileDetailsChange(
                                    'hasFrontCamera',
                                    checked
                                )
                            }
                        />
                    </div>
                </div>
                <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-gray-600 flex-1">
                        {t('Has 360 degree camera?')}
                    </span>
                    <div className="shrink-0">
                        <Switch
                            checked={vechileDetails.has360DegreeCamera}
                            onChange={(checked) =>
                                handleVechileDetailsChange(
                                    'has360DegreeCamera',
                                    checked
                                )
                            }
                        />
                    </div>
                </div>
            </div>
            <div className="grid  gap-4 px-4 py-2 my-4">
                <FormTextField
                    name={t('modifications')}
                    label={t(
                        'Any Modifications? If yes, please provide details'
                    )}
                    placeholder={t('Start Typing')}
                    control={control}
                    endIcon={{
                        icon: <HelpCircle />,
                        ariaLabel: 'Help information',
                    }}
                />
            </div>
        </div>
    )
}
export default VehicleDetailsTab
