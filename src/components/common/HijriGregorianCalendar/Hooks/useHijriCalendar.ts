import { useMemo } from 'react'

export type CalendarType = 'hijri' | 'gregorian'

export type MonthSelectResult = {
    calendarType: CalendarType
    month: number // 1..12
    year: number
}

export default function useHijriCalendar() {
    const months = useMemo(
        () => ({
            hijri: [
                'Muharram',
                'Safar',
                "Rabi' al-awwal",
                "Rabi' al-thani",
                'Jumada al-awwal',
                'Jumada al-thani',
                'Rajjab',
                'Shabaan',
                'Ramazaan',
                'Shawwal',
                'Zulqaidah',
                'Zulhujjah',
            ],
            gregorian: [
                'January',
                'February',
                'March',
                'April',
                'May',
                'June',
                'July',
                'August',
                'September',
                'October',
                'November',
                'December',
            ],
        }),
        []
    )

    const years = useMemo(() => {
        const start = 1925
        const end = new Date().getFullYear()
        const arr: number[] = []
        for (let y = start; y <= end; y++) arr.push(y)
        return arr
    }, [])

    const getMonthNames = (type: CalendarType) =>
        type === 'hijri' ? months.hijri : months.gregorian

    // ✅ Add this helper to get today's Hijri month and year
    const getCurrentHijriDate = () => {
        const formatter = new Intl.DateTimeFormat('en-TN-u-ca-islamic', {
            day: 'numeric',
            month: 'numeric',
            year: 'numeric',
        })

        const parts = formatter.formatToParts(new Date())
        const year = Number(parts.find((p) => p.type === 'year')?.value)
        const month = Number(parts.find((p) => p.type === 'month')?.value)

        return { year, month }
    }

    return { getMonthNames, years, getCurrentHijriDate }
}
