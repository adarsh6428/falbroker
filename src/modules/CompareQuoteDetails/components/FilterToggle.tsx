interface FilterToggleProps {
    label: string
    checked: boolean
    onChange: (checked: boolean) => void
}

export const FilterToggle = ({
    label,
    checked,
    onChange,
}: FilterToggleProps) => {
    return (
        <label className="inline-flex items-center gap-2 px-4 py-2 border border-blue-600 rounded-full cursor-pointer">
            <span className="text-sm text-blue-900">{label}</span>
            <button
                type="button"
                role="switch"
                aria-checked={checked}
                onClick={() => onChange(!checked)}
                className={`relative w-10 h-5 rounded-full transition-colors ${
                    checked ? 'bg-blue-600' : 'bg-gray-300'
                }`}
            >
                <span
                    className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform ${
                        checked ? 'translate-x-5' : 'translate-x-0'
                    }`}
                />
            </button>
        </label>
    )
}
