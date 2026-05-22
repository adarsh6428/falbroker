/**
 * Format a number as Saudi Riyal (SAR) currency
 * @param amount - The amount to format
 * @returns Formatted currency string with Rial symbol
 */
export const formatCurrency = (amount: number): string => {
    const formatted = new Intl.NumberFormat('en-SA', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(amount)
    return `⃁ ${formatted}`
}
