import { zodResolver } from '@hookform/resolvers/zod'
import clsx from 'clsx'
import { useRef, useState } from 'react'
import { Controller, FormProvider, useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import Button from 'src/components/common/Button'
import { FormCheckbox } from 'src/components/common/Checkbox/Checkbox'
import { DateField } from 'src/components/common/DateField/DateField'
import Modal from 'src/components/common/Modal/Modal'
// v2 reCAPTCHA
// import ReCaptcha from 'src/components/common/Recaptcha/Recaptcha'
// v3 reCAPTCHA
import { useRecaptchaV3 } from 'src/components/common/Recaptcha/RecaptchaV3'
import Tooltip from 'src/components/common/Tooltip/Tooltip'
import { useGetCoveredJourney } from 'src/hooks/useGetCoveredJourney'
import { FormHijriCalendar } from '../../components/common/HijriGregorianCalendar'
import { FormMobileNumberInput } from '../../components/common/MobileNumberInput/MobileNumberInput'
import { FormTextField } from '../../components/common/TextField'
import DynamicOtpInput, { type DynamicOtpInputHandle } from './DynamicOtpInput'
import { getCoveredSchema, type GetCoveredFormValues } from './getCoveredSchema'
import Popover from './Popover'

//reCAPTCHA configuration based on environment
const environment = import.meta.env.VITE_ENV
let RECAPTCHA_V3_SITE_KEY: string
if (environment === 'local') {
    RECAPTCHA_V3_SITE_KEY = import.meta.env.VITE_RECAPTCHA_V3_SITE_KEY_LOCAL
}
if (environment === 'dev') {
    RECAPTCHA_V3_SITE_KEY = import.meta.env.VITE_RECAPTCHA_V3_SITE_KEY_DEV
}
if (environment === 'prod') {
    RECAPTCHA_V3_SITE_KEY = import.meta.env.VITE_RECAPTCHA_V3_SITE_KEY_PROD
}

const countryOptions = [
    { code: '+966', display: '+966' },
    { code: '+971', display: '+971' },
    { code: '+1', display: '+1' },
]

const GetCoveredForm = () => {
    // for vehicle model year date picker
    const currentYearCurrent = new Date().getFullYear()
    const minYearDate = new Date(1930, 0, 1)
    const maxYearDate = new Date(currentYearCurrent + 1, 11, 31)
    const [vehicleOption, setVehicleOption] = useState<string>('existing')
    const [popovertype, setPopovertype] = useState<string | null>(null)
    // v2 reCAPTCHA
    // const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false)
    const [otp, setOtp] = useState<string[]>(['', '', '', '', '', ''])
    const [otpError, setOtpError] = useState<string | null>(null)
    // const [captchaToken, setCaptchaToken] = useState<string | null>(null)
    // v3 reCAPTCHA - show OTP modal
    const [showOtpModal, setShowOtpModal] = useState(false)
    const otpRef = useRef<DynamicOtpInputHandle>(null)

    // v3 reCAPTCHA hook
    const { executeRecaptcha } = useRecaptchaV3(RECAPTCHA_V3_SITE_KEY)
    const { t } = useTranslation()
    const navigate = useNavigate()
    const methods = useForm<GetCoveredFormValues>({
        resolver: zodResolver(getCoveredSchema),
        defaultValues: {
            vehicleOption: 'existing',
            nationalId: '',
            dob: '',
            countryCode: '+966',
            mobile: '',
            customNumber: '',
            email: '',
            modelYear: undefined,
            sellerNationalId: '',
            sequenceNo: '',
            terms: false,
            promotional: false,
        },
        mode: 'onBlur',
    })

    const { journeyMutation } = useGetCoveredJourney()
    const { mutate, isPending } = journeyMutation

    const { handleSubmit, control, watch } = methods
    const isTermsChecked = watch('terms')

    // v2 reCAPTCHA handlers - commented out
    // const handleCaptchaSuccess = (token: string) => {
    //     setCaptchaToken(token)
    // }

    // const handleCaptchaExpired = () => {
    //     setCaptchaToken(null)
    // }

    // v3 reCAPTCHA - execute on form submit
    const onSubmit = (data: GetCoveredFormValues) => {
        mutate(
            {
                nationalId: data.nationalId,
                dob: data.dob,
                mobile: data.mobile,
                email: data.email,
                sequenceNo: data.sequenceNo,
                customNumber: data.customNumber,
                modelYear: data.modelYear
                    ? data.modelYear.toString()
                    : undefined,
                vehicleOption: data.vehicleOption,
            },
            {
                onSuccess: async () => {
                    // Execute reCAPTCHA v3 and get token
                    const recaptchaToken = await executeRecaptcha('submit_form')

                    if (!recaptchaToken) {
                        console.error('reCAPTCHA verification failed')
                        return
                    }
                    // v3 reCAPTCHA - directly show OTP modal (no captcha modal needed)
                    setShowOtpModal(true)
                },
                onError: (error) => {
                    console.error('Journey flow failed:', error)
                },
            }
        )
    }

    type PopoverItem = {
        title: string
        description: string
    }

    type PopoverKey = 'nationalId' | 'sequenceNo' | 'customNumber'

    const popoverData: Record<PopoverKey, PopoverItem> = {
        nationalId: {
            title: 'National ID No.',
            description:
                'National ID / Iqama No. is the 10 digit numbers issued by the government of Saudi Arabia. Please ensure the number is entered correctly to avoid delays in processing your request!',
        },
        sequenceNo: {
            title: 'Sequence No.',
            description:
                'The Sequence Number is a unique digit code assigned to the vehicle by the Saudi Traffic Authority (Muroor).',
        },
        customNumber: {
            title: 'Customs No.',
            description:
                'The Customs Number is a unique digit code assigned to the Vehicle by the Zakat, Tax, and Customs Authority.',
        },
    }

    function isPopoverKey(key: string): key is PopoverKey {
        return key in popoverData
    }

    return (
        <div>
            {popovertype && isPopoverKey(popovertype) && (
                <Popover
                    setPopovertype={setPopovertype}
                    title={popoverData[popovertype].title}
                    description={popoverData[popovertype].description}
                />
            )}
            <FormProvider {...methods}>
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="bg-white p-4 rounded-lg md:p-6 md:rounded-xl lg:p-8 lg:rounded-2xl shadow-md w-full flex flex-col gap-4 md:gap-5"
                >
                    <h2 className="font-poppins font-medium md:font-semibold text-[16px] leading-6 tracking-normal text-center md:text-[20px] md:leading-7 lg:text-[24px] lg:leading-8 text-black mb-2">
                        {t('Get Covered Now')}
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                        {/* National id */}
                        <div>
                            <FormTextField
                                control={control}
                                name="nationalId"
                                label={t('National ID / Iqama No.')}
                                placeholder={t('Enter Number')}
                                required
                                maxLength={10}
                                endIcon={{
                                    icon: <HelpCircle />,
                                    onClick: () => setPopovertype('nationalId'),
                                }}
                                onChange={(e, onChange) => {
                                    const value = e.target.value
                                    // Only allow numbers
                                    const numericValue = value.replace(
                                        /\D/g,
                                        ''
                                    )

                                    // If it's the first character, it must be 1 or 2
                                    if (
                                        numericValue.length > 0 &&
                                        !['1', '2'].includes(numericValue[0])
                                    ) {
                                        return
                                    }

                                    const prevValue =
                                        methods.getValues('nationalId')
                                    const prevFirstDigit = prevValue
                                        ? prevValue[0]
                                        : ''
                                    const currentFirstDigit = numericValue
                                        ? numericValue[0]
                                        : ''

                                    if (
                                        prevFirstDigit &&
                                        currentFirstDigit &&
                                        prevFirstDigit !== currentFirstDigit
                                    ) {
                                        methods.setValue('dob', '')
                                    }

                                    onChange(numericValue)
                                }}
                            />
                        </div>

                        {/* Date of Birth */}
                        <div>
                            <FormHijriCalendar
                                control={control}
                                name="dob"
                                label="Date of Birth"
                                required
                                nationalIdFieldName="nationalId"
                            />
                        </div>

                        {/* Mobile Number */}
                        <div>
                            <FormMobileNumberInput
                                control={control}
                                name="mobile"
                                label={t('Mobile Number')}
                                countryCodeName="countryCode"
                                countryOptions={countryOptions}
                                placeholder="5XXXXXXXX"
                                required
                                maxLength={9}
                                dropdownContainerClass="border-r-0 !w-[90px]"
                                dropdownSelectClass="!pr-3"
                                onChange={(e, onChange) => {
                                    const value = e.target.value
                                    // Allow only numbers
                                    const numericValue = value.replace(
                                        /\D/g,
                                        ''
                                    )

                                    // If it's the first character, it must be 5
                                    if (
                                        numericValue.length > 0 &&
                                        numericValue[0] !== '5'
                                    ) {
                                        return
                                    }

                                    onChange(numericValue)
                                }}
                                endIcon={{
                                    icon: (
                                        <Tooltip
                                            content={t('Enter the 9 Digits Saudi Mobile Number')}
                                            position="top"
                                        >
                                            <HelpCircle />
                                        </Tooltip>
                                    ),
                                }}
                            />
                        </div>

                        {/* Email ID */}
                        <FormTextField
                            control={control}
                            label={t('Email ID')}
                            placeholder={t('Enter Email')}
                            name="email"
                            onChange={(e, onChange) => {
                                const value = e.target.value
                                // Count @ occurrences
                                const atCount = (value.match(/@/g) || []).length
                                if (atCount > 1) return

                                // If @ exists, count dots after it
                                if (atCount === 1) {
                                    const parts = value.split('@')
                                    const domainPart = parts[1]
                                    const dotCount = (
                                        domainPart.match(/\./g) || []
                                    ).length
                                    if (dotCount > 2) return
                                }

                                onChange(value)
                            }}
                        />
                    </div>

                    {/* Vehicle Options */}
                    <div className=" p-1 lg:p-2 border border-gray-200 rounded-sm md:rounded-[6px] lg:rounded-md bg-gray-50 overflow-x-auto">
                        <div className="flex items-center justify-center gap-1 md:flex-row">
                            <button
                                type="button"
                                onClick={() => {
                                    setVehicleOption('existing')
                                    methods.setValue(
                                        'vehicleOption',
                                        'existing'
                                    )
                                }}
                                className={clsx(
                                    'w-full cursor-pointer text-sm md:text-base text-gray-500 font-normal whitespace-nowrap px-2 py-1 md:px-4 md:py-2 border md:border-2 rounded-sm md:rounded-[6px]',
                                    vehicleOption === 'existing'
                                        ? 'border-indigo-700 bg-indigo-50 text-indigo-700 font-medium'
                                        : 'border-gray-50'
                                )}
                            >
                                {t('Existing Vehicle')}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setVehicleOption('new')
                                    methods.setValue('vehicleOption', 'new')
                                }}
                                className={clsx(
                                    'w-full cursor-pointer text-sm md:text-base text-gray-500 font-normal whitespace-nowrap px-2 py-1 md:px-4 md:py-2 border md:border-2 rounded-sm md:rounded-[6px]',
                                    vehicleOption === 'new'
                                        ? 'border-indigo-700 bg-indigo-50 text-indigo-700 font-medium'
                                        : 'border-gray-50'
                                )}
                            >
                                {t('New Vehicle')}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setVehicleOption('transfer')
                                    methods.setValue(
                                        'vehicleOption',
                                        'transfer'
                                    )
                                }}
                                className={clsx(
                                    'w-full cursor-pointer text-sm md:text-base text-gray-500 font-normal whitespace-nowrap px-2 py-1 md:px-4 md:py-2 border md:border-2 rounded-sm md:rounded-[6px]',
                                    vehicleOption === 'transfer'
                                        ? 'border-indigo-700 bg-indigo-50 text-indigo-700 font-medium'
                                        : 'border-gray-50'
                                )}
                            >
                                {t('Ownership Transfer')}
                            </button>
                        </div>
                    </div>

                    <div className="flex items-start justify-start gap-3 ">
                        <div className="pt-1">
                            <InfoCircle />
                        </div>
                        <p className="text-sm md:text-base font-normal md:font-medium text-gray-600">
                            {vehicleOption == 'existing'
                                ? t(
                                    'For registered vehicles looking to renew insurance or find better coverage.'
                                )
                                : vehicleOption == 'new'
                                    ? t('Brand New Vehicle or Imported Vehicle')
                                    : t(
                                        'Transferring the Ownership of a Pre-Owned Vehicle'
                                    )}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                        {vehicleOption == 'existing' ? (
                            <FormTextField
                                name="sequenceNo"
                                control={control}
                                label={t('Sequence No.')}
                                placeholder={t('Enter Sequence No.')}
                                required
                                maxLength={9}
                                minLength={2}
                                onChange={(e, onChange) => {
                                    const value = e.target.value
                                    // Allow only numbers
                                    const numericValue = value.replace(
                                        /\D/g,
                                        ''
                                    )
                                    onChange(numericValue)
                                }}
                                endIcon={{
                                    icon: <HelpCircle />,
                                    onClick: () => setPopovertype('sequenceNo'),
                                }}
                            />
                        ) : vehicleOption == 'new' ? (
                            <>
                                <FormTextField
                                    name="customNumber"
                                    control={control}
                                    label={t('Custom No.')}
                                    required
                                    maxLength={15}
                                    onChange={(e, onChange) => {
                                        const value = e.target.value
                                        // Allow alphanumeric only
                                        const alphaNumericValue = value.replace(
                                            /[^a-zA-Z0-9]/g,
                                            ''
                                        )
                                        onChange(alphaNumericValue)
                                    }}
                                    endIcon={{
                                        icon: <HelpCircle />,
                                        onClick: () =>
                                            setPopovertype('customNumber'),
                                    }}
                                    placeholder={t('Enter Sequence No.')}
                                />
                                <Controller
                                    name="modelYear"
                                    control={control}
                                    render={({ field }) => (
                                        <DateField
                                            {...field}
                                            label={t('Model Year')}
                                            pickerType="year"
                                            required
                                            minDate={minYearDate}
                                            maxDate={maxYearDate}
                                        />
                                    )}
                                />
                            </>
                        ) : vehicleOption == 'transfer' ? (
                            <>
                                <FormTextField
                                    name="sequenceNo"
                                    control={control}
                                    label={t('Sequence No.')}
                                    placeholder={t('Enter Sequence No.')}
                                    required
                                    maxLength={9}
                                    minLength={2}
                                    onChange={(e, onChange) => {
                                        const value = e.target.value
                                        const numericValue = value.replace(
                                            /\D/g,
                                            ''
                                        )
                                        onChange(numericValue)
                                    }}
                                    endIcon={{
                                        icon: <HelpCircle />,
                                        onClick: () =>
                                            setPopovertype('sequenceNo'),
                                    }}
                                />
                                <FormTextField
                                    name="sellerNationalId"
                                    control={control}
                                    label={t('National ID/ Iqama no.')}
                                    placeholder={t('Enter National ID/ Iqama no.')}
                                    required
                                    maxLength={10}
                                    onChange={(e, onChange) => {
                                        const value = e.target.value
                                        const numericValue = value.replace(
                                            /\D/g,
                                            ''
                                        )

                                        if (
                                            numericValue.length > 0 &&
                                            !['1', '2'].includes(
                                                numericValue[0]
                                            )
                                        ) {
                                            return
                                        }

                                        onChange(numericValue)
                                    }}
                                    endIcon={{
                                        icon: <HelpCircle />,
                                        onClick: () =>
                                            setPopovertype('nationalId'),
                                    }}
                                />
                            </>
                        ) : null}
                    </div>

                    {/* Checkboxes */}
                    <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-3">
                            <FormCheckbox name="terms" control={control} />
                            <span>
                                {t(
                                    'By clicking here, you authorize SITR to access your personal and vehicle information for insurance purposes only and agree to our'
                                )}{' '}
                                <Link
                                    to={'/terms-and-conditions'}
                                    className="text-primary underline"
                                >
                                    {t('Terms & Conditions')}
                                </Link>{' '}
                                and{' '}
                                <Link
                                    to={'/privacy-policy'}
                                    className="text-primary underline"
                                >
                                    {t('Privacy Policy')}
                                </Link>
                                .
                            </span>
                        </div>
                        <div>
                            <FormCheckbox
                                name="promotional"
                                control={control}
                                label={t(
                                    'I agree to receive promotional messages and updates from SITR via email or SMS.'
                                )}
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <Button
                        type="submit"
                        variant="filled"
                        className="text-sm md:text-base lg:text-lg font-medium md:font-semibold"
                        disabled={isPending || !isTermsChecked}
                    >
                        {isPending ? t('Processing...') : t('Show Quotes')}
                    </Button>
                </form>
            </FormProvider>

            {/* v2 reCAPTCHA Modal - commented out */}
            {/* <Modal
                isOpen={isSuccessModalOpen}
                onClose={() => {
                    setIsSuccessModalOpen(false)
                }}
                isOutsideClickAllowed={false}
            >
                <div className="flex justify-center items-center p-10">
                    <ReCaptcha
                        siteKey={RECAPTCHA_SITE_KEY}
                        callback={handleCaptchaSuccess}
                        onExpired={handleCaptchaExpired}
                    />
                </div>
            </Modal> */}

            {/* OTP Verification Modal - v3 reCAPTCHA uses showOtpModal directly */}
            <Modal
                isOpen={showOtpModal}
                onClose={() => {
                    setShowOtpModal(false)
                    // setCaptchaToken(null)
                    otpRef.current?.reset()
                    setOtpError(null)
                }}
                width="600px"
                isOutsideClickAllowed={false}
            >
                <div className="flex flex-col gap-2 pt-8 px-6">
                    {/* Icon */}
                    <div className="w-12 h-12 border-gray-300 rounded-lg flex items-center justify-center">
                        <img src="/assets/images/alert-circle.png" />
                    </div>

                    {/* Title */}
                    <h2 className="text-2xl font-semibold text-indigo-900 mt-4">
                        {t('Please verify your identity!')}
                    </h2>

                    {/* Description */}
                    <p className="text-gray-600 text-base">
                        {t(
                            "We've sent a 6-digit OTP to your Iqama registered mobile number"
                        )}
                    </p>

                    {/* Phone Number Display */}
                    <div className="bg-gray-50 rounded-lg pt-4 pb-2 pl-2 flex items-start flex-col gap-4 mt-6 border border-gray-200">
                        <img
                            src="/assets/icons/phoneIcon.svg"
                            alt="phone icon"
                        />
                        <span className="text-gray-700 font-normal">
                            {t('Phone Number')}:{' '}
                            <span className="font-semibold text-gray-700 pl-1">
                                {methods.getValues('mobile') || '567657567'}
                            </span>
                        </span>
                    </div>

                    {/* OTP Input */}
                    <div className="flex flex-col gap-3 mt-3">
                        <label className="text-gray-700 font-semibold text-base">
                            {t('Enter OTP')}
                        </label>
                        <DynamicOtpInput
                            ref={otpRef}
                            otp={otp}
                            setOtp={(newOtp) => {
                                setOtp(newOtp)
                                if (otpError) setOtpError(null)
                            }}
                            error={otpError || undefined}
                        />
                    </div>
                </div>
                {/* for divider */}
                <div className="divider border border-gray-200 mt-12"></div>
                {/* Verify Button */}
                <div className="px-6">
                    <Button
                        className="bg-brand-600 w-full text-base font-semibold mt-6 mb-6"
                        onClick={() => {
                            const otpString = otp.join('')
                            if (otpString.length < 6) {
                                setOtpError(
                                    t('Uh Oh! The OTP you entered is invalid.')
                                )
                                return
                            }
                            // Handle OTP verification logic here
                            navigate('/insurance-info')
                        }}
                    >
                        {t('Verify and View Quotes')}
                    </Button>
                </div>
            </Modal>
        </div>
    )
}

