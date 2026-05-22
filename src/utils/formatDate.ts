// utils/date.ts
import { format, parse } from 'date-fns'

export const DISPLAY_FORMAT = 'dd/MM/yyyy'

export function formatDate(value?: Date | null) {
    if (!value) return ''
    if (Number.isNaN(value.getTime())) return ''
    return format(value, DISPLAY_FORMAT)
}

export function parseDateString(value: string) {
    if (!value) return null
    const parsed = parse(value, DISPLAY_FORMAT, new Date())
    return isNaN(parsed.getTime()) ? null : parsed
}
