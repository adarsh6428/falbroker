import { formatCurrency } from '../../../../utils/formatCurrency'

type PriceRowProps = {
    label: string
    amount: number | string
    isDiscount?: boolean
    isHighlighted?: boolean
}

export const PriceRow = ({
    label,
    amount,
    isDiscount = false,
    isHighlighted = false,
}: PriceRowProps) => {
    // Convert string to number if needed, removing commas and whitespace
    const numericAmount =
        typeof amount === 'string'
            ? parseFloat(amount.replace(/,/g, '').trim())
            : amount

    return (
        <div className="flex items-center justify-between">
            <span
                className={`text-sm ${isHighlighted ? 'font-semibold text-gray-900' : 'text-gray-600'}`}
            >
                {label}
            </span>
            <span
                className={`text-sm font-semibold whitespace-nowrap ${
                    isDiscount
                        ? 'text-success-700'
                        : isHighlighted
                          ? 'text-brand-600 text-base'
                          : 'text-gray-900'
                }`}
            >
                {isDiscount && '- '}
                {formatCurrency(numericAmount)}
            </span>
        </div>
    )
}
