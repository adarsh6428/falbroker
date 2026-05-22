import React from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

const MainFooter: React.FC = () => {
    const { t, i18n } = useTranslation()
    const currentYear = new Date().getFullYear()
    const isArabic = i18n.language === 'ar' || i18n.language === 'ar-SA'
    const navigate = useNavigate()

    return (
        <footer className="mt-20 isolate relative overflow-hidden bg-[url('/assets/images/footer_bg_web.png')] bg-cover bg-center bg-no-repeat px-4 py-6 md:px-8 md:py-12 lg:p-16 ">
            <div className="max-w-7xl relative mx-auto">
                <div className="overflow-hidden rounded-[22px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
                    {/* CTA Section */}
                    <div className="flex flex-col items-start justify-between gap-6 bg-[#e9f2ff] px-6 py-8 sm:px-8 sm:py-10 md:flex-row md:items-center md:px-10 md:py-10">
                        <div className="flex-1">
                            <h3 className="m-0 font-semibold text-[28px] leading-[36px] tracking-normal align-middle text-[var(--color-blue-1000)]">
                                {t("Let's simplify your insurance journey")}
                            </h3>
                            <p className="mb-0  font-normal text-base leading-6 tracking-normal text-[var(--color-gray-600)]">
                                {t(
                                    'Compare plans and find the perfect policy for you'
                                )}
                            </p>
                        </div>

                        <button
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
                            {t('Choose SITR')}
                        </button>
                    </div>

                    {/* Help Section */}
                    <div className="grid grid-cols-1 gap-6 px-6 py-7 sm:grid-cols-3 sm:px-8 sm:py-8 md:px-10 md:py-8 rtl:text-right">
                        <div>
                            <h4 className="m-0 text-[20px] leading-[30px] font-semibold tracking-normal mb-1 color-[var(--color-footer-heading)]">
                                {t('Need Help?')}
                            </h4>
                            <a
                                className="block text-sm font-bold text-[#0066ff] no-underline transition-colors hover:text-[#0052cc] color-[var(--color-footer-heading)]"
                                href="tel:8001240405"
                            >
                                {t('Call us at')} 8001240405
                            </a>
                        </div>
                        <div>
                            <h4 className="m-0 text-[20px] leading-[30px] font-semibold tracking-normal mb-1 color-[var(--color-footer-heading)]">
                                {t('Virtual Assistance')}
                            </h4>
                            <a
                                className="mt-2 block text-sm font-bold text-[#0066ff] no-underline transition-colors hover:text-[#0052cc] color-[var(--color-footer-heading)]"
                                href="#virtual-assistance"
                            >
                                0112847900
                            </a>
                        </div>
                        <div>
                            <h4 className="m-0 text-[20px] leading-[30px] font-semibold tracking-normal mb-1 color-[var(--color-footer-heading)]">
                                {t('FAQ')}
                            </h4>
                            <a
                                className="mt-2 block text-sm font-bold text-[#0066ff] no-underline transition-colors hover:text-[#0052cc] color-[var(--color-footer-heading)]"
                                href="#faq"
                            >
                                {t('Get Your Answer')}
                            </a>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="mx-6 h-px bg-[#e5e7eb] sm:mx-8 md:mx-10" />

                    {/* Links Grid */}
                    <div className="grid grid-cols-1 gap-8 px-6 py-8 sm:px-8 md:grid-cols-2 md:px-10 lg:grid-cols-4">
                        <div className="flex flex-col gap-8 lg:contents">
                            <div>
                                <h5 className="text-[14px] leading-[20px] font-semibold tracking-[0] color-[var(--color-footer-text)]">
                                    {t('Product')}
                                </h5>
                                <a
                                    className="mb-3 text-[16px] leading-[24px] font-semibold tracking-[0] color-[var(--color-gray-600) text-[#475467] "
                                    href="#motor"
                                >
                                    {t('Motor Insurance')}
                                </a>
                            </div>

                            <div>
                                <h5 className="text-[14px] leading-[20px] font-semibold tracking-[0] color-[var(--color-footer-text)] mb-2">
                                    {t('About Us')}
                                </h5>
                                <a
                                    className="mb-2 block text-sm font-semibold text-[#475467] no-underline transition-colors "
                                    href="#who-we-are"
                                >
                                    {t('Who We Are')}
                                </a>
                                <a
                                    className="mb-2 block text-sm font-semibold text-[#475467] no-underline transition-colors"
                                    href="#management"
                                >
                                    {t('Management')}
                                </a>
                                <a
                                    className="mb-2 block text-sm font-semibold text-[#475467] no-underline transition-colors"
                                    href="#main-branch"
                                >
                                    {t('Main Branch')}
                                </a>
                                <span
                                    className="mb-2 block hover:cursor-pointer text-sm font-semibold text-[#475467] no-underline transition-colors"
                                    onClick={() =>
                                        navigate('/terms-and-conditions')
                                    }
                                >
                                    {t('Terms & Conditions')}
                                </span>
                                <span
                                    className="mb-2 block text-sm font-semibold text-[#475467] no-underline transition-colors hover:cursor-pointer"
                                    onClick={() => navigate('/privacy-policy')}
                                >
                                    {t('Privacy Policy')}
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-8 lg:contents">
                            <div>
                                <h5 className="text-[14px] leading-[20px] font-semibold tracking-[0] color-[var(--color-footer-text)] mb-2">
                                    {t('Information, Tools & Services')}
                                </h5>
                                <a
                                    className="mb-2 block text-sm font-semibold text-[#475467] no-underline transition-colors"
                                    href="#faqs"
                                >
                                    {t('FAQs')}
                                </a>
                                <a
                                    className="mb-2 block text-sm font-semibold text-[#475467] no-underline transition-colors"
                                    href="#eforms"
                                >
                                    {t('E-forms')}
                                </a>
                            </div>

                            <div>
                                <h5 className="text-[14px] leading-[20px] font-semibold tracking-[0] color-[var(--color-footer-text)] mb-2">
                                    {t('Resources')}
                                </h5>
                                <a
                                    className="mb-2 block text-sm font-semibold text-[#475467] no-underline transition-colors"
                                    href="#raise-complaints"
                                >
                                    {t('Raise Complaints to the IA')}
                                </a>
                                <a
                                    className="mb-2 block text-sm font-semibold text-[#475467] no-underline transition-colors"
                                    href="#najm"
                                >
                                    {t('Najm')}
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="mx-6 h-px bg-[#e5e7eb] sm:mx-8 md:mx-10" />

                    {/* Payments & Social */}
                    <div
                        className={`flex flex-col justify-between gap-4 px-6 py-6 sm:px-8 md:flex-row md:items-center md:px-10 ${isArabic ? 'flex-row-reverse' : ''}`}
                    >
                        <div
                            className={`flex flex-wrap items-center gap-4 md:gap-5 `}
                        >
                            <span
                                className="inline-flex items-center justify-center h-7"
                                aria-label="American Express"
                            >
                                <img
                                    src="..\assets\images\FooterPay.png"
                                    alt="Instagram Icon "
                                />
                            </span>
                        </div>

                        <div
                            className={`flex items-center gap-2 sm:gap-2.5 md:gap-3 `}
                        >
                            <a
                                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#101828] no-underline transition-colors hover:bg-[rgba(0,102,255,0.08)] hover:text-[#0066ff]"
                                href="#"
                            >
                                <img
                                    src="..\assets\icons\insta.png"
                                    alt="Instagram Icon "
                                />
                            </a>
                            <a
                                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#101828] no-underline transition-colors hover:bg-[rgba(0,102,255,0.08)] hover:text-[#0066ff]"
                                href="#"
                            >
                                <img
                                    src="..\assets\icons\linkedin.png"
                                    alt="Linkedin Icon "
                                />
                            </a>
                            <a
                                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#101828] no-underline transition-colors hover:bg-[rgba(0,102,255,0.08)] hover:text-[#0066ff]"
                                href="#"
                            >
                                <img
                                    src="..\assets\icons\xicon.png"
                                    alt="X Icon "
                                />
                            </a>
                            <a
                                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#101828] no-underline transition-colors hover:bg-[rgba(0,102,255,0.08)] hover:text-[#0066ff]"
                                href="#"
                            >
                                <img
                                    src="..\assets\icons\snap.png"
                                    alt="Snapchat Icon "
                                />
                            </a>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="mx-6 h-px bg-[#e5e7eb] sm:mx-8 md:mx-10" />

                    {/* Bottom */}
                    <div
                        className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12
                   pt-4 sm:pt-5 md:pt-6 lg:pt-7
                   pb-5 sm:pb-6 md:pb-7 lg:pb-8 xl:pb-10
                   flex justify-between gap-4 sm:gap-5 md:gap-6 lg:gap-8
                   max-md:flex-col 
                   font-normal text-xs leading-[18px] tracking-normal
                   "
                    >
                        <div className="max-w-[70ch]">
                            <p className="text-[16px] leading-[24px] font-semibold tracking-[0] text-[var(--color-gray-600)]">
                                ©{currentYear} {t('All rights reserved.')} –{' '}
                                {t('SITR Platform')}
                            </p>

                            <p className="text-[16px] leading-[24px] font-semibold tracking-[0] text-[var(--color-gray-600)]">
                                {t(
                                    'SITR is a product of FAL Insurance Brokerage, licensed and supervised by the Insurance Authority.'
                                )}
                            </p>

                            <p className="text-[16px] leading-[24px] font-semibold tracking-[0] text-[var(--color-gray-600)]">
                                {t('License Number: 2041/73/')}
                            </p>
                        </div>

                        <div className="flex gap-4 sm:gap-5 md:gap-6 lg:gap-8 font-bold text-xs sm:text-sm md:text-[0.85rem] lg:text-base 2xl:text-[1.1rem] max-md:flex-col max-md:gap-3 items-start lg:items-start">
                            <span
                                onClick={() => navigate('/privacy-policy')}
                                className="text-[16px] hover:cursor-pointer  leading-[24px] font-semibold tracking-[0] text-[var(--color-gray-600)]"
                            >
                                {t('Privacy Policy')}
                            </span>
                            <span
                                className="text-[16px] hover:cursor-pointer leading-[24px] font-semibold tracking-[0] text-[var(--color-gray-600)]"
                                onClick={() =>
                                    navigate('/terms-and-conditions')
                                }
                            >
                                {t('Terms & Conditions')}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default MainFooter
