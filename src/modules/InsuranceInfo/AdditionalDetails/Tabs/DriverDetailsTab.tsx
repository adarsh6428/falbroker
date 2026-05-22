import React, { useCallback, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Accordion } from 'src/components'
import Button from 'src/components/common/Button'
import { useAdditionalDetails } from 'src/hooks/useAdditionalDetails'
import { JourneyStore } from 'src/store/JourneyStore'
import type { TJourneyData } from 'src/types/JourneyStore.types'
import { getDriverNationalId } from 'src/utils/getDriverNationalId'
import AddDrivingLicense from '../AddDrivingLicense'
import { UserIcon } from '../AdditionalDetails'
import DetailItem from '../DetailItem'
import UserCardInfo from '../UserCardInfo'

interface JourneyAttributeItem {
    attributedetail?: string
    attributetype?: string
    journeyid?: string
    journeystep?: string
}

interface DriverDetailsTabProps {
    journeyData: TJourneyData
    onEditDriver: () => void
    onEditAdditionalDriver: () => void
}

const DriverDetailsTab: React.FC<DriverDetailsTabProps> = ({
    journeyData,
    onEditDriver,
    onEditAdditionalDriver,
}) => {
    const { t } = useTranslation()
    const { fetchAddionalDetailsMutation } = useAdditionalDetails()
    const { updateJourney } = JourneyStore()

    const handleFetchAdditionalData = useCallback(async () => {
        if (!journeyData?.JOURNEYID) return

        try {
            const response = await fetchAddionalDetailsMutation.mutateAsync({
                journeystep: 'DRIVERDETAILS',
                journeyid: journeyData.JOURNEYID as string,
            })

            const results = response?.data?.Item1?.datatableresponse
            if (results && results.length > 0) {
                results.forEach((item: JourneyAttributeItem) => {
                    if (item.attributedetail) {
                        try {
                            const detail = JSON.parse(item.attributedetail)
                            updateJourney(detail)
                        } catch (e) {
                            console.error('Failed to parse attributedetail', e)
                        }
                    }
                })
            }
        } catch (error) {
            console.error('Error fetching additional details:', error)
        }
    }, [journeyData?.JOURNEYID, updateJourney])

    useEffect(() => {
        handleFetchAdditionalData()
    }, [handleFetchAdditionalData])
    return (
        <div className="space-y-6">
            {/* Driver Details Content */}

            <div className="flex justify-between items-center">
                <p className="text-sm font-medium text-gray-800">
                    {t('Drivers Insured')}
                </p>

                <Button
                    className="px-6! py-2! text-sm font-semibold bg-white text-primary-700 border border-primary-300 rounded! hover:bg-white! hover:text-primary-700!"
                    variant="outlined"
                    color="primary"
                >
                    {t('Add Driver')}
                </Button>
            </div>
            <div className="border border-gray-200 rounded ">
                <div className="px-4 py-2">
                    <UserCardInfo
                        name={
                            (journeyData?.txt_displaydriverFullName as string) ||
                            t('Primary Driver')
                        }
                        subtitle={getDriverNationalId(
                            journeyData?.NationalID as string,
                            '| Insured / Driver (Policyholder)'
                        )}
                        icon={<UserIcon />}
                        isDriver={true}
                        onEdit={onEditDriver}
                    />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 px-5 py-2">
                    <DetailItem
                        label={t('Driving Experience (in yrs)')}
                        value={(journeyData?.drp_driverdrivingPercent as string) || '-'}
                    />
                    <DetailItem
                        label={t('Medical Conditions')}
                        value={
                            (journeyData?.txt_displayDriverMedicalConditions as string) ||
                            t('None')
                        }
                    />
                    <DetailItem
                        label={t('Traffic Violations')}
                        value={
                            (journeyData?.txt_displayDriverTrafficViolations as string) ||
                            t('No Violation(s)')
                        }
                    />
                    <DetailItem
                        label={t('At-Fault Accident Count (Last 5 yrs)')}
                        value={
                            (journeyData?.txt_aminyPHDDAnyAccidentLast5yrs as string) || '-'
                        }
                    />
                    <DetailItem
                        label={t('At-Fault Claim Count (Last 5 yrs)')}
                        value={
                            (journeyData?.txt_aminyPHDDAnyClaimLast5yrs as string) || '-'
                        }
                    />
                </div>
                <div className="px-2 py-2">
                    <Accordion
                        title={t(
                            'Please specify if you hold a valid Driving License from other countries (if any)'
                        )}
                        iconClassName="px-2 py-2 bg-gray-200 rounded-lg"
                        className="mt-4 py-1"
                        contentClassName="px-4 pb-4 pt-4"
                    >
                        <AddDrivingLicense
                            onChange={(data) =>
                                console.log('Driving licenses updated:', data)
                            }
                        />
                    </Accordion>
                </div>
            </div>
            <div className="">
                <Accordion
                    title={
                        <UserCardInfo
                            name="Mr. Pradeep Singh"
                            subtitle="77288660 | Additional Driver"
                            icon={<UserIcon />}
                            isDriver={true}
                            color="secondary"
                            onEdit={onEditAdditionalDriver}
                        />
                    }
                    // iconClassName=" bg-gray-200 rounded-lg"
                    className="mt-4"
                    contentClassName="px-4 pb-4 pt-4"
                >
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 px-5 py-2">
                        <DetailItem
                            label={t('Driving Experience (in yrs)')}
                            value="15"
                        />
                        <DetailItem
                            label={t('Medical Conditions')}
                            value="Lenses for eyesight"
                        />
                        <DetailItem
                            label={t('Traffic Violations')}
                            value="No Violation(s)"
                        />
                        <DetailItem
                            label={t('At-Fault Accident Count (Last 5 yrs)')}
                            value="01"
                        />
                        <DetailItem
                            label={t('At-Fault Claim Count (Last 5 yrs)')}
                            value="02"
                        />
                        <DetailItem label={t('Occupation')} value="Salaried" />
                        <DetailItem
                            label={t('Marital Status')}
                            value="Married"
                        />
                        <DetailItem
                            label={t('Education')}
                            value="Bachelor's Degree"
                        />
                        <DetailItem label={t('Kids Below 16')} value="02" />
                    </div>
                    <AddDrivingLicense
                        onChange={(data) =>
                            console.log('Driving licenses updated:', data)
                        }
                    />
                </Accordion>
            </div>
        </div>
    )
}
export default DriverDetailsTab
