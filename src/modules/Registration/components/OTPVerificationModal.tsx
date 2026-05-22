import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'src/context/Language'
import type { VehicleApiResponse } from 'src/types/JourneyStore.types'
import Button from '../../../components/common/Button/Button'
import { FormMobileNumberInput } from '../../../components/common/MobileNumberInput/MobileNumberInput'
import { FormOTPInput } from '../../../components/common/OTPInput/OTPInput'
import {
    useOTPVerification,
    type TCurrentStats,
} from '../hooks/useOTPVerification'
import { PaymentSuccess, VerificationSuccess } from './VerificationSuccess'

interface OTPVerificationModalProps {
    onClose?: () => void
    vehicleData?: VehicleApiResponse
}

export const OTPVerificationModal = ({
    onClose,
    vehicleData,
}: OTPVerificationModalProps) => {
    const navigate = useNavigate()
    const { t } = useTranslation()
    const { form, handleSubmit, isVerified, setIsVerified } =
        useOTPVerification()
    const { control } = form

    if (!vehicleData) return
    const countryOptions = [
        { code: '+966', display: '+966' },
        { code: '+971', display: '+971' },
        { code: '+1', display: '+1' },
    ]

    const handleBack = () => {
        if (onClose) {
            onClose()
        } else {
            navigate(-1)
        }
    }

    const handleContinue = (continueData: TCurrentStats) => {
        if (continueData === 'OTP_SUCCESS') {
            setIsVerified('WELCOME')
        } else if (continueData === 'WELCOME') {
            console.log('Payment init')
            setIsVerified('PAYMENT_SUCCESS')
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="flex w-full flex-wrap max-w-225 bg-white rounded-2xl overflow-hidden shadow-2xl h-150">
                <div className="w-[30%] p-4 background-gradient-primary relative flex items-center justify-center overflow-hidden">
                    <div className="absolute bg-[url('/asssets/Pattern.svg')] top-0 left-0 w-full h-full pointer-events-none">
                        <img
                            src="/assets/Pattern.svg"
                            alt=""
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="relative z-10 bg-white rounded-2xl p-8 shadow-xl w-50 flex flex-col items-center justify-center gap-6">
                        <div className="w-24 h-24 mb-4 flex items-center justify-center">
                            {vehicleData.makeCode ? (
                                <img
                                    src={`/assets/make/${vehicleData.makeCode}.svg`}
                                    alt={`${vehicleData.makeCode} ${t('logo')}`}
                                />
                            ) : null}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 text-center">
                            vehicleData.toString()
                        </h3>
                    </div>
                </div>

                {/* Right Side - Form Content */}
                <div className="w-[70%] h-full">
                    {isVerified === 'OTP_SUCCESS' ? (
                        <VerificationSuccess
                            title="OTP Verified Successfully!"
                            description="Let's complete your purchase, your selected plan is ready and waiting!"
                            onContinue={() => handleContinue('OTP_SUCCESS')}
                        />
                    ) : isVerified === 'WELCOME' ? (
                        <VerificationSuccess
                            title="Welcome Aboard, Mr. Charbel! "
                            description="Your account has been successfully created. You can now complete your insurance purchase and access your dashboard anytime!"
                            onContinue={() => handleContinue('WELCOME')}
                        />
                    ) : isVerified === 'PAYMENT_SUCCESS' ? (
                        <PaymentSuccess
                            email="test"
                            onContinue={() => handleContinue('PAYMENT_SUCCESS')}
                        />
                    ) : (
                        //
                        <div className="p-6 flex flex-col h-full">
                            <div className="mb-8">
                                <button
                                    onClick={handleBack}
                                    className="flex items-center text-secoondary-600 hover:text-secoondary -700 font-medium text-sm gap-2 transition-colors"
                                >
                                    <img src="/assets/icons/arrow-left-secondary.svg" />
                                    Back to Summary
                                </button>
                            </div>

                            <div className="mb-8 pl-1">
                                <h2 className="text-[28px] font-bold text-secondary-900 mb-3">
                                    {t('Just One More Step!')}
                                </h2>
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    {t(
                                        'Please enter the OTP we just sent to your registerd phone no. to complete your registration.'
                                    )}
                                    '
                                </p>
                            </div>

                            <form
                                onSubmit={handleSubmit}
                                className="flex flex-col h-screen gap-6 h-fill-ava"
                            >
                                <div className="space-y-2">
                                    <FormMobileNumberInput
                                        control={control}
                                        name="phoneNumber"
                                        label={t(
                                            'Please enter mobile number registered with your Iqama ID'
                                        )}
                                        countryCodeName="countryCode"
                                        countryOptions={countryOptions}
                                        placeholder="982 172 1828"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <FormOTPInput
                                        control={control}
                                        name="otp"
                                        length={6}
                                        label={t('Enter OTP')}
                                        inputClassName="w-12 h-12 flex-1 !text-lg !rounded-lg"
                                        containerClassName="!gap-3"
                                    />
                                </div>

                                <div className="mt-auto flex justify-end">
                                    <Button type="submit" color="primary">
                                        {t('Confirm & Get Insured')}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