export default GetCoveredForm

export const HelpCircle = () => {
    return (
        <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <g clipPath="url(#clip0_15136_1317)">
                <path
                    d="M6.06004 5.99998C6.21678 5.55442 6.52614 5.17872 6.93334 4.9394C7.34055 4.70009 7.8193 4.61261 8.28483 4.69245C8.75035 4.7723 9.17259 5.01433 9.47676 5.37567C9.78093 5.737 9.94741 6.19433 9.94671 6.66665C9.94671 7.99998 7.94671 8.66665 7.94671 8.66665M8.00004 11.3333H8.00671M14.6667 7.99998C14.6667 11.6819 11.6819 14.6666 8.00004 14.6666C4.31814 14.6666 1.33337 11.6819 1.33337 7.99998C1.33337 4.31808 4.31814 1.33331 8.00004 1.33331C11.6819 1.33331 14.6667 4.31808 14.6667 7.99998Z"
                    stroke="#A4A7AE"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </g>
            <defs>
                <clipPath id="clip0_15136_1317">
                    <rect width="16" height="16" fill="white" />
                </clipPath>
            </defs>
        </svg>
    )
}
export const InfoCircle = ({ stroke = '#535862' }: { stroke?: string }) => {
    return (
        <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <g clipPath="url(#clip0_14814_19378)">
                <path
                    d="M7.00033 9.33317V6.99984M7.00033 4.6665H7.00616M12.8337 6.99984C12.8337 10.2215 10.222 12.8332 7.00033 12.8332C3.77866 12.8332 1.16699 10.2215 1.16699 6.99984C1.16699 3.77818 3.77866 1.1665 7.00033 1.1665C10.222 1.1665 12.8337 3.77818 12.8337 6.99984Z"
                    stroke={stroke}
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </g>
            <defs>
                <clipPath id="clip0_14814_19378">
                    <rect width="14" height="14" fill="white" />
                </clipPath>
            </defs>
        </svg>
    )
}
