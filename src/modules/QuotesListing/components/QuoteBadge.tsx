import Chip from '../../../components/common/Chip'
import type { QuoteBadge as QuoteBadgeType } from '../types'

interface QuoteBadgeProps {
    badge: QuoteBadgeType
}

function QuoteBadge({ badge }: QuoteBadgeProps) {
    return (
        <Chip
            label={badge.label}
            variant={badge.variant}
            className="shrink-0"
        />
    )
}

export default QuoteBadge
