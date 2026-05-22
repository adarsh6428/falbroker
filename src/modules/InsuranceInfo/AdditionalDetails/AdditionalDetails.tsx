import clsx from 'clsx'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import type { Language } from 'src/context/Language'
import { GlobalStore } from 'src/store/GlobalStore'
import { JourneyStore } from 'src/store/JourneyStore'
import { getDriverFullName } from 'src/utils/getDriverFullName'
import Button from '../../../components/common/Button'
import Drawer from '../../../components/common/Drawer'
import EditDriverDetails from './EditDriverDetails'
import EditVechileDetails from './EditVechileDetails'
import DriverDetailsTab from './Tabs/DriverDetailsTab'
import PolicyDetailsTab from './Tabs/PolicyDetailsTab'
import VehicleDetailsTab from './Tabs/VehicleDetailsTab'

interface TabProps {
    label: string
    isActive: boolean
    onClick: () => void
}

const Tab: React.FC<TabProps> = ({ label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={clsx(
            'px-4 py-4 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer capitalize',
            isActive
                ? 'bg-secondary-50 text-secondary-500 border border-secondary-500'
                : 'text-gray-600 hover:bg-gray-100'
        )}
    >
        {label}
    </button>
)

// Icons
export const UserIcon = () => (
    <svg
        className="w-6 h-6 text-gray-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
    </svg>
)

export const KycIcon = () => (
    <svg
        className="w-5 h-5 text-gray-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
    >
        <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
    </svg>
)

interface AdditionalDetailsProps {
    onShowQuotes?: () => void
    tabName?: number
}

const AdditionalDetails: React.FC<AdditionalDetailsProps> = ({
    onShowQuotes,
    tabName,
}) => {
    const { t } = useTranslation()
    const [activeTab, setActiveTab] = useState(tabName)
    const { control, handleSubmit } = useForm()
    const [isEditVehicleDrawerOpen, setIsEditVehicleDrawerOpen] =
        useState(false)
    const [isEditDriverDrawerOpen, setIsEditDriverDrawerOpen] = useState(false)
    const [
        isEditAdditionalDriverDrawerOpen,
        setIsEditAdditionalDriverDrawerOpen,
    ] = useState(false)
    // KYC Questions state
    const [isPEP, setIsPEP] = useState(false)
    const [kycQuestions, setKycQuestions] = useState({
        // PEP sub-questions
        holdingPoliticalOffice: false,
        closeFamilyMember: false,
        closelyAssociated: false,
        // Other KYC questions
        financialOffense: false,
        taxResident: false,
        actingAsProxy: false,
    })

    const [vechileDetails, setvechileDetails] = useState({
        // vechileDetails sub-questions
        hasantiTheftAlarm: false,
        hasantiLockBrakingSystem: false,
        hasautomaticBrakingSystem: false,
        hasCruiseControl: false,
        hasAdaptiveCruiseControl: false,
        hasRearParkingSensors: false,
        hasFrontSensors: false,
        hasRearCamera: false,
        hasFrontCamera: false,
        has360DegreeCamera: false,
    })
    const { journeyData } = JourneyStore()
    const { SystemStorage } = GlobalStore()
    const handlePepToggle = (checked: boolean) => {
        setIsPEP(checked)
        // Reset PEP sub-questions when main toggle is turned off
        if (!checked) {
            setKycQuestions((prev) => ({
                ...prev,
                holdingPoliticalOffice: false,
                closeFamilyMember: false,
                closelyAssociated: false,
            }))
        }
    }

    const handleKycQuestionChange = (
        key: keyof typeof kycQuestions,
        value: boolean
    ) => {
        setKycQuestions((prev) => ({ ...prev, [key]: value }))
    }

    const handleVechileDetailsChange = (
        key: keyof typeof vechileDetails,
        value: boolean
    ) => {
        setvechileDetails((prev) => ({ ...prev, [key]: value }))
    }

    const tabs = ['Policyholder Details', 'Driver Details', 'Vehicle Details']
    // Safely construct full name with fallback to prevent "undefined undefined"
    const personInfo = journeyData?.personBasicInfo

    const DriverFullName = getDriverFullName(
        personInfo,
        SystemStorage.APP_LANG as Language | undefined
    )

    return (
        <div
            className="flex flex-col h-full overflow-auto 
            [-ms-overflow-style:none] 
            [scrollbar-width:none] 
            [&::-webkit-scrollbar]:hidden"
        >
            {/* Tabs */}
            <div className="px-4 mt-4">
                <div className="flex overflow-x-auto sm:grid sm:grid-cols-3 py-3 gap-2 px-1 border border-gray-200 rounded-md scrollbar-hide no-scrollbar">
                    {tabs.map((tab, index) => (
                        <Tab
                            key={tab}
                            label={t(tab)}
                            isActive={activeTab === index}
                            onClick={() => setActiveTab(index)}
                        />
                    ))}
                </div>
            </div>
            {/* Content */}
            <div className="flex-1  px-5 py-4">
                {activeTab === 0 && (
                    <PolicyDetailsTab
                        DriverFullName={DriverFullName}
                        journeyData={journeyData}
                        isPEP={isPEP}
                        handlePepToggle={handlePepToggle}
                        kycQuestions={kycQuestions}
                        handleKycQuestionChange={handleKycQuestionChange}
                    />
                )}

                {activeTab === 1 && (
                    <DriverDetailsTab
                        journeyData={journeyData}
                        onEditDriver={() => setIsEditDriverDrawerOpen(true)}
                        onEditAdditionalDriver={() =>
                            setIsEditAdditionalDriverDrawerOpen(true)
                        }
                    />
                )}

                {activeTab === 2 && (
                    <VehicleDetailsTab
                        journeyData={journeyData}
                        vechileDetails={vechileDetails}
                        handleVechileDetailsChange={handleVechileDetailsChange}
                        control={control}
                        onEdit={() => setIsEditVehicleDrawerOpen(true)}
                    />
                )}
            </div>

            {/* Footer Button */}
            <div className="flex-shrink-0 px-4 py-4 border-t border-gray-200 flex justify-end">
                <Button
                    className="w-[500px] bg-primary-500 text-white hover:bg-primary-600"
                    variant="filled"
                    size="large"
                    onClick={onShowQuotes}
                >
                    {t('Show Quotes')}
                </Button>
            </div>

            {/* Edit Vehicle Details Drawer */}
            <Drawer
                isOpen={isEditVehicleDrawerOpen}
                onClose={() => setIsEditVehicleDrawerOpen(false)}
                header="Edit Vehicle Details"
                width="1000px"
                footer={
                    <div className="px-6 py-4  border-gray-200 flex justify-end">
                        <Button
                            className="w-[500px] bg-primary-500 text-white hover:bg-primary-600"
                            variant="filled"
                            size="large"
                            onClick={() => {
                                handleSubmit((data) => {
                                    console.log(
                                        'Vehicle details updated:',
                                        data
                                    )
                                    setIsEditVehicleDrawerOpen(false)
                                })()
                            }}
                        >
                            Update Details
                        </Button>
                    </div>
                }
                children={<EditVechileDetails />}
            ></Drawer>

            {/* Edit Policy Holder Details Drawer - Moved to PolicyDetailsTab */}

            {/* Edit Driver Details Drawer */}
            <Drawer
                isOpen={isEditDriverDrawerOpen}
                onClose={() => setIsEditDriverDrawerOpen(false)}
                header="Edit Insured Driver Details"
                width="1000px"
                footer={
                    <div className="px-6 py-4 border-gray-200 flex justify-end">
                        <Button
                            className="w-[500px] bg-primary-500 text-white hover:bg-primary-600"
                            variant="filled"
                            size="large"
                            onClick={() => {
                                handleSubmit((data) => {
                                    console.log('Driver details updated:', data)
                                    setIsEditDriverDrawerOpen(false)
                                })()
                            }}
                        >
                            Update Details
                        </Button>
                    </div>
                }
                children={
                    <EditDriverDetails
                        driverData={{
                            name: 'Mr. Charbel Chabarekh',
                            subtitle:
                                '2345678901 | Insured / Driver (Policyholder)',
                            drivingExperience: '15',
                            medicalConditions: 'lenses_eyesight',
                            trafficViolations: 'no_violations',
                            atFaultAccidentCount: '02',
                            atFaultClaimCount: '03',
                        }}
                        isAdditionalDriver={false}
                    />
                }
            ></Drawer>

            {/* Edit Additional Driver Details Drawer */}
            <Drawer
                isOpen={isEditAdditionalDriverDrawerOpen}
                onClose={() => setIsEditAdditionalDriverDrawerOpen(false)}
                header="Edit Additional Driver Details"
                width="1000px"
                footer={
                    <div className="px-6 py-4 border-gray-200 flex justify-end">
                        <Button
                            className="w-[500px] bg-primary-500 text-white hover:bg-primary-600"
                            variant="filled"
                            size="large"
                            onClick={() => {
                                handleSubmit((data) => {
                                    console.log(
                                        'Additional driver details updated:',
                                        data
                                    )
                                    setIsEditAdditionalDriverDrawerOpen(false)
                                })()
                            }}
                        >
                            Update Details
                        </Button>
                    </div>
                }
                children={
                    <EditDriverDetails
                        driverData={{
                            name: 'Mr. Pradeep Singh',
                            subtitle: '77288660 | Additional Driver',
                            drivingExperience: '15',
                            medicalConditions: 'lenses_eyesight',
                            trafficViolations: 'no_violations',
                            atFaultAccidentCount: '02',
                            atFaultClaimCount: '03',
                            occupation: 'salaried',
                            maritalStatus: 'married',
                            kidsBelow16: '2',
                            hasValidLicense: true,
                        }}
                        isAdditionalDriver={true}
                    />
                }
            ></Drawer>
        </div>
    )
}

export default AdditionalDetails
