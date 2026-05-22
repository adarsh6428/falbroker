import type { ReactNode } from 'react'

interface FeatureRowProps {
    label: string
    hasInfo?: boolean
    children: ReactNode
}

export const FeatureRow = ({ label, hasInfo, children }: FeatureRowProps) => {
    return (
        <div className="grid grid-cols-4 gap-4 py-3 border-b border-gray-100 last:border-b-0">
            <div className="flex items-center gap-1 text-sm text-gray-700">
                <span>{label}</span>
                {hasInfo && (
                    <button
                        type="button"
                        className="text-gray-400 hover:text-gray-600"
                        aria-label="More information"
                    >
                        <svg
                            className="w-4 h-4"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                        >
                            <path
                                fillRule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </button>
                )}
            </div>
            {children}
        </div>
    )
}
