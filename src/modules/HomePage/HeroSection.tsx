import React from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import Button from '../../components/common/Button'
import '../../styles/HeroSection.css'

const HeroSection: React.FC = () => {
    const { t, i18n } = useTranslation()
    const isRTL = i18n.dir() === 'rtl'

    return (
        <section className="px-4 py-6 md:px-8 md:py-12 lg:p-16 bg-[url('/assets/images/footer_bg_web.png')] bg-cover bg-center bg-no-repeat">
            <div className="max-w-7xl mx-auto bg-white rounded-xl md:rounded-[20px] lg:rounded-2xl px-4 py-6 md:px-6 md:py-10 lg:p-14 flex flex-col gap-6 md:gap-7 lg:gap-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-10 lg:gap-20 pb-0 md:pb-8 lg:pb-10">
                    {/* title and text section */}
                    <div>
                        <p
                            className={`
  font-semibold text-sm leading-[20px]
  md:font-medium md:text-[17px] md:leading-6.25
  lg:text-[20px] lg:leading-7.5
  tracking-normal
  align-middle
  text-indigo-900
  text-center ${isRTL ? 'md:text-right' : 'md:text-left'}
`}
                        >
                            {t('Insurance, the way it should be.')}
                        </p>
                        <div className="flex justify-center md:justify-start gap-1 flex-wrap mt-1 mb-4 md:mt-2 ">
                            <div>
                                <span
                                    className="text-indigo-900 font-poppins
  font-normal md:font-medium
  text-[28px] leading-9 tracking-normal
  md:text-[42px] md:leading-12.5 md:tracking-[-0.01em]
  lg:text-[56px] lg:leading-16 lg:tracking-[-0.02em]
  text-center w-fit mr-1 md:mr-2 lg:mr-3 "
                                >
                                    {t('Insure')}
                                </span>
                                <span
                                    className="text-brand-500 font-poppins
  font-normal md:font-medium
  text-[28px] leading-9 tracking-normal
  md:text-[42px] md:leading-12.5 md:tracking-[-0.01em]
  lg:text-[56px] lg:leading-16 lg:tracking-[-0.02em]
  text-center w-fit mr-1 md:mr-2 lg:mr-3"
                                >
                                    {t('Effortlessly')}
                                </span>
                            </div>
                            <div>
                                <span
                                    className="text-indigo-900 font-poppins
  font-normal md:font-medium
  text-[28px] leading-9 tracking-normal
  md:text-[42px] md:leading-12.5 md:tracking-[-0.01em]
  lg:text-[56px] lg:leading-16 lg:tracking-[-0.02em]
  text-center w-fit mr-1 md:mr-2 lg:mr-3"
                                >
                                    {t('Live')}
                                </span>
                                <span
                                    className="text-brand-500 font-poppins
  font-normal md:font-medium
  text-[28px] leading-9 tracking-normal
  md:text-[42px] md:leading-12.5 md:tracking-[-0.01em]
  lg:text-[56px] lg:leading-16 lg:tracking-[-0.02em]
  text-center w-fit mr-1 md:mr-2 lg:mr-3"
                                >
                                    {t('Confidently')}
                                </span>
                            </div>
                        </div>
                        <p
                            className={`
  font-poppins
  font-normal
  text-[14px] leading-5
  md:text-[17px] md:leading-6.25
  lg:text-[20px] lg:leading-7.5
  tracking-normal
  align-middle
  text-center ${isRTL ? 'md:text-right' : 'md:text-left'}
  text-gray-600
  mb-4 md:mb-6 lg:mb-10
`}
                        >
                            {t(
                                'Simplify your insurance journey. Compare plans and find the perfect policy for you'
                            )}
                        </p>
                        <Link
                            to="#get-covered-section"
                            onClick={(e) => {
                                e.preventDefault()
                                document
                                    .getElementById('get-covered-section')
                                    ?.scrollIntoView({
                                        behavior: 'smooth',
                                        block: 'start',
                                    })
                            }}
                        >
                            <Button
                                variant="filled"
                                className="bg-brand-600 w-full md:w-fit"
                                size="large"
                            >
                                {t('Get Covered Now')}
                            </Button>
                        </Link>
                    </div>

                    {/* Image section */}
                    <div className="flex justify-center items-center gap-2 md:gap-3 lg:gap-4 w-full">
                        <div>
                            <img
                                src="assets/images/Home1.png"
                                alt="Image1"
                                className="shrink-0"
                            />
                        </div>
                        <div className="flex flex-col justify-center items-center gap-2 md:gap-3 lg:gap-4">
                            <img
                                src="assets/images/Home2.png"
                                alt="Image2"
                                className="shrink-0"
                            />
                            <img
                                src="assets/images/Home3.png"
                                alt="Image3"
                                className="shrink-0"
                            />
                        </div>
                    </div>
                </div>

                {/* Partner Logos Section - Fixed first logo + sliding marquee */}
                <div className="bg-white w-full flex flex-col md:flex-row items-center gap-4 md:gap-0">
                    {/* Fixed: Authorised By Insurance Authority */}
                    <div className="flex items-center gap-3 md:gap-4 shrink-0 w-full md:w-auto justify-center md:justify-start md:mr-8 lg:mr-10">
                        {/* Insurance Authority Logo */}
                        <img
                            src="assets/images/partner-ia.png"
                            alt="Insurance Authority"
                            className="h-8 md:h-12 w-auto object-contain"
                        />
                        {/* Text */}
                        <div className="flex flex-col gap-0 justify-center items-center md:items-start">
                            <span className="font-poppins text-xs md:text-sm font-normal leading-normal text-gray-600">
                                {t('Authorised by')}
                            </span>
                            <span className="font-poppins text-sm md:text-base whitespace-nowrap text-gray-700 font-semibold leading-normal">
                                {t('Insurance Authority')}
                            </span>
                        </div>
                    </div>

                    {/* Sliding Marquee: Partner Logos */}
                    <div className="flex-1 overflow-hidden w-full md:w-auto">
                        <div
                            className={`flex items-center gap-6 lg:gap-8 w-max
                                ${isRTL ? 'animate-marquee-rtl' : 'animate-marquee-ltr'}
                            `}
                        >
                            {/* First set of logos */}
                            <img
                                src="assets/images/partner-gulf.png"
                                alt="Gulf Union"
                                className="h-8 md:h-10 lg:h-12.5 w-auto object-contain shrink-0"
                            />
                            <img
                                src="assets/images/partner-malath.png"
                                alt="Malath"
                                className="h-8 md:h-10 lg:h-12.5 w-auto object-contain shrink-0"
                            />
                            <img
                                src="assets/images/partner-arabia.png"
                                alt="Arabia Insurance"
                                className="h-8 md:h-10 lg:h-12.5 w-auto object-contain shrink-0"
                            />
                            <img
                                src="assets/images/partner-walaa.png"
                                alt="Walaa"
                                className="h-8 md:h-10 lg:h-12.5 w-auto object-contain shrink-0"
                            />
                            <img
                                src="assets/images/partner-shield.png"
                                alt="Arabian Shield"
                                className="h-8 md:h-10 lg:h-12.5 w-auto object-contain shrink-0"
                            />
                            {/* Duplicate set for seamless loop */}
                            <img
                                src="assets/images/partner-gulf.png"
                                alt="Gulf Union"
                                className="h-8 md:h-10 lg:h-12.5 w-auto object-contain shrink-0"
                            />
                            <img
                                src="assets/images/partner-malath.png"
                                alt="Malath"
                                className="h-8 md:h-10 lg:h-12.5 w-auto object-contain shrink-0"
                            />
                            <img
                                src="assets/images/partner-arabia.png"
                                alt="Arabia Insurance"
                                className="h-8 md:h-10 lg:h-12.5 w-auto object-contain shrink-0"
                            />
                            <img
                                src="assets/images/partner-walaa.png"
                                alt="Walaa"
                                className="h-8 md:h-10 lg:h-12.5 w-auto object-contain shrink-0"
                            />
                            <img
                                src="assets/images/partner-shield.png"
                                alt="Arabian Shield"
                                className="h-8 md:h-10 lg:h-12.5 w-auto object-contain shrink-0"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroSection
