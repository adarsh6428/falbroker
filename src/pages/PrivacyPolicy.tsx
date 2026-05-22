import PageBanner from './PageBanner'

export const PrivacyPolicy = () => {
    return (
        <>
            <PageBanner
                title="Privacy Policy"
                subtitle="Last updated - January 20th, 2025"
            />
            <div className="w-full   text-gray-500">
                <div className="container  py-16">
                    <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
                        {sections.map((item) => (
                            <div
                                key={item.title}
                                className="flex flex-col gap-4"
                            >
                                <img
                                    src="/assets/icons/fourDotIcon.svg"
                                    alt="Back"
                                    className="h-12 w-12"
                                />

                                {/* Title */}
                                <h3 className="text-2xl font-semibold text-gray-900">
                                    {item.title}
                                </h3>

                                {/* Description */}
                                <div>
                                    <p className=" text-base leading-relaxed text-gray-600">
                                        {item.description}
                                    </p>
                                    {item.contactEmail && (
                                        <div>
                                            <p className="text-sm leading-relaxed text-gray-600">
                                                1. Email: {item.contactEmail}
                                            </p>
                                            <p className="text-sm leading-relaxed text-gray-600">
                                                2. Toll Free Number:{' '}
                                                <strong>
                                                    {item.contactNumber}
                                                </strong>
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}

const sections = [
    {
        title: 'Information We Collect',
        description:
            'We collect personal data necessary to provide motor insurance services in Saudi Arabia. This may include your full name, National ID/Iqama, contact details, vehicle information, and payment details.',
    },
    {
        title: 'How We Use Your Information',
        description:
            'Your information is used only for legitimate business purposes, such as issuing policies, processing claims, verifying your identity, and complying with Insurance Authority (IA) and Saudi data protection regulations.',
    },
    {
        title: 'Information Sharing and Disclosure',
        description:
            'We do not sell or rent your personal data. Your information may be shared only with licensed insurance companies, regulators (IA), payment processors, or service providers where required to deliver your insurance services.',
    },
    {
        title: 'Data Security',
        description:
            'We apply strict technical and organizational measures to safeguard your data in compliance with Saudi Arabia’s Personal Data Protection Law (PDPL).',
    },
    {
        title: 'Your Choices',
        description:
            'You may access, update, or request deletion of your personal data as per PDPL. You also have the right to opt out of marketing communications.',
    },
    {
        title: 'Changes to this Policy',
        description:
            'We may update this Privacy Policy to comply with regulatory requirements or improve our practices. Any changes will be communicated through our website.',
    },
    {
        title: 'Contact Us',
        description:
            'If you have questions about this Privacy Policy or your rights, please contact us at:If you have questions about this Privacy Policy or your rights, please contact us at:',
        contactEmail: '-',
        contactNumber: '8001240405',
    },
    {
        title: 'Effective Date',
        description:
            'This Privacy Policy is effective from [insert date], in line with Saudi data protection regulations.',
    },
]
