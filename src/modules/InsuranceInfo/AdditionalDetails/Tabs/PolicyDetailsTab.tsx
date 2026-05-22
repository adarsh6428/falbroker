import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Accordion } from 'src/components'
import Button from 'src/components/common/Button'
import Drawer from 'src/components/common/Drawer'
import Switch from 'src/components/common/Switch'
import { useAdditionalDetails } from 'src/hooks/useAdditionalDetails'
import { GlobalStore } from 'src/store/GlobalStore'
import { JourneyStore } from 'src/store/JourneyStore'
import type { TJourneyData } from 'src/types/JourneyStore.types'
import { getDriverNationalId } from 'src/utils/getDriverNationalId'
import { KycIcon, UserIcon } from '../AdditionalDetails'
import DetailItem from '../DetailItem'
import EditPolicyHolderDetails, { type EditPolicyHolderDetailsHandle } from '../EditPolicyHolderDetails'
import UserCardInfo from '../UserCardInfo'

export interface KycQuestions {
    holdingPoliticalOffice: boolean
    closeFamilyMember: boolean
    closelyAssociated: boolean
    financialOffense: boolean
    taxResident: boolean
    actingAsProxy: boolean
}

interface NationalityOption {
    keywordname: string
    keywordvalue: string
    keyworddescription?: string
}

interface PolicyDetailsTabProps {
    DriverFullName: string
    journeyData: TJourneyData
    isPEP: boolean
    handlePepToggle: (checked: boolean) => void
    kycQuestions: KycQuestions
    handleKycQuestionChange: (key: keyof KycQuestions, value: boolean) => void
}

