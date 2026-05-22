import { useEffect, useState } from 'react'
import Button from '../common/Button/Button'
import { MobileNumberInput } from '../common/MobileNumberInput/MobileNumberInput'
import Modal from '../common/Modal'
import { TextField } from '../common/TextField/TextField'
import AuthOtpStep from './AuthOtpStep'

export type AuthTab = 'login' | 'register'

type AuthStep = 'auth' | 'otp'

export interface AuthModalProps {
    isOpen: boolean
    onClose: () => void
    defaultTab?: AuthTab
}

// Mock country options - replace with actual data from your app
const COUNTRY_OPTIONS = [
    { code: '+966', display: '+966' },
    { code: '+971', display: '+971' },
    { code: '+965', display: '+965' },
]

const AuthModal = ({
    isOpen,
    onClose,
    defaultTab = 'login',
}: AuthModalProps) => {
    const [activeTab, setActiveTab] = useState<AuthTab>(defaultTab)
    const [step, setStep] = useState<AuthStep>('auth')

    const loginImageSrc = '/assets/images/Home1.png'
    const registerImageSrc = '/assets/images/Home2.png'

    // Update active tab when defaultTab changes
    useEffect(() => {
        if (isOpen) {
            setActiveTab(defaultTab)
            setStep('auth')
        }
    }, [defaultTab, isOpen])

    const [loginData, setLoginData] = useState({
        nationalId: '',
        countryCode: '+966',
        phoneNumber: '',
    })
    const [registerData, setRegisterData] = useState({
        nationalId: '',
        email: '',
        countryCode: '+966',
        phoneNumber: '',
    })

    const [loginErrors, setLoginErrors] = useState({
        nationalId: '',
        phoneNumber: '',
    })

    const [registerErrors, setRegisterErrors] = useState({
        nationalId: '',
        email: '',
        phoneNumber: '',
    })

    const validateNationalId = (value: string) => {
        if (!value) return 'National ID is required'
        if (!/^\d{10}$/.test(value)) return 'National ID must be 10 digits'
        return ''
    }

    const validateMobile = (value: string) => {
        if (!value) return 'Mobile number is required'
        if (!/^5\d{8}$/.test(value)) {
            return 'Mobile number must start with 5 and be 9 digits'
        }
        return ''
    }

    const validateEmail = (value: string) => {
        if (!value) return 'Email is required'
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            return 'Enter a valid email'
        }
        return ''
    }

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault()

        const nationalIdError = validateNationalId(loginData.nationalId)
        const phoneNumberError = validateMobile(loginData.phoneNumber)
        setLoginErrors({
            nationalId: nationalIdError,
            phoneNumber: phoneNumberError,
        })

        if (nationalIdError || phoneNumberError) return

        console.log('Login:', loginData)
        // Add your login logic here
    }

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault()

        const nationalIdError = validateNationalId(registerData.nationalId)
        const emailError = validateEmail(registerData.email)
        const phoneNumberError = validateMobile(registerData.phoneNumber)
        setRegisterErrors({
            nationalId: nationalIdError,
            email: emailError,
            phoneNumber: phoneNumberError,
        })

        if (nationalIdError || emailError || phoneNumberError) return

        console.log('Register:', registerData)
        setStep('otp')
        // Add your registration logic here
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} width="860px" maxWidth="95vw">
            <div className="relative flex w-full flex-col md:flex-row rounded-large">
                <button
                    className="absolute top-4 right-4 bg-transparent border-none cursor-pointer p-2 text-gray-500 hover:text-gray-900 transition-colors flex items-center justify-center z-10"
                    onClick={onClose}
                    aria-label="Close"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-6 h-6"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 18L18 6M6 6l12 12"
                        />
                    </svg>
                </button>

                <div className="w-full md:w-1/2">
                    <img
                        src={
                            activeTab === 'login'
                                ? loginImageSrc
                                : registerImageSrc
                        }
                        alt={activeTab === 'login' ? 'Login' : 'Register'}
                        className="w-full h-[420px] lg:h-[630px] object-cover  md:rounded-tl-xl md:rounded-bl-xl md:rounded-tr-none md:rounded-br-none md:h-[700px]"
                    />
                </div>

                <div className="w-full md:w-1/2 px-4 py-6 sm:px-6 sm:py-8 md:px-10 md:py-10">
                    {
                        <div className="px-0 mt-4">
                            <div className="flex overflow-x-auto sm:grid sm:grid-cols-2 py-1 gap-2 px-1 border border-gray-200 rounded-md scrollbar-hide no-scrollbar">
                                <button
                                    type="button"
                                    className={`flex-1 px-4 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-base font-medium rounded-lg border-2 transition-all ${
                                        activeTab === 'login'
                                            ? 'border-blue-600 text-blue-600 bg-blue-50'
                                            : 'border-gray-200 text-gray-600 bg-transparent hover:border-blue-600'
                                    }`}
                                    onClick={() => setActiveTab('login')}
                                >
                                    Log In
                                </button>
                                <button
                                    type="button"
                                    className={`flex-1 px-4 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-base font-medium rounded-lg border-2 transition-all ${
                                        activeTab === 'register'
                                            ? 'border-blue-600 text-blue-600 bg-blue-50'
                                            : 'border-gray-200 text-gray-600 bg-transparent hover:border-blue-600'
                                    }`}
                                    onClick={() => setActiveTab('register')}
                                >
                                    Register
                                </button>
                            </div>
                        </div>
                    }

                    {step === 'otp' ? (
                        <AuthOtpStep
                            phoneNumber={registerData.phoneNumber}
                            submitLabel="Log In"
                            onBack={() => setStep('auth')}
                            onSubmit={(otp) => {
                                console.log('OTP Submitted:', {
                                    ...registerData,
                                    otp,
                                })
                                onClose()
                            }}
                            onResend={() => {
                                console.log('Resend OTP:', {
                                    countryCode: registerData.countryCode,
                                    phoneNumber: registerData.phoneNumber,
                                })
                            }}
                        />
                    ) : activeTab === 'login' ? (
                        <form
                            onSubmit={handleLogin}
                            className="flex flex-col gap-5"
                        >
                            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 text-center m-0">
                                Log in to your account
                            </h2>
                            <p className="text-sm text-gray-600 text-center m-0 -mt-2">
                                Welcome back! Please enter your details.
                            </p>

                            <TextField
                                label="National ID / Iqama No."
                                required
                                placeholder="Enter National ID"
                                value={loginData.nationalId}
                                error={loginErrors.nationalId}
                                onChange={(e) => {
                                    const digitsOnly = e.target.value
                                        .replace(/\D/g, '')
                                        .slice(0, 10)
                                    setLoginData({
                                        ...loginData,
                                        nationalId: digitsOnly,
                                    })
                                    if (loginErrors.nationalId) {
                                        setLoginErrors({
                                            ...loginErrors,
                                            nationalId: '',
                                        })
                                    }
                                }}
                                endIcon={{
                                    icon: (
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth={1.5}
                                            stroke="currentColor"
                                            className="w-5 h-5"
                                        >
                                            <circle cx="12" cy="12" r="9" />
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M12 8v4m0 4h.01"
                                            />
                                        </svg>
                                    ),
                                    ariaLabel: 'Help',
                                }}
                            />

                            <MobileNumberInput
                                label="Mobile Number"
                                required
                                countryCode={loginData.countryCode}
                                phoneNumber={loginData.phoneNumber}
                                error={loginErrors.phoneNumber}
                                onCountryCodeChange={(code) =>
                                    setLoginData({
                                        ...loginData,
                                        countryCode: code,
                                    })
                                }
                                onPhoneNumberChange={(number) => {
                                    const digitsOnly = number.replace(/\D/g, '')
                                    const trimmed = digitsOnly.slice(0, 9)
                                    setLoginData({
                                        ...loginData,
                                        phoneNumber: trimmed,
                                    })
                                    if (loginErrors.phoneNumber) {
                                        setLoginErrors({
                                            ...loginErrors,
                                            phoneNumber: '',
                                        })
                                    }
                                }}
                                countryOptions={COUNTRY_OPTIONS}
                                placeholder="5XXXXXXXX"
                            />

                            <Button
                                type="submit"
                                variant="filled"
                                color="primary"
                                fullWidth
                                size="large"
                            >
                                Log In
                            </Button>
                        </form>
                    ) : (
                        <form
                            onSubmit={handleRegister}
                            className="flex flex-col gap-5"
                        >
                            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 text-center m-0">
                                Register your new account
                            </h2>

                            <TextField
                                label="National ID / Iqama No."
                                required
                                placeholder="Enter National ID"
                                value={registerData.nationalId}
                                error={registerErrors.nationalId}
                                onChange={(e) => {
                                    const digitsOnly = e.target.value
                                        .replace(/\D/g, '')
                                        .slice(0, 10)
                                    setRegisterData({
                                        ...registerData,
                                        nationalId: digitsOnly,
                                    })
                                    if (registerErrors.nationalId) {
                                        setRegisterErrors({
                                            ...registerErrors,
                                            nationalId: '',
                                        })
                                    }
                                }}
                                endIcon={{
                                    icon: (
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            strokeWidth={1.5}
                                            stroke="currentColor"
                                            className="w-5 h-5"
                                        >
                                            <circle cx="12" cy="12" r="9" />
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                d="M12 8v4m0 4h.01"
                                            />
                                        </svg>
                                    ),
                                    ariaLabel: 'Help',
                                }}
                            />

                            <TextField
                                label="Email Id"
                                type="email"
                                required
                                placeholder="Enter your email id"
                                value={registerData.email}
                                error={registerErrors.email}
                                onChange={(e) => {
                                    setRegisterData({
                                        ...registerData,
                                        email: e.target.value,
                                    })
                                    if (registerErrors.email) {
                                        setRegisterErrors({
                                            ...registerErrors,
                                            email: '',
                                        })
                                    }
                                }}
                            />

                            <MobileNumberInput
                                label="Mobile Number"
                                required
                                countryCode={registerData.countryCode}
                                phoneNumber={registerData.phoneNumber}
                                error={registerErrors.phoneNumber}
                                onCountryCodeChange={(code) =>
                                    setRegisterData({
                                        ...registerData,
                                        countryCode: code,
                                    })
                                }
                                onPhoneNumberChange={(number) => {
                                    const digitsOnly = number.replace(/\D/g, '')
                                    const trimmed = digitsOnly.slice(0, 9)
                                    setRegisterData({
                                        ...registerData,
                                        phoneNumber: trimmed,
                                    })
                                    if (registerErrors.phoneNumber) {
                                        setRegisterErrors({
                                            ...registerErrors,
                                            phoneNumber: '',
                                        })
                                    }
                                }}
                                countryOptions={COUNTRY_OPTIONS}
                                placeholder="5XXXXXXXX"
                            />

                            <Button
                                type="submit"
                                variant="filled"
                                color="primary"
                                fullWidth
                                size="large"
                            >
                                Create Account
                            </Button>
                        </form>
                    )}
                    <p className="text-center text-sm text-gray-600 m-0 ">
                        Need help with signing up?{' '}
                        <a
                            href="#"
                            className="text-blue-600 no-underline font-medium hover:underline"
                        >
                            Contact Us
                        </a>
                    </p>
                </div>
            </div>
        </Modal>
    )
}

export default AuthModal
