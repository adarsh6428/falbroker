interface SectionHeaderProps {
    title: string
    showToggle?: boolean
    isExpanded?: boolean
    onToggle?: () => void
}

export const SectionHeader = ({
    title,
    showToggle,
    isExpanded,
    onToggle,
}: SectionHeaderProps) => {
    return (
        <div className="flex items-center mt-2 justify-between py-4">
            <h3 className="text-base font-semibold text-gray-900">{title}</h3>
            {showToggle && (
                <button
                    onClick={onToggle}
                    className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                    {isExpanded ? (
                        <>
                            Show Less
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M5 15l7-7 7 7"
                                />
                            </svg>
                        </>
                    ) : (
                        <>
                            Show More
                            <svg
                                className="w-4 h-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M19 9l-7 7-7-7"
                                />
                            </svg>
                        </>
                    )}
                </button>
            )}
        </div>
    )
}
