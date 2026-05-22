import clsx from 'clsx'

type CoverageItemProps = {
    label: string
    tag?: string
    amount?: string
}

export const CoverageItem = ({ label, tag, amount }: CoverageItemProps) => {
    return (
        <div
            className={clsx(
                'inline-flex items-center gap-2 px-3 py-1.5 rounded-sm',
                amount
                    ? 'bg-indigo-50 border border-indigo-200'
                    : 'bg-gray-50 border border-gray-200'
            )}
        >
            <span
                className={clsx(
                    'w-1.5 h-1.5 rounded',
                    amount ? 'bg-indigo-500' : 'bg-gray-500'
                )}
            ></span>
            <span
                className={clsx(
                    'text-sm',
                    amount ? 'text-indigo-700' : 'text-gray-700'
                )}
            >
                {label}
            </span>
            {tag && (
                <span className="font-semibold text-sm text-gradient-primary">
                    {tag}
                </span>
            )}
            {amount && (
                <span className="font-semibold text-sm text-gray-900">
                    {amount}
                </span>
            )}
        </div>
    )
}
// background: linear-gradient(97.39deg, #0CB2FB 1.49%, #0071FF 31.6%);
