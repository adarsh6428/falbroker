interface DetailItemProps {
    label: string
    value: string
}
const DetailItem: React.FC<DetailItemProps> = ({ label, value }) => (
    <div className="flex flex-col gap-1">
        <span className="text-xs text-gray-500">{label}</span>
        <span className="text-sm font-medium text-gray-800">{value}</span>
    </div>
)
export default DetailItem