const PolicyDetailsTab: React.FC<PolicyDetailsTabProps> = ({
    DriverFullName,
    journeyData,
    isPEP,
    handlePepToggle,
    kycQuestions,
    handleKycQuestionChange,
}) => {
    const { t } = useTranslation()
    const { fetchAddionalDetailsMutation, fetchMasterKeywordValuesMutation } = useAdditionalDetails()
    const { updateJourney } = JourneyStore()
    const { SystemStorage } = GlobalStore()
    const [policyDetails, setPolicyDetails] = useState<Record<string, unknown> | null>(null)
    const [nationalityOptions, setNationalityOptions] = useState<NationalityOption[]>([])
    const [showPolicyHolderDrawer, setShowPolicyHolderDrawer] = useState(false)
    const policyHolderFormRef = useRef<EditPolicyHolderDetailsHandle>(null)

    const policyNinResp = policyDetails?.ninResp as Record<string, unknown> | undefined
    const AddresInfo =
        (policyNinResp?.personNationalAddressInfo as { Addresses?: Array<Record<string, string>> } | undefined)?.Addresses?.[0] ??
        journeyData?.personNationalAddressInfo?.Addresses?.[0] ??
        {} as Record<string, string>
    const PersonInfo =
        (policyNinResp?.personBasicInfo as Record<string, string> | undefined) ??
        (journeyData?.personBasicInfo as unknown as Record<string, string> | undefined) ??
        {} as Record<string, string>
    const isEnglish = SystemStorage?.APP_LANG === 'en'

    const handleFetchAdditionalData = useCallback(async () => {
        if (!journeyData?.JOURNEYID) return

        try {
            // Fetch Master Keyword Values (Nationality)
            const masterDataResponse = await fetchMasterKeywordValuesMutation.mutateAsync()
            const masterItems = masterDataResponse?.data?.Item1
            if (masterItems && masterItems.length > 0) {
                const nationalities = masterItems.filter((item: NationalityOption) => item.keywordname === 'NATIONALITY')
                setNationalityOptions(nationalities)
            }

            const response = await fetchAddionalDetailsMutation.mutateAsync({
                journeystep: 'POLICYDETAILS',
                journeyid: journeyData.JOURNEYID as string,
            })
            setPolicyDetails(response?.data as Record<string, unknown> | null)
            return response
        } catch (error) {
            console.error('Error fetching additional details:', error)
        }
    }, [journeyData?.JOURNEYID, updateJourney])

    useEffect(() => {
        handleFetchAdditionalData()
    }, [handleFetchAdditionalData])

    const handlePolicyHolderSave = () => {
        // Implement save logic here if needed, or if EditPolicyHolderDetails handles it internally
        setShowPolicyHolderDrawer(false)
    }

    return (
        <>
            <div className="space-y-6 border border-gray-200 rounded-md">
                {/* User Info Card */}
                <div className="px-4 py-2">
                    <UserCardInfo
                        name={DriverFullName}
                        //subtitle="2345678901 | Insured / Driver (Policyholder)"
                        subtitle={getDriverNationalId(
                            journeyData?.NationalID as string,
                            '| Insured / Driver (Policyholder)'
                        )}
                        icon={<UserIcon />}
                        isDriver={false}
                        onEdit={() => setShowPolicyHolderDrawer(true)}
                    />
                </div>

                {/* Personal Details Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-5 py-2">
                    <DetailItem
                        label={t('Date of Birth')}
                        value={
                            ((policyDetails?.personBasicInfo as Record<string, unknown> | undefined)?.dob as string) ||
                            journeyData?.personBasicInfo?.birthDateG ||
                            '-'
                        }
                    />
                    <DetailItem
                        label={t('Gender')}
                        value={
                            isEnglish
                                ? PersonInfo?.sexDesc ||
                                PersonInfo?.sexCode ||
                                '-'
                                : PersonInfo?.sexDescAr || '-'
                        }
                    />
                    <DetailItem
                        label={t('Marital Status')}
                        value={
                            isEnglish
                                ? PersonInfo?.socialStatusDesc ||
                                (policyDetails?.txt_MaritalStatusText as string) ||
                                (journeyData?.txt_MaritalStatusText as string) ||
                                '-'
                                : PersonInfo?.socialStatusDescAr ||
                                (policyDetails?.txt_MaritalStatusText as string) ||
                                (journeyData?.txt_MaritalStatusText as string) ||
                                '-'
                        }
                    />
                    <DetailItem
                        label={t('Nationality')}
                        value={
                            isEnglish
                                ? PersonInfo?.nationalityDesc ||
                                (policyDetails?.txt_NationalityText as string) ||
                                (journeyData?.txt_NationalityText as string) ||
                                '-'
                                : PersonInfo?.nationalityDescAr ||
                                (policyDetails?.txt_NationalityText as string) ||
                                (journeyData?.txt_NationalityText as string) ||
                                '-'
                        }
                    />
                    <DetailItem
                        label={t('Occupation')}
                        value={
                            isEnglish
                                ? PersonInfo?.occupationDesc ||
                                (policyDetails?.txt_displayDriverOccupation as string) ||
                                (journeyData?.txt_displayDriverOccupation as string) ||
                                '-'
                                : PersonInfo?.occupationDescAr ||
                                (policyDetails?.txt_displayDriverOccupation as string) ||
                                (journeyData?.txt_displayDriverOccupation as string) ||
                                '-'
                        }
                    />
                    <DetailItem
                        label={t('Education')}
                        value={
                            isEnglish
                                ? PersonInfo?.educationDesc ||
                                (policyDetails?.txt_displayDriverEducation as string) ||
                                (journeyData?.txt_displayDriverEducation as string) ||
                                '-'
                                : PersonInfo?.educationDescAr ||
                                (policyDetails?.txt_displayDriverEducation as string) ||
                                (journeyData?.txt_displayDriverEducation as string) ||
                                '-'
                        }
                    />
                    <DetailItem
                        label={t('Kids Below 16')}
                        value={
                            (policyDetails?.drd_drp_KidsDRopdown as string) ||
                            (journeyData?.drd_drp_KidsDRopdown as string) ||
                            '-'
                        }
                    />
                </div>

                {/* National Address */}
                <div className="space-y-4 px-5 py-2">
                    <p className="text-sm font-medium text-gray-700">
                        {t('National Address')}
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <DetailItem
                            label={t('Building No.')}
                            value={AddresInfo?.BuildingNumber || '-'}
                        />
                        <DetailItem
                            label={t('Street Name')}
                            value={
                                isEnglish
                                    ? AddresInfo?.Street_L2 || AddresInfo?.Street || '-'
                                    : AddresInfo?.Street || '-'
                            }
                        />
                        <DetailItem
                            label={t('District')}
                            value={
                                isEnglish
                                    ? AddresInfo?.District_L2 || AddresInfo?.District || '-'
                                    : AddresInfo?.District || '-'
                            }
                        />
                        <DetailItem
                            label={t('City')}
                            value={
                                isEnglish
                                    ? AddresInfo?.City_L2 || AddresInfo?.City || '-'
                                    : AddresInfo?.City || '-'
                            }
                        />
                        <DetailItem
                            label={t('Postal Code')}
                            value={AddresInfo?.PostCode || '-'}
                        />
                        <DetailItem
                            label={t('Additional No.')}
                            value={AddresInfo?.AdditionalNumber || '-'}
                        />
                    </div>
                    <DetailItem
                        label={t('Address')}
                        value={
                            isEnglish
                                ? AddresInfo?.fullAddressNameEn || AddresInfo?.fullAddressNameAr || '-'
                                : AddresInfo?.fullAddressNameAr || '-'
                        }
                    />
                </div>
            </div>
            {/* KYC Details Accordion */}

            <Accordion
                title={t('KYC Details')}
                icon={<KycIcon />}
                iconClassName="px-2 py-2 bg-gray-200 rounded-lg"
                className="mt-4 py-1"
                contentClassName="px-4 pb-4 pt-4"
            >
                <div className="space-y-4">
                    {/* PEP Question Section */}
                    <div className="border border-gray-200 rounded-lg p-4">
                        {/* Main PEP Question */}
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-sm font-medium text-gray-800 flex-1">
                                {t(
                                    '1. Are you a politically exposed person (PEP)?'
                                )}
                            </span>
                            <div className="shrink-0">
                                <Switch
                                    checked={isPEP}
                                    onChange={handlePepToggle}
                                />
                            </div>
                        </div>

                        {/* Sub-questions - shown when PEP is enabled */}
                        {isPEP && (
                            <div className="mt-4 space-y-3 pl-4">
                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-sm text-gray-600 flex-1">
                                        {t(
                                            'a. Are you currently holding a political or public office?'
                                        )}
                                    </span>
                                    <div className="shrink-0">
                                        <Switch
                                            checked={
                                                kycQuestions.holdingPoliticalOffice
                                            }
                                            onChange={(checked) =>
                                                handleKycQuestionChange(
                                                    'holdingPoliticalOffice',
                                                    checked
                                                )
                                            }
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-sm text-gray-600 flex-1">
                                        {t(
                                            'b. Are you a close family member of a politically exposed person?'
                                        )}
                                    </span>
                                    <div className="shrink-0">
                                        <Switch
                                            checked={
                                                kycQuestions.closeFamilyMember
                                            }
                                            onChange={(checked) =>
                                                handleKycQuestionChange(
                                                    'closeFamilyMember',
                                                    checked
                                                )
                                            }
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-sm text-gray-600 flex-1">
                                        {t(
                                            'c. Are you closely associated with or working on behalf of a politically exposed person?'
                                        )}
                                    </span>
                                    <div className="shrink-0">
                                        <Switch
                                            checked={
                                                kycQuestions.closelyAssociated
                                            }
                                            onChange={(checked) =>
                                                handleKycQuestionChange(
                                                    'closelyAssociated',
                                                    checked
                                                )
                                            }
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="border border-gray-200 rounded p-4">
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-sm font-medium text-gray-800 flex-1">
                                {t(
                                    '2. Have you ever been convicted of a financial or criminal offence?'
                                )}
                            </span>
                            <div className="shrink-0">
                                <Switch
                                    checked={kycQuestions.financialOffense}
                                    onChange={(checked) =>
                                        handleKycQuestionChange(
                                            'financialOffense',
                                            checked
                                        )
                                    }
                                />
                            </div>
                        </div>
                    </div>
                    <div className="border border-gray-200 rounded p-4">
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-sm font-medium text-gray-800 flex-1">
                                {t(
                                    '3. Are you a tax resident of any country other than Saudi Arabia?'
                                )}
                            </span>
                            <div className="shrink-0">
                                <Switch
                                    checked={kycQuestions.taxResident}
                                    onChange={(checked) =>
                                        handleKycQuestionChange(
                                            'taxResident',
                                            checked
                                        )
                                    }
                                />
                            </div>
                        </div>
                    </div>
                    <div className="border border-gray-200 rounded p-4">
                        <div className="flex items-center justify-between gap-3">
                            <span className="text-sm font-medium text-gray-800 flex-1">
                                {t(
                                    '4. Are you acting on behalf of another person (i.e., are you a proxy or representative)?'
                                )}
                            </span>
                            <div className="shrink-0">
                                <Switch
                                    checked={kycQuestions.actingAsProxy}
                                    onChange={(checked) =>
                                        handleKycQuestionChange(
                                            'actingAsProxy',
                                            checked
                                        )
                                    }
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </Accordion>
            {/* Edit Policy Holder Drawer */}
            <Drawer
                isOpen={showPolicyHolderDrawer}
                onClose={() => setShowPolicyHolderDrawer(false)}
                header={t('Edit Details (Policyholder)')}
                width="1000px"
                footer={
                    <div className="flex gap-4 w-full">
                        <Button
                            variant="outlined"
                            className="flex-1"
                            onClick={() => setShowPolicyHolderDrawer(false)}
                        >
                            {t('Cancel')}
                        </Button>
                        <Button
                            className="flex-1"
                            onClick={() => policyHolderFormRef.current?.submitForm()}
                        >
                            {t('Save')}
                        </Button>
                    </div>
                }
            >
                <EditPolicyHolderDetails
                    ref={policyHolderFormRef}
                    initialData={AddresInfo} // Pass current policyholder data
                    nationalityOptions={nationalityOptions} // Pass fetched nationality options
                    onSave={handlePolicyHolderSave} // Pass the save handler
                    onCancel={() => setShowPolicyHolderDrawer(false)} // Pass cancel handler
                />
            </Drawer>
        </>
    )
}
export default PolicyDetailsTab
