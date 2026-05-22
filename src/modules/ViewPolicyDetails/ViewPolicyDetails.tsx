import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from 'src/context/Language/useLanguage'
import Button from '../../components/common/Button'
import Drawer from '../../components/common/Drawer/Drawer'
import { formatCurrency } from '../../utils'
import type { CompanyDataResp } from '../QuotesListing/types'
import { parseCompanyMetadata } from '../QuotesListing/utils'
import {
    CoversSection,
    InsuranceInfoCard,
    PremiumBreakdown,
    TabNavigation,
} from './components'
import { useViewPolicyDetails } from './hooks'
import type { ViewPolicyDetailsProps } from './types'

const InsurerTabContent = ({
    companyData,
}: {
    companyData?: CompanyDataResp | null
}) => {
    const { language } = useLanguage()
    const metadata = parseCompanyMetadata(companyData?.metadata ?? null)

    // Language helper
    const getLocalizedValue = (
        valStr?: string,
        translations?: { ln: string; value: string }[],
        lang = 'en'
    ) => {
        if (!translations || translations.length === 0) return valStr || ''
        const targetLang = lang === 'ar' ? 'ar-SA' : 'en-US'
        const translation = translations.find((t) => t.ln === targetLang)
        if (translation) return translation.value
        return valStr || translations[0]?.value || ''
    }

    const isArabic = language === 'ar-SA'

    let companyName = companyData?.companyname || ''
    if (metadata?.companyname?.langtranslation) {
        companyName = getLocalizedValue(
            companyData?.companyname,
            metadata.companyname.langtranslation,
            language
        )
    } else if (isArabic && metadata?.ARABIC_companyname) {
        companyName = metadata.ARABIC_companyname
    }

    let aboutText = ''
    if (metadata?.aboutcompany) {
        aboutText = getLocalizedValue(
            metadata.aboutcompany.value,
            metadata.aboutcompany.langtranslation,
            language
        )
    } else if (isArabic && metadata?.ARBIC_aboutcompany) {
        aboutText = metadata.ARBIC_aboutcompany
    }

    const helpline = metadata?.helpline || 'N/A'
    const email = metadata?.email || 'N/A'
    const website = metadata?.website || 'N/A'
    const claimSettlementId = metadata?.claimsettlementid || 'N/A'

    return (
        <div className="flex flex-col gap-4">
            <div className="bg-white rounded-lg border border-gray-200 p-5 flex flex-col gap-1.5">
                <h4 className="text-base font-semibold text-gray-700">
                    {`About ${companyName}`}
                </h4>
                <p className="text-sm text-gray-600">
                    {aboutText || 'No description available.'}
                </p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-5 flex flex-col gap-1.5">
                <h4 className="text-base font-semibold text-gray-700">
                    Contact Information
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <ProfileDataCard
                        title="Helpline"
                        value={helpline}
                        icon={
                            <div className="flex items-center justify-center w-8 h-8 rounded-md bg-brand-50">
                                <img src="/assets/icons/call.svg" />
                            </div>
                        }
                    />
                    <ProfileDataCard
                        title="Email"
                        value={email}
                        icon={
                            <div className="flex items-center justify-center w-8 h-8 rounded-md bg-brand-50">
                                <img src="/assets/icons/mail.svg" />
                            </div>
                        }
                    />
                    <ProfileDataCard
                        title="Website"
                        value={website}
                        icon={
                            <div className="flex items-center justify-center w-8 h-8 rounded-md bg-brand-50">
                                <img src="/assets/icons/email.svg" />
                            </div>
                        }
                    />
                    <ProfileDataCard
                        title="Claim Settlement ID"
                        value={claimSettlementId}
                        icon={
                            <div className="flex items-center justify-center w-8 h-8 rounded-md bg-brand-50">
                                <img src="/assets/icons/file-check.svg" />
                            </div>
                        }
                    />
                </div>
            </div>
        </div>
    )
}

