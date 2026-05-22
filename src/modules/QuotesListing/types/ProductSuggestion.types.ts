import type { KeyDependencyRule } from '../types'

export type LOB = 'MOTO'
export type SubLOB = 'TPL' | 'COMPREHENSIVE'
export type CoverType = 'Cover'

export interface ProductCover {
    rownum: number
    id: number
    productid: number
    type: CoverType
    contenttype: string | number
    contenturl: string | null
    contentheading: string | null
    contentsubheading: string | null
    content: string
    regcode: string
    companycode: string
    lob: LOB
    sublob: SubLOB
    metadata: Record<string, unknown> | null
    addedby: string | null
    addeddate: string | null
    updatedby: string
    updateddate: string
    isdeleted: boolean
}

export interface SuggestionItem {
    suggestionoutput?: SuggestionOutput
    productkeyworddependency?: KeyDependencyRule[]
    [key: string]: unknown
}

export interface SuggestionOutput {
    calcoutput: CalcOutput
    inputstring: InputString
    suggestiondetail: SuggestionDetail[]
    [key: string]: unknown
}

export interface CalcOutput {
    PR?: {
        VAT?: { [key: string]: number }
        PREMIUM_WITH_TAX?: { [key: string]: number }
        PREMIUM?: { [key: string]: number }
        BASE_PREMIUM?: { [key: string]: number }
        VATPERCENT?: { [key: string]: number }
        NCD?: { [key: string]: number }
        NCDPERCENT?: { [key: string]: number }
        GROSSPREMIUMAFTERDISC?: { [key: string]: number }
        COMMISSIONPERCENT?: { [key: string]: number }
        SI?: { [key: string]: number }
        TAX_1?: { [key: string]: number }
        [key: string]: unknown
    }
    [key: string]: unknown
}

export interface InputString {
    validationrulecategory?: string
    validationruleKey?: string
    rulecategory?: string
    inputparams?: {
        PR_SI?: string
        NCDPERCENT?: string
        REPAIRTYPE?: string
        DEDUCTIBLE?: string
        [key: string]: unknown
    }
    sublob?: string
    productid?: string
    [key: string]: unknown
}

export interface SuggestionDetail {
    prodsuggestdetailid: string
    keyword: string
    keywordvalue: string
    suggestcode: string
    isoverwrite: boolean
    sequenceno: number
    isdeleted: boolean
    status: string
}

export interface ProductMasterItem {
    productid: string
    productname: string
    description: string
    [key: string]: unknown
}

export interface CoverDataItem {
    productid: string
    contenttype: string
    content: string
    keyword?: string
    coveragecode?: string
    keywordcaption?: string
    metadata?: string
    [key: string]: unknown
}

export interface ProductKeywordItem {
    keyword: string
    coveragecode: string
    keywordcaption: string
    metadata: string | null
    [key: string]: unknown
}

export interface MergedProduct extends SuggestionItem {
    productid: string
    productname?: string
    description?: string
    // Removed legacy subgrp arrays from type definition to strictly enforce new usage,
    // though API might still return them, we won't use them in typing.
    // subgrpCover?: CoverDataItem[]
    // subgrpPaidCOver?: CoverDataItem[]

    // Added for compatibility with QuoteApiResponse
    metadata?: string | null
    companycode?: string
    setcode?: string
    suggestioncode?: string
    lob?: string // Line of Business (e.g., 'MOTO')
    sublob?: string // Sub-line of Business (e.g., 'COMPREHENSIVE', 'TPL')
    productkeyword?: Array<{
        keyword: string
        coveragecode?: string | null
        keywordcaption?: string
        metadata?: string | null
        defaultvalue?: string | null
        // [key: string]: unknown
    }>
    productkeywordvalue?: Array<{
        keyword: string
        keywordvalue: string
        keyworddisplay: string
        defaultselected?: boolean
        // [key: string]: unknown
    }>
}
