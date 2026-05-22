import { useTranslation } from 'react-i18next'
import SponserSlider from './SponserSlider'

export const AboutUs = () => {
    const { t } = useTranslation()
    return (
        <>
            <div className="w-full p-6 md:p-16 bg-[url('/assets/images/common-bg-header.svg')] bg-cover bg-center">
                <div className="rounded-2xl bg-white px-4 py-14 shadow-md">
                    <div className="container">
                        <div className="mx-auto max-w-2xl text-center mb-12">
                            <h1
                                className=" text-2xl lg:text-4xl xl:text-5xl font-regular text-indigo-900 text-wrap"
                                dangerouslySetInnerHTML={{
                                    __html: t(
                                        'Making motor insurance <span>faster</span>, <br/> simpler, and <span>more transparent</span>'
                                    ),
                                }}
                            ></h1>
                            <p className=" mt-4 text-sm xl:text-xl text-gray-500 font-normal max-w-180 mx-auto">
                                {t(
                                    'We are building smart, digital-first solutions that make insurance easy and seamless'
                                )}
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <img
                                src="/assets/images/about-banner-01.png"
                                className="rounded-xl"
                            />
                            <img
                                src="/assets/images/about-banner-02.png"
                                className="rounded-xl"
                            />
                            <img
                                src="/assets/images/about-banner-03.png"
                                className="rounded-xl"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* white-section */}
            <section className="container px-4 py-20 ">
                {/* How we started */}
                <div className="rounded-3xl bg-brand-25 p-6 md:p-12">
                    <div className="grid grid-cols-1 gap-10 justify-center md:grid-cols-2">
                        <div>
                            <h2 className=" text-2xl lg:text-xl xl:text-4xl font-semibold text-indigo-900">
                                {t('How we')}{' '}
                                <span className="text-gradient-blue">
                                    {t('started')}
                                </span>
                            </h2>

                            <div className="mt-4 space-y-2 text-sm md:text-lg leading-relaxed text-gray-600">
                                <p>
                                    {t('SITR began with a simple belief:')}{' '}
                                    <br />
                                    {t(
                                        'Insurance should be a modern, digital, and effortless experience for everyone. We built a fully intelligent platform that empowers customers to explore insurance options, compare them, and issue their policy with clarity, confidence, and just a few easy steps.'
                                    )}
                                </p>

                                <p>
                                    {t(
                                        'Today, SITR aspires to become a new benchmark in digital insurance powered by advanced technology, real-time data, and strategic partnerships with leading insurers across the Kingdom.'
                                    )}
                                </p>

                                <p>
                                    {t(
                                        'And our vision remains unchanged: to make insurance easier, smarter, and truly aligned with every client’s needs.'
                                    )}
                                </p>
                            </div>
                        </div>

                        {/* Image */}
                        <div className="overflow-hidden rounded-2xl">
                            <img
                                src="/assets/images/how-we-started.png"
                                alt="How we started"
                                className="w-auto object-cover"
                            />
                        </div>
                    </div>
                </div>

                {/* Meet our team */}
                <div className="text-center mt-20">
                    <h2 className="text-2xl lg:text-xl xl:text-4xl font-semibold text-primary-700">
                        {t('Meet our team')}
                    </h2>

                    <p className="mt-3  text-sm xl:text-xl text-gray-500">
                        {t(
                            'We believe in building a diverse, passionate team and a culture that'
                        )}
                        <br /> {t('empowers everyone to do their best.')}
                    </p>

                    {/* Team grid */}
                    {/* First row - 4 items */}
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-10 justify-items-center">
                        {TEAM.slice(0, 4).map((member) => (
                            <div key={member.name} className="text-center">
                                <div className="mx-auto flex h-30 w-30">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="h-full w-full object-cover"
                                    />
                                </div>

                                <p className="mt-2 text-lg font-medium text-gray-900">
                                    {t(member.name)}
                                </p>
                                <p className=" text-sm text-primary-700">
                                    {t(member.role)}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Second row - 3 items centered */}
                    <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10 justify-items-center">
                        {TEAM.slice(4).map((member) => (
                            <div key={member.name} className="text-center">
                                <div className="mx-auto flex h-30 w-30">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="h-full w-full object-cover"
                                    />
                                </div>

                                <p className="mt-2 text-lg font-medium text-gray-900">
                                    {t(member.name)}
                                </p>
                                <p className=" text-sm text-primary-700">
                                    {t(member.role)}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Pillars Section */}
            <section className="w-full bg-[url('/assets/images/our-pillar-bg.svg')] bg-cover bg-center bg-no-repeat">
                <div className="container px-16 py-20">
                    <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
                        {/* Left Column */}
                        <div className="flex flex-col ">
                            <h2 className="text-3xl lg:text-4xl font-semibold text-primary-700 mb-8">
                                {t('Our Pillars')}
                            </h2>
                        </div>

                        {/* Right Column - Cards */}
                        <div className="space-y-6">
                            {PILLARS.map((pillar) => (
                                <PillarCard key={pillar.id} pillar={pillar} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Authorized & Sponsors Section */}
            <SponserSlider />
        </>
    )
}

const TEAM = [
    {
        name: 'Raid Bakri',
        role: 'Chief Executive Officer',
        image: '/assets/icons/CEO.svg',
    },
    {
        name: 'Salem Alhabs',
        role: 'Chief Financial Officer',
        image: '/assets/icons/CFO.svg',
    },
    {
        name: 'Faizah Alfaifi',
        role: 'Human Resources Director',
        image: '/assets/icons/HR_director.svg',
    },
    {
        name: 'Sahar Habtar',
        role: 'Director of Client Care & Marketing',
        image: '/assets/icons/marketing_director.svg',
    },
    {
        name: 'Zyad Alhujaili',
        role: 'Chief Information Security Officer',
        image: '/assets/icons/CISO.svg',
    },
    {
        name: 'Abdulmajid Alghamdi',
        role: 'Compliance Director',
        image: '/assets/icons/compliance_director.svg',
    },
    {
        name: 'Marwan Alghdayah',
        role: 'Director of IT & Digital Business',
        image: '/assets/icons/IT_and_Business_director.svg',
    },
]

// Pillar Card Component
interface Pillar {
    id: number
    title: string
    description: string
    iconPath: string
}

const PillarCard = ({ pillar }: { pillar: Pillar }) => {
    const { t } = useTranslation()
    return (
        <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="flex gap-4">
                <div className="flex-shrink-0">
                    <img
                        src={pillar.iconPath}
                        alt={t(pillar.title)}
                        className="h-12 w-12"
                    />
                </div>
                <div>
                    <h3 className="text-2xl font-semibold text-gray-900">
                        {t(pillar.title)}
                    </h3>
                    <p className="mt-2 text-lg text-gray-500">
                        {t(pillar.description)}
                    </p>
                </div>
            </div>
        </div>
    )
}

const PILLARS: Pillar[] = [
    {
        id: 1,
        title: 'Client First',
        description:
            'Every feature, policy, and support touchpoint is built to simplify your journey and help you feel confident in your coverage.',
        iconPath: '/assets/icons/client.svg',
    },
    {
        id: 2,
        title: 'Tech at the Core',
        description:
            'We use modern infrastructure to make insurance quick, reliable, and easy to manage — on desktop or mobile.',
        iconPath: '/assets/icons/core.svg',
    },
    {
        id: 3,
        title: 'Saudi-Born, Saudi-Built.',
        description:
            'We are a Saudi platform built by Saudi talent — fully designed for our market. Every part of the experience is tailored to meet the needs of clients in Saudi Arabia.',
        iconPath: '/assets/icons/flag.svg',
    },
]
