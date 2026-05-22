import type { CoverItem } from '../types'
import type { MergedProduct } from '../types/ProductSuggestion.types'

/**
 * Builds the API payload for submitting a quote
 * This constructs the complex nested JSON structure required by the API
 */
export const buildSubmitQuotePayload = ({
    apiResponse,
    selectedCoverIds,
    allCovers,
    journeyId = '6cc1f8ca-eabd-11f0-936f-0a847697a8d1',
    prospectId = 'PROSP00000076',
    leadId = 'P00001',
    companyCode = 'FALBROKER',
}: {
    apiResponse: MergedProduct
    selectedCoverIds: Set<string>
    allCovers: CoverItem[]
    journeyId?: string
    prospectId?: string
    leadId?: string
    companyCode?: string
}) => {
    // Extract input params from the API response
    const inputParams =
        apiResponse.suggestionoutput?.inputstring?.inputparams || {}
    const calcOutput = apiResponse.suggestionoutput?.calcoutput?.PR || {}

    // Build the updated input params with selected coverages
    const updatedInputParams = {
        ...inputParams,
    }

    // Update coverage flags based on selected covers
    allCovers.forEach((cover) => {
        const flagKey = cover.id.endsWith('_FLAG')
            ? cover.id
            : `${cover.id}_FLAG`

        // If it's a free cover (included), keep it as 'Y'
        if (cover.included) {
            updatedInputParams[flagKey] = 'Y'
        } else {
            // For paid covers, set based on selection
            updatedInputParams[flagKey] = selectedCoverIds.has(cover.id)
                ? 'Y'
                : 'N'
        }
    })

    // Build the inputjson structure
    const inputJsonObj = {
        validationrulecategory: 'VALIDATIONELIGIBILITY',
        validationruleKey: 'NBQUOTE',
        rulecategory: 'CUSTOM',
        inputparams: updatedInputParams,
        isvalidate: true,
        quotationid: null,
        quotationgroupid: null,
        customerid: null,
        rolecode: null,
        addedby: null,
        userid: null,
        templatelist: {},
        inforequired: {},
        originalinputparams: {},
        rulesetToGroup: null,
        appcode: 'DEFAULT',
        productid: Number(apiResponse.productid) || 31001,
        riderid: null,
        lob: (apiResponse.lob as string) || 'MOTO',
        sublob: (apiResponse.sublob as string) || null,
        transactioncode: null,
        calcstep: 'NBQUOTE',
        ratetype: null,
        effectivedate: null,
        versionid: null,
        riderversionid: null,
        fieldsToMatch: null,
        prodtype: 'PRODUCT',
        companycode: companyCode,
        ignoreNullKeys: null,
    }

    // Build the outputjson structure from calcOutput
    const outputJsonObj = {
        PR: calcOutput,
    }

    // Convert to JSON strings
    const inputJsonString = JSON.stringify(inputJsonObj)
    const outputJsonString = JSON.stringify(outputJsonObj)

    // Build the param object
    const paramObj = {
        customerid: prospectId,
        lob: (apiResponse.lob as string) || 'MOTO',
        sublob: (apiResponse.sublob as string) || 'TPL',
        transactioncode: 'ISSU',
        productid: Number(apiResponse.productid) || 31001,
        riderid: '',
        inputjson: inputJsonString,
        outputjson: outputJsonString,
        addedupdatedby: 'SYSTEM',
        userid: 'SYSTEM',
        assignedto: 'SYSTEM',
        status: 'ACTV',
        assigntorolecode: 'SYSTEM',
        leadid: leadId,
        companycode: companyCode,
        journeyeid: journeyId,
        prospectid: prospectId,
        I_RISKCOMMENCEMENTDATE:
            (inputParams.date_insuranceStartDate as string) || '16/01/2026',
        productName: apiResponse.productname || 'Motor Basic',
    }

    // Build the final payload
    const payload = {
        module: 'BUYSELLTRANSACTION',
        moduleformcode: 'VQDS',
        apiheaders: '',
        apirequest: JSON.stringify(paramObj),
        moduleapicode: 'SUQD',
        param: paramObj,
        attributeupdate: [],
        riderid: '',
        lob: (apiResponse.lob as string) || 'MOTO',
    }

    return payload
}
