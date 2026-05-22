import { useState } from 'react'
import PageBanner from './PageBanner'

export const FreqAskQuestion = () => {
    return (
        <>
            <PageBanner
                title="Frequently Asked Questions"
                subtitle="Everything you need to know about buying, renewing, and managing your insurance with SITR."
            />
            <FaqSection />
        </>
    )
}

type FAQ = {
    question: string
    answer: string
}

const faqData: Record<string, FAQ[]> = {
    before: [
        {
            question: 'What types of car insurance can I buy?',
            answer: 'You can choose from Comprehensive and Third-Party Liability (TPL) car insurance, depending on your needs.',
        },
        {
            question: 'Can I change my plan later?',
            answer: 'Yes, you can upgrade or modify your plan at any time.',
        },
        {
            question: 'What is your cancellation policy?',
            answer: 'Policies can be cancelled as per applicable terms and conditions.',
        },
        {
            question: 'Can other info be added to an invoice?',
            answer: 'Yes, additional information can be added during checkout.',
        },
    ],
}

const tabs = [
    { label: 'Before Purchase', value: 'before' },
    { label: 'During Purchase', value: 'during' },
    { label: 'After Purchase', value: 'after' },
]

export default function FaqSection() {
    const [activeTab, setActiveTab] = useState('before')
    const [openIndex, setOpenIndex] = useState<number | null>(0)

    return (
        <div className="mx-auto max-w-4xl px-4 py-16">
            {/* Tabs + Search */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                {/* Tabs */}
                <div className="flex gap-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.value}
                            onClick={() => setActiveTab(tab.value)}
                            className={`rounded-full px-4 py-2 text-sm font-medium transition
                ${
                    activeTab === tab.value
                        ? 'border border-blue-500 bg-blue-50 text-blue-600'
                        : 'border border-gray-200 text-gray-600 hover:bg-gray-100'
                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Search */}
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search FAQs"
                        className="rounded-md border border-gray-200 py-2 pl-4 pr-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                    <span className="absolute right-3 top-3 text-gray-400">
                        <img
                            src="/assets/icons/search-icon.svg"
                            alt="search"
                            className="h-4 w-4"
                        />
                    </span>
                </div>
            </div>

            {/* FAQ List */}
            <div className="divide-y divide-gray-200">
                {faqData[activeTab]?.map((faq, index) => {
                    const isOpen = openIndex === index

                    return (
                        <div key={faq.question} className="py-4">
                            <button
                                onClick={() =>
                                    setOpenIndex(isOpen ? null : index)
                                }
                                className="flex w-full items-center justify-between"
                            >
                                <span className="text-sm font-medium text-gray-900">
                                    {faq.question}
                                </span>

                                {/* <span
                                    className={`flex h-6 w-6 items-center justify-center rounded-full border
                                    ${
                                        isOpen
                                            ? 'border-blue-500 text-blue-500'
                                            : 'border-gray-300 text-gray-500'
                                    }`}
                                                >
                                                    {isOpen ? '-' : '+'}
                                </span> */}
                                {isOpen ? (
                                    <img
                                        src="/assets/icons/minus-circle.svg"
                                        alt="Minus"
                                        className="h-5 w-5"
                                    />
                                ) : (
                                    <img
                                        src="/assets/icons/plus-circle.svg"
                                        alt="Plus"
                                        className="h-5 w-5"
                                    />
                                )}
                            </button>

                            {isOpen && (
                                <p className="mt-2 text-sm text-gray-600">
                                    {faq.answer}
                                </p>
                            )}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
