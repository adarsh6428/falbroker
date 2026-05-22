import type { QuoteData } from '../types'

export function getPolicyNCDPercent(quote: QuoteData): number | undefined {
    return quote.apiResponse?.suggestionoutput?.calcoutput?.PR?.NCDPERCENT?.[0]
}
