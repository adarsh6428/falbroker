import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'
import { ExitJourneyModal } from 'src/components/common/ExitJourneyModal'
import { routeConfigs } from 'src/constants/routeConfigs'
import type { RouteConfig } from 'src/types/routeConfig'
import Button from '../components/common/Button/Button'
import AuthModal from '../components/shared/AuthModal'
import { GlobalStore } from '../store/GlobalStore'
import { JourneyStore } from '../store/JourneyStore'

const MainHeader: React.FC = () => {
    const { t, i18n } = useTranslation()
    const navigate = useNavigate()
    const location = useLocation()
    const { setLanguageUpdate } = GlobalStore()
    const { resetJourneyData } = JourneyStore()
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isHidden, setIsHidden] = useState(false)
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
    const [isExitModalOpen, setIsExitModalOpen] = useState(false)
    const [isDropdownForceClosed, setIsDropdownForceClosed] = useState(false)
    const [authTab, setAuthTab] = useState<'login' | 'register'>('login')
    const [activeRouteConfig, setActiveRouteConfig] =
        useState<RouteConfig | null>(null)
    const lastScrollYRef = useRef(0)
    const dropdownRef = useRef<HTMLLIElement>(null)

    const handleLoginClick = () => {
        setAuthTab('login')
        setIsAuthModalOpen(true)
    }

    const handleLogoClick = () => {
        const config = routeConfigs.find(
            (c) => c?.routeKey === location?.pathname
        )

        if (config) {
            setActiveRouteConfig(config)
            setIsExitModalOpen(true)
        } else if (location.pathname === '/') {
            // Already on homepage, scroll to GetCovered section
            const section = document.getElementById('get-covered-section')
            if (section) {
                section.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
        } else {
            // Default behavior for other routes not in config
            navigate('/')
        }
    }

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen)
    }

    const products = [
        {
            name: 'Motor Insurance',
            icon: <img src="../../assets/icons/motor.svg" className="w-5 h-5 text-primary-600" alt="" />,
            description: "Protect vehicles on every journey.",
            isComingSoon: false
        },
        {
            name: 'Medical SME',
            icon: <img src="../../assets/icons/medicalSme.svg" className="w-5 h-5 text-primary-600" alt="" />,
            description: "Simple health cover for growing teams.",
            isComingSoon: true
        },
        {
            name: 'Medical Malpractice',
            icon: <img src="../../assets/icons/medicalMalpractice.svg" className="w-5 h-5 text-primary-600" alt="" />,
            description: "Protect medical professionals from liability.",
            isComingSoon: true
        },
        {
            name: 'Travel',
            icon: <img src="../../assets/icons/travel.svg" className="w-5 h-5 text-primary-600" alt="" />,
            description: "Stay covered wherever you go.",
            isComingSoon: true
        },
    ]

    useEffect(() => {
        lastScrollYRef.current = window.scrollY || 0

        const onScroll = () => {
            if (isMobileMenuOpen) return

            const currentY = window.scrollY || 0
            const lastY = lastScrollYRef.current
            const delta = currentY - lastY

            if (Math.abs(delta) < 8) return

            if (currentY <= 0) {
                setIsHidden(false)
            } else if (delta > 0) {
                setIsHidden(true)
            } else {
                setIsHidden(false)
            }

            lastScrollYRef.current = currentY
        }

        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [isMobileMenuOpen])

    return (
        <header
            className={`
    bg-white
     sticky border-b border-gray-200 top-0 z-30
    transition-transform duration-220
    will-change-transform
    ${isHidden ? '-translate-y-[110%]' : 'translate-y-0'}
  `}
        >
            <div
                className="max-w-7xl py-4 mx-auto  flex justify-between items-center
                  px-8 lg:px-6 xl:px-8 2xl:px-0 "
            >
                <div
                    className="flex items-center cursor-pointer"
                    onClick={handleLogoClick}
                >
                    <img src="/assets/images/logo.png" />
                </div>

                <button
                    onClick={toggleMobileMenu}
                    className="max-md:flex hidden flex-col p-2"
                >
                    <span className="w-6.25 h-0.75 bg-gray-700 my-0.75" />
                    <span className="w-6.25 h-0.75 bg-gray-700 my-0.75" />
                    <span className="w-6.25 h-0.75 bg-gray-700 my-0.75" />
                </button>

                {/* Navigation */}
                <nav
                    className={`
        flex items-center gap-4
        max-md:fixed max-md:top-17.5
        max-md:-left-full max-md:w-full
        max-md:h-[calc(100vh-70px)]
        max-md:bg-white max-md:flex-col
        max-md:p-8 max-md:gap-8
        max-md:transition-all max-md:duration-300
        max-md:shadow-[0_4px_12px_rgba(0,0,0,0.1)]
        ${isMobileMenuOpen ? 'max-md:left-0' : ''}
      `}
                >
                    <ul className="flex items-center gap-8 max-md:flex-col max-md:items-start">
                        <li>
                            <a
                                className="text-sm font-medium text-gray-700 hover:cursor-pointer transition-colors"
                                onClick={() => navigate('/about-us')}
                            >
                                {t('About Us')}
                            </a>
                        </li>

                        <li
                            ref={dropdownRef}
                            className="group relative flex items-center gap-[0.3rem] cursor-pointer"
                            onMouseLeave={() => setIsDropdownForceClosed(false)}
                        >
                            <a className="text-sm font-medium text-gray-700 hover:cursor-pointer transition-colors">
                                {t('Our Products')}
                            </a>
                            <svg
                                className="ml-[0.2rem] transition-transform duration-200 group-hover:rotate-180"
                                width="12"
                                height="8"
                            >
                                <path
                                    d="M1 1L6 6L11 1"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    fill="none"
                                />
                            </svg>

                            {/* Dropdown Menu */}
                            <div
                                className={`absolute top-full left-[-100px] mt-2 w-[420px] bg-white border border-gray-100 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] overflow-hidden z-50 transition-all duration-200 p-2 opacity-0 -translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto ${isDropdownForceClosed ? '!opacity-0 !pointer-events-none' : ''}`}
                            >
                                    {/* Invisible bridge to prevent closing when moving mouse from link to menu */}
                                    <div className="absolute -top-3 left-0 right-0 h-4 bg-transparent" />
                                    
                                    {products.map((product) => (
                                        <div
                                            key={product.name}
                                            className="group flex items-start gap-4 px-4 py-4 rounded-lg hover:bg-gray-50 transition-all duration-200 cursor-pointer"
                                            onClick={() => {
                                                setIsDropdownForceClosed(true)
                                                if (!product.isComingSoon) {
                                                    if (product.name === 'Motor Insurance') {
                                                        handleLogoClick()
                                                    }
                                                }
                                            }}
                                        >
                                            <div className="shrink-0 w-12 h-12 flex items-center justify-center bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                                                {product.icon}
                                            </div>
                                            <div className="flex flex-col gap-0.5">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[15px] font-bold text-gray-900">
                                                        {t(product.name)}
                                                    </span>
                                                    {product.isComingSoon && (
                                                        <span className="px-2 py-0.5 text-[10px] font-medium text-green-600 bg-green-50 border border-green-100 rounded-full leading-tight">
                                                            {t('Coming Soon')}
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-sm text-gray-500 line-clamp-1">
                                                    {t(product.description)}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                        </li>

                        <li>
                            <a
                                className="text-sm font-medium text-gray-700  transition-colors hover:cursor-pointer"
                                onClick={() => navigate('/contact-us')}
                            >
                                {t('Contact Us')}
                            </a>
                        </li>
                    </ul>

                    {/* Language Switcher */}
                    <div className="flex  p-1.5 border border-gray-200 bg-gray-25 rounded-lg">
                        <Button
                            variant={
                                i18n.language === 'en' ? 'outlined' : 'text'
                            }
                            color={
                                i18n.language === 'en' ? 'secondary' : 'gray'
                            }
                            onClick={() => {
                                i18n.changeLanguage('en')
                                setLanguageUpdate('en')
                            }}
                            className="max-md:flex-1 font-semibold"
                        >
                            English
                        </Button>

                        <Button
                            variant={
                                i18n.language === 'ar-SA' ? 'outlined' : 'text'
                            }
                            color={
                                i18n.language === 'ar-SA' ? 'secondary' : 'gray'
                            }
                            onClick={() => {
                                i18n.changeLanguage('ar-SA')
                                setLanguageUpdate('ar-SA')
                            }}
                            className="max-md:flex-1 font-semibold"
                        >
                            العربية
                        </Button>
                    </div>

                    {/* Login Button */}
                    <button
                        onClick={() => handleLoginClick()}
                        className="
          bg-(--color-primary)
          hover:bg-primary-700
          text-(--color-primary-foreground)
          px-6 py-3 rounded-md
          font-semibold text-sm
          transition-colors
          max-md:w-full
        "
                    >
                        {t('Log-In / Sign-Up')}
                    </button>
                </nav>
            </div>

            {/* Auth Modal */}
            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
                defaultTab={authTab}
            />

            {/* Exit Journey Modal */}
            <ExitJourneyModal
                title={activeRouteConfig?.title || 'Are you sure?'}
                message={
                    activeRouteConfig?.message ||
                    "Dear user, we're sorry to see you leave. You're just one step away from generating your quotation. Hence, we kindly recommend continuing your journey. Else, you will lose the progress you've already made"
                }
                exitText="EXIT JOURNEY"
                continueText="CONTINUE JOURNEY"
                isOpen={isExitModalOpen}
                onClose={() => setIsExitModalOpen(false)}
                onExit={() => {
                    setIsExitModalOpen(false)
                    const targetRoute = activeRouteConfig?.navigateRoute || '/'

                    // Reset store
                    resetJourneyData()
                    navigate(targetRoute)

                    if (targetRoute === '/') {
                        setTimeout(() => {
                            const section = document.getElementById(
                                'get-covered-section'
                            )
                            if (section) {
                                section.scrollIntoView({
                                    behavior: 'smooth',
                                    block: 'start',
                                })
                            }
                        }, 100)
                    }
                }}
            />
        </header>
    )
}

export default MainHeader
