import React, { useMemo } from 'react'

const ARABIC_DIGITS: Record<string, string> = {
    '0': '٠',
    '1': '١',
    '2': '٢',
    '3': '٣',
    '4': '٤',
    '5': '٥',
    '6': '٦',
    '7': '٧',
    '8': '٨',
    '9': '٩',
}

const REVERSE_ARABIC_DIGITS: Record<string, string> = Object.fromEntries(
    Object.entries(ARABIC_DIGITS).map(([en, ar]) => [ar, en])
)

const SAUDI_LETTER_MAP: Record<string, string> = {
    A: 'أ',
    B: 'ب',
    J: 'ح',
    D: 'د',
    R: 'ر',
    S: 'س',
    X: 'ص',
    T: 'ط',
    E: 'ع',
    G: 'ق',
    K: 'ك',
    L: 'ل',
    Z: 'م',
    N: 'ن',
    H: 'هـ',
    U: 'و',
    V: 'ى',
}

const REVERSE_SAUDI_LETTER_MAP: Record<string, string> = Object.fromEntries(
    Object.entries(SAUDI_LETTER_MAP).map(([en, ar]) => [ar, en])
)

const toArabicDigits = (value: string) =>
    value
        .split('')
        .map((c) => ARABIC_DIGITS[c] || c)
        .join('')

const toEnglishDigits = (value: string) =>
    value
        .split('')
        .map((c) => REVERSE_ARABIC_DIGITS[c] || c)
        .join('')

const toArabicLetters = (value: string) =>
    value
        .split('')
        .map((c) => SAUDI_LETTER_MAP[c.toUpperCase()] || c)
        .join(' ')

const toEnglishLetters = (value: string) => {
    let result = value
    // Sort keys by length descending to match longest units first (e.g., 'هـ' before 'ه')
    const sortedArabicLetters = Object.keys(REVERSE_SAUDI_LETTER_MAP).sort(
        (a, b) => b.length - a.length
    )

    sortedArabicLetters.forEach((ar) => {
        result = result.split(ar).join(REVERSE_SAUDI_LETTER_MAP[ar])
    })

    // Final pass for any English characters that were already there
    return result
}

type LicensePlateDisplayProps = {
    number: string
    letters: string
    badgeImage?: string
    size?: 'sm' | 'md' | 'lg'
}

export const LicensePlateDisplay: React.FC<LicensePlateDisplayProps> = ({
    number,
    letters,
    badgeImage = '/assets/numbperplate/NumberPlate_gray.png',
    size = 'md',
}) => {
    // Sanitize input: strip spaces and convert to standard format
    const cleanNumber = useMemo(
        () => number?.toString().replace(/\s/g, '') || '',
        [number]
    )
    const cleanLetters = useMemo(
        () => letters?.replace(/\s/g, '') || '',
        [letters]
    )

    const arabicNumber = useMemo(
        () => toArabicDigits(cleanNumber),
        [cleanNumber]
    )
    const englishNumber = useMemo(
        () => toEnglishDigits(cleanNumber),
        [cleanNumber]
    )

    const arabicLetters = useMemo(
        () => toArabicLetters(cleanLetters),
        [cleanLetters]
    )
    const englishLetters = useMemo(
        () => toEnglishLetters(cleanLetters).toUpperCase(),
        [cleanLetters]
    )

    const sizeClasses =
        size === 'sm'
            ? 'w-40 h-16 text-sm'
            : size === 'lg'
              ? 'w-80 h-32 text-2xl'
              : 'w-64 h-24 text-xl' // md default

    return (
        // force LTR and isolate → direction never flips
        <div
            dir="ltr"
            style={{ direction: 'ltr', unicodeBidi: 'isolate' }}
            className={`flex border-2 border-black rounded-lg overflow-hidden bg-white select-none ${sizeClasses}`}
        >
            {/* LEFT GRID AREA */}
            <div className="grid grid-cols-2 grid-rows-2 flex-1 border-r-2 border-black">
                {/* Top Row: Arabic Numbers (Left) | Arabic Letters (Right) */}
                <div className="border-b-2 border-r-2 border-black flex items-center justify-center font-bold Arabic-font">
                    {arabicNumber}
                </div>
                <div className="border-b-2 border-black flex items-center justify-center font-bold Arabic-font whitespace-nowrap">
                    {arabicLetters}
                </div>

                {/* Bottom Row: English Numbers (Left) | English Letters (Right) */}
                <div className="border-r-2 border-black flex items-center justify-center font-bold tracking-widest">
                    {englishNumber}
                </div>
                <div className="flex items-center justify-center font-bold tracking-widest">
                    {englishLetters}
                </div>
            </div>

            {/* RIGHT BADGE - Full height to match plate */}
            <div className="bg-white w-[15%]">
                <img
                    src={badgeImage}
                    alt="badge"
                    className="h-full w-full object-cover"
                />
            </div>
        </div>
    )
}
