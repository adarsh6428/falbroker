type PaymentOptionProps = {
    id: string
    name: string
    logo: string
    isSelected: boolean
    onChange: () => void
}

export const PaymentOption = ({
    id,
    name,
    logo,
    isSelected,
    onChange,
}: PaymentOptionProps) => {
    return (
        <label
            htmlFor={id}
            className={`flex items-center justify-between px-4 py-2 border-2 rounded-lg cursor-pointer transition-colors ${
                isSelected
                    ? 'border-secondary-500 bg-secondary-50'
                    : 'border-gray-200 hover:border-gray-300'
            }`}
        >
            <div className="flex items-center gap-3">
                <input
                    type="radio"
                    id={id}
                    name="payment-method"
                    checked={isSelected}
                    onChange={onChange}
                    className="w-4 h-4 text-secondary-600 border-gray-300 focus:ring-secondary-600"
                />
                <span className="text-sm font-medium text-gray-900">
                    {name}
                </span>
            </div>
            <div className="w-16 h-8 rounded flex items-center justify-center">
                <img src={logo} />
            </div>
        </label>
    )
}