const ViewPolicyDetails: React.FC<ViewPolicyDetailsProps> = ({
    isOpen,
    onClose,
    policyData,
    companyData,
}) => {
    const navigate = useNavigate()
    const { activeTab, handleTabChange } = useViewPolicyDetails()
    return (
        <Drawer
            isOpen={isOpen}
            onClose={onClose}
            width="920px"
            header={
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-white">
                    <h2 className="text-xl font-semibold text-gray-900">
                        View Policy Details
                    </h2>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                        aria-label="Close drawer"
                    >
                        <svg
                            className="w-5 h-5 text-gray-500"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            }
            footer={
                <div className="border-t border-gray-200 p-4 bg-white text-right">
                    <Button
                        variant="filled"
                        size="large"
                        color="secondary"
                        onClick={() => navigate('/quotation')}
                    >
                        Insure Now for{' '}
                        {formatCurrency(policyData.insureNowAmount)}
                    </Button>
                </div>
            }
        >
            <div className="p-6 space-y-4">
                {/* Insurance Info Card */}
                <InsuranceInfoCard
                    insuranceType={policyData.insuranceType}
                    insuranceLogo={policyData.insuranceLogo}
                    sumInsured={policyData.sumInsured}
                    repairMethod={policyData.repairMethod}
                    policyStartDate={policyData.policyStartDate}
                />

                {/* Tabs */}
                <TabNavigation
                    activeTab={activeTab}
                    onTabChange={handleTabChange}
                />

                {/* Tab Content */}
                {activeTab === 'premium' && (
                    <div className="space-y-6">
                        {/* Premium Breakdown */}
                        <PremiumBreakdown
                            basicPremium={policyData.basicPremium}
                            discounts={policyData.discounts}
                            totalPremiumBeforeVAT={
                                policyData.totalPremiumBeforeVAT
                            }
                            vat={policyData.vat}
                            vatPercentage={policyData.vatPercentage}
                            totalPolicyPremium={policyData.totalPolicyPremium}
                        />

                        {/* Covers Section */}
                        {policyData.covers && (
                            <CoversSection covers={policyData.covers} />
                        )}
                    </div>
                )}

                {activeTab === 'insurer' && (
                    <InsurerTabContent companyData={companyData} />
                )}

                {activeTab === 'wording' && (
                    <div className="flex flex-col gap-4">
                        {/* <div className="bg-white rounded-lg border border-gray-200 p-5 flex flex-col gap-1.5">
                            <h4 className="text-base font-semibold text-gray-700">
                                Introduction
                            </h4>
                            <p className="text-sm text-gray-600">
                                This Policy Wording document outlines the terms,
                                conditions, coverage benefits, exclusions, and
                                claim procedures applicable to Medgulf Insurance
                                policies. The policyholder is advised to read
                                this document carefully to understand their
                                rights, responsibilities, and the extent of
                                coverage provided.
                            </p>
                            <h4 className="text-base font-semibold text-gray-700 mt-6">
                                Scope of Coverage
                            </h4>
                            <p className="text-sm text-gray-600">
                                Medgulf Insurance provides coverage for:
                                <br />- Loss or damage to the insured vehicle
                                due to accident, fire, theft, or natural
                                calamities.
                                <br />- Third-party liability, including bodily
                                injury and property damage.
                                <br />- Personal Accident Cover for the driver
                                and passengers.
                                <br />- Optional add-ons such as roadside
                                assistance, agency repair, rent-a-car benefit,
                                and GCC extension.
                            </p>
                            <h4 className="text-base font-semibold text-gray-700 mt-6">
                                Health Insurance
                            </h4>
                            <p className="text-sm text-gray-600">
                                Coverage includes:
                                <br />- Inpatient & outpatient treatment
                                <br />- Emergency care
                                <br />- Prescription medicines
                                <br />- Diagnostic tests
                                <br />- Maternity & dental add-ons (optional)
                                <br />- Health treatment limits as per the
                                selected plan tier (Basic / Standard / Premium).
                                <br />- Add-on coverage limits as mentioned in
                                the policy schedule.
                            </p>
                        </div> */}
                        <div className="bg-white rounded-lg border border-gray-200 p-5 flex flex-col gap-1.5">
                            <h4 className="text-base font-semibold text-gray-700">
                                Insurance Documents
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-row items-center gap-2 border border-gray-200 px-3 py-2 rounded-md">
                                    <div className="bg-teal-100 w-8 h-8 flex items-center justify-center rounded-md">
                                        <img src="/assets/icons/file-success.svg" />
                                    </div>
                                    <div className="flex flex-col gap-0.5 flex-1">
                                        <p className="font-medium">
                                            Policy Wording
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            PDF
                                        </p>
                                    </div>
                                    <div className="cursor-pointer hover:bg-gray-50 rounded-full p-1 transition-colors">
                                        <a
                                            href={
                                                policyData.insuranceType
                                                    ?.toLowerCase()
                                                    .includes('tpl')
                                                    ? '/assets/pdf/FALBROKER_TPL.pdf'
                                                    : '/assets/pdf/FALBROKER_COMPREHENSIVE.pdf'
                                            }
                                            download={
                                                policyData.insuranceType
                                                    ?.toLowerCase()
                                                    .includes('tpl')
                                                    ? 'FALBROKER_TPL.pdf'
                                                    : 'FALBROKER_COMPREHENSIVE.pdf'
                                            }
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <img src="/assets/icons/download.svg" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </Drawer>
    )
}

export default ViewPolicyDetails

const ProfileDataCard = ({
    title,
    value,
    icon,
}: {
    title: string
    value: string
    icon?: React.ReactNode
}) => {
    return (
        <div className="flex flex-row gap-3 p-1.5 border border-gray-200 rounded-md items-center min-w-0">
            {icon ? (
                icon
            ) : (
                <div className="bg-gray-100 w-8 h-8 flex items-center justify-center rounded-sm shrink-0">
                    <img src="/assets/icons/file-paper.svg" />
                </div>
            )}

            <div className="flex flex-col gap-0.5 flex-1">
                <p className="text-xs color-gray-500">{title}</p>
                <p className="text-sm font-semibold color-gray-800 wrap-break-word">
                    {value}
                </p>
            </div>
        </div>
    )
}
