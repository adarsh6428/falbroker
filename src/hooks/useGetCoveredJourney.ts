import { useMutation } from '@tanstack/react-query'
import { useAxiosInstance } from 'src/lib/http/useAxiosInstance'
import { JourneyStore } from 'src/store/JourneyStore'

export type GetCoveredFormData = {
    nationalId: string
    dob: string
    mobile: string
    email?: string
    sequenceNo?: string
    customNumber?: string
    modelYear?: string
    vehicleOption?: string
}

type ModuleFormFieldPayload = {
    module: string
    moduleformcode: string
    apiheaders: string
    apirequest: string
    moduleapicode: string
    param: Record<string, unknown>
    attributeupdate?: unknown[]
    PRODUCTID?: string | null
    riderid?: string | null
    lob?: string | null
}

type AddProspectPayload = {
    title: string | null
    firstname: string
    lastname: string
    middlename: string
    fullname: string
    emailid: string | null
    mobileno: string
    dob: string
    gender: string
    addedupdatedby: string | null
    maritalstatus: string
    countrycode: string | null
    smokingstatus: string | null
    occupation: string | null
    taxstatus: string | null
    emailbelongsto: string
    phonenobelongsto: string
    channelcode: string | null
    source: string
    journeyid: string
    companycode: string | null
    prospectidentitydetailsrequests: Array<{
        doctype: string
        docnumber: string
    }>
    param: Record<string, unknown>
}

type ProspectAddressPayload = {
    prospectid: string
    iscommunicationaddsame: string
    prospectaddresses: Array<{
        addressType: string
        addressLine1: string
        addressLine2: string
        addressLine3: string
        addressLine4: string
        addressLine5: string
        cityName: string
        stateName: string
        status: boolean
        countryName: string
        pinCode: string
        createdby: string
        effectivefrom: string
    }>
    param: Record<string, unknown>
}

type SaveJourneyAttributePayload = {
    journeyid: string
    journeystep: string
    attributetype: string
    attributedetail: string
    isstepcompleted: boolean
    completedoutsideapp: boolean
    addedupdatedby: string
    isreplacejson: string
    isdelete: boolean
    param: Record<string, unknown>
}

type PersonInfo = {
    firstNameT?: string
    lastNameT?: string
    middleNameT?: string
    familyNameT?: string
    fatherNameT?: string
    fullname?: string
    sexCode?: string
    maritalstatus?: string
    nationality?: string
    nationalityCode?: string
    countrycode?: string
    address?: {
        addressLine1?: string
        addressLine2?: string
        latitude?: string
        longitude?: string
        cityName?: string
        stateName?: string
        pinCode?: string
    }
}

type FieldApiDetails = {
    apiresponsevalueobj?: Record<string, unknown>
}

type ModuleFormFieldData = {
    fieldapidetails?: FieldApiDetails
}

type NinResponseData = {
    response?: {
        moduleformfielddata?: ModuleFormFieldData[]
    }
}

type VehicleInfo = {
    makeCode?: string
    make?: string
    modelCode?: string
    capacity?: string
    cylinder?: string
    cyliner?: string
    vehicleClassDescAr?: string
}

type VehicleCustomCardInfo = {
    vehcileTypeCode?: string
    vehicleInfo?: VehicleInfo
}

export const useGetCoveredJourney = () => {
    const { authAxios, internalAxios } = useAxiosInstance()
    const { updateJourney } = JourneyStore()

    // API 1: Get Journey ID
    const getJourneyId = async () => {
        const { data } = await internalAxios.post(
            '/buyselltransaction/api/saveupdatejourneydetail',
            {
                journeyid: null,
                metadata: null,
                param: {
                    journeyid: null,
                    metadata: null,
                },
            }
        )
        return data
    }

    // API 2: if national id starts with 1 GetModuleFormFieldAPIDetails - ABYN (first call)
    const getModuleFormFieldABYN = async (nationalId: string) => {
        const payload: ModuleFormFieldPayload = {
            module: 'BUYSELLTRANSACTION',
            moduleformcode: 'AMINY-GETCOVER',
            apiheaders: '',
            apirequest: '',
            moduleapicode: 'ABYN',
            param: {
                iqama: nationalId,
                birthDateG: null,
                executedapidetailsrequired: true,
            },
        }

        const { data } = await authAxios.post(
            '/UIConfig/api/GetModuleFormFieldAPIDetails',
            payload
        )
        return data
    }

    // API 3: GetModuleFormFieldAPIDetails - NIN (second call)
    const getModuleFormFieldNIN = async (
        nationalId: string,
        birthDateG: string
    ) => {
        const payload: ModuleFormFieldPayload = {
            module: 'BUYSELLTRANSACTION',
            moduleformcode: 'AMINY-GETCOVER',
            apiheaders:
                '{"APIKey":"94CFF2C3FE6B5232DAD8D16F65F4C95005D9A4233F2CC7F6BB557C86897BB2D58A27DEAED01867FC32B13C8B1AE4A8C6094F71B5F6B0BA5E0D693322B529543F"}',
            apirequest: '',
            moduleapicode: 'NIN',
            param: {
                iqama: nationalId,
                birthDateG: birthDateG,
                executedapidetailsrequired: true,
            },
            attributeupdate: [],
            PRODUCTID: null,
            riderid: null,
            lob: null,
        }

        const { data } = await authAxios.post(
            '/UIConfig/api/GetModuleFormFieldAPIDetails',
            payload
        )
        return data
    }

    // API 2: if national id starts with 2 GetModuleFormFieldAPIDetails - ABI (first call)
    const getModuleFormFieldABI = async (nationalId: string) => {
        const payload: ModuleFormFieldPayload = {
            module: 'BUYSELLTRANSACTION',
            moduleformcode: 'AMINY-GETCOVER',
            apiheaders: '',
            apirequest: '',
            moduleapicode: 'ABI',
            param: {
                iqama: nationalId,
                birthDateG: null,
                executedapidetailsrequired: true,
            },
        }

        const { data } = await authAxios.post(
            '/UIConfig/api/GetModuleFormFieldAPIDetails',
            payload
        )
        return data
    }

    // API 3: GetModuleFormFieldAPIDetails - AIBYI (second call)
    const getModuleFormFieldAIBYI = async (
        nationalId: string,
        birthDateG: string
    ) => {
        const payload: ModuleFormFieldPayload = {
            module: 'BUYSELLTRANSACTION',
            moduleformcode: 'AMINY-GETCOVER',
            apiheaders:
                '{"APIKey":"94CFF2C3FE6B5232DAD8D16F65F4C95005D9A4233F2CC7F6BB557C86897BB2D58A27DEAED01867FC32B13C8B1AE4A8C6094F71B5F6B0BA5E0D693322B529543F"}',
            apirequest: '',
            moduleapicode: 'AIBYI',
            param: {
                iqama: nationalId,
                birthDateG: birthDateG,
                executedapidetailsrequired: true,
            },
            attributeupdate: [],
            PRODUCTID: null,
            riderid: null,
            lob: null,
        }

        const { data } = await authAxios.post(
            '/UIConfig/api/GetModuleFormFieldAPIDetails',
            payload
        )
        return data
    }

    // API 4: Get Vehicle Details when existing or ownership transfer or new vehicle

    const getModuleFormFieldCIBS = async (
        nationalid: string,
        vehicleSequenceNo: string
    ) => {
        const payload: ModuleFormFieldPayload = {
            module: 'BUYSELLTRANSACTION',
            moduleformcode: 'FALINS',
            apiheaders: '',
            apirequest: '',
            moduleapicode: 'CIBS',
            param: {
                vehicleSequenceNo: vehicleSequenceNo,
                ownerID: nationalid,
            },
        }

        const { data } = await authAxios.post(
            '/UIConfig/api/GetModuleFormFieldAPIDetails',
            payload
        )
        return data
    }

    // API 4b: Get Vehicle Details for new vehicle

    const getModuleFormFieldCIBC = async (
        customNo: string,
        modelYear: string
    ) => {
        const payload: ModuleFormFieldPayload = {
            module: 'BUYSELLTRANSACTION',
            moduleformcode: 'FALINS',
            apiheaders: '',
            apirequest: '',
            moduleapicode: 'CIBC',
            param: {
                customNo: customNo,
                modelYear: modelYear,
            },
        }

        const { data } = await authAxios.post(
            '/UIConfig/api/GetModuleFormFieldAPIDetails',
            payload
        )
        return data
    }

    // API 5: AddProspect
    const addProspect = async (
        journeyId: string,
        prospectData: {
            firstname: string
            lastname: string
            middlename: string
            fullname: string
            mobileno: string
            dob: string
            gender: string
            maritalstatus: string
            nationalId: string
            emailid?: string | null
            countrycode?: string | null
        }
    ) => {
        const payload: AddProspectPayload = {
            title: null,
            firstname: prospectData.firstname,
            lastname: prospectData.lastname,
            middlename: prospectData.middlename,
            fullname: prospectData.fullname,
            emailid: prospectData.emailid || null,
            mobileno: prospectData.mobileno,
            dob: prospectData.dob,
            gender: prospectData.gender,
            addedupdatedby: null,
            maritalstatus: prospectData.maritalstatus,
            countrycode: prospectData.countrycode ?? null,
            smokingstatus: null,
            occupation: null,
            taxstatus: null,
            emailbelongsto: prospectData.firstname,
            phonenobelongsto: prospectData.firstname,
            channelcode: null,
            source: 'SITR',
            journeyid: journeyId,
            companycode: null,
            prospectidentitydetailsrequests: [
                {
                    doctype: 'nationalid',
                    docnumber: prospectData.nationalId,
                },
            ],
            param: {
                title: null,
                firstname: prospectData.firstname,
                lastname: prospectData.lastname,
                middlename: prospectData.middlename,
                fullname: prospectData.fullname,
                emailid: prospectData.emailid || null,
                mobileno: prospectData.mobileno,
                dob: prospectData.dob,
                gender: prospectData.gender,
                addedupdatedby: null,
                maritalstatus: prospectData.maritalstatus,
                countrycode: "'null'",
                smokingstatus: null,
                occupation: "'null'",
                taxstatus: null,
                emailbelongsto: prospectData.firstname,
                phonenobelongsto: prospectData.firstname,
                channelcode: null,
                source: 'SITR',
                journeyid: journeyId,
                companycode: null,
                prospectidentitydetailsrequests: [
                    {
                        doctype: 'nationalid',
                        docnumber: prospectData.nationalId,
                    },
                ],
            },
        }

        const { data } = await internalAxios.post(
            '/customer/api/AddProspect',
            payload
        )
        return data
    }

    // API 6: Prospect Address
    const addProspectAddress = async (
        prospectId: string,
        addressData: {
            addressLine1: string
            addressLine2: string
            latitude: string
            addressLine4: string
            addressLine5: string
            longitude: string
            cityName: string
            stateName: string
            pinCode: string
        }
    ) => {
        const payload: ProspectAddressPayload = {
            prospectid: prospectId,
            iscommunicationaddsame: '',
            prospectaddresses: [
                {
                    addressType: 'Permanent',
                    addressLine1: addressData.addressLine1,
                    addressLine2: addressData.addressLine2,
                    addressLine3: '',
                    addressLine4: addressData.latitude,
                    addressLine5: addressData.longitude,
                    cityName: addressData.cityName,
                    stateName: addressData.stateName,
                    status: true,
                    countryName: '',
                    pinCode: addressData.pinCode,
                    createdby: 'SYSTEM',
                    effectivefrom: '',
                },
            ],
            param: {
                prospectid: prospectId,
                iscommunicationaddsame: '',
                addressType: 'Permanent',
                addressLine1: addressData.addressLine1,
                addressLine2: addressData.addressLine2,
                addressLine3: '',
                addressLine4: addressData.latitude,
                addressLine5: addressData.longitude,
                cityName: addressData.cityName,
                stateName: addressData.stateName,
                status: '',
                countryName: '',
                pinCode: addressData.pinCode,
                createdby: 'SYSTEM',
                effectivefrom: '',
            },
        }

        const { data } = await internalAxios.post(
            '/customer/api/prospects/address',
            payload
        )
        return data
    }

    // API 7: Save Journey Attribute
    const saveJourneyAttribute = async (
        journeyId: string,
        nationalId: string,
        driverDetails: {
            fullname: string
            dob: string
            nationality: string
        }
    ) => {
        const attributeDetail = JSON.stringify({
            txt_aminyPHDDDriverId: nationalId,
            txt_displayDriverSalutation: '',
            txt_displaydriverFullName: driverDetails.fullname,
            drp_driverdrivingPercent: '',
            txt_displayDriverDOB: driverDetails.dob,
            txt_displayDriverMaritalStatus: null,
            txt_NationalityText: driverDetails.nationality,
            txt_displayDriverNationality: null,
            txt_displayDriverOccupation: null,
            txt_displayDriverEducation: null,
            txt_displayKidsBelow16: null,
            txt_driverRelWithPolicyHolder: null,
            txt_displayDriverDLIssuanceCountry: null,
            txt_aminyPHDDriverLicVald: null,
            txt_displayDriverMedicalConditions: null,
            txt_displayDriverTrafficViolations: null,
            isPrimaryDriver: true,
        })

        const payload: SaveJourneyAttributePayload = {
            journeyid: journeyId,
            journeystep: 'DRIVERDETAILS',
            attributetype: `DRIVERDETAILS-${nationalId}`,
            attributedetail: attributeDetail,
            isstepcompleted: false,
            completedoutsideapp: false,
            addedupdatedby: '',
            isreplacejson: '0',
            isdelete: false,
            param: {
                journeyid: journeyId,
                journeystep: 'DRIVERDETAILS',
                attributetype: `DRIVERDETAILS-${nationalId}`,
                attributedetail: attributeDetail.replace(/"/g, '\\"'),
                isstepcompleted: false,
                completedoutsideapp: false,
                addedupdatedby: '',
                isreplacejson: '0',
                isdelete: false,
            },
        }

        const { data } = await internalAxios.post(
            '/buyselltransaction/api/saveupdatejourneyattribute',
            payload
        )
        return data
    }

    // API 8: Save Journey Attribute (for policy details)
    const saveJourneyPolicyAttribute = async (
        journeyId: string,
        nationalId: string,
        driverDetails: {
            fullname: string
            dob: string
            nationality: string
            nationalityCode: string
            kidsCount: string | null
            ninResponse: NinResponseData | null
        }
    ) => {
        const attributeDetail = JSON.stringify({
            ninResp: driverDetails.ninResponse?.response?.moduleformfielddata?.[0]?.fieldapidetails?.apiresponsevalueobj,
            txt_aminyPHDDDriverId: nationalId,
            txt_displaydriverFullName: driverDetails.fullname,
            txt_displayDriverDOB: driverDetails.dob,
            txt_NationalityText: driverDetails.nationalityCode,
            txt_MaritalStatusText: null,
            drd_drp_KidsDRopdown: driverDetails.kidsCount,
        })

        const payload: SaveJourneyAttributePayload = {
            journeyid: journeyId,
            journeystep: 'POLICYDETAILS',
            attributetype: `POLICYDETAILS-${nationalId}`,
            attributedetail: attributeDetail,
            isstepcompleted: false,
            completedoutsideapp: false,
            addedupdatedby: '',
            isreplacejson: '0',
            isdelete: false,
            param: {
                journeyid: journeyId,
                journeystep: 'POLICYDETAILS',
                attributetype: `POLICYDETAILS-${nationalId}`,
                attributedetail: attributeDetail.replace(/"/g, '\\"'),
                isstepcompleted: false,
                completedoutsideapp: false,
                addedupdatedby: '',
                isreplacejson: '0',
                isdelete: false,
            },
        }

        const { data } = await internalAxios.post(
            '/buyselltransaction/api/saveupdatejourneyattribute',
            payload
        )
        return data
    }

    // API 9: Save Journey Attribute (for vehicle details)
    const saveJourneyVehicleAttribute = async (
        journeyId: string,
        nationalId: string,
        vehicleDetails: {
            makeEng: string
            transmissionEng: string
            useOfVehicleEng: string
            seatingEng: string
            engineEng: string
            modelEng: string
            makeArabic: string
            transmissionArabic: string
            useOfVehicleArabic: string
            seatingArabic: string
            engineArabic: string
            modelArabic: string
        }
    ) => {
        const attributeDetail = JSON.stringify({
            make: vehicleDetails.makeEng,
            //"transmission": vehicleDetails.transmissionEng,
            useOfVehicle: vehicleDetails.useOfVehicleEng,
            seating: vehicleDetails.seatingEng,
            engine: vehicleDetails.engineEng,
            model: vehicleDetails.modelEng,
            makeArabic: vehicleDetails.makeArabic,
            transmissionArabic: vehicleDetails.transmissionArabic,
            useOfVehicleArabic: vehicleDetails.useOfVehicleArabic,
            seatingArabic: vehicleDetails.seatingArabic,
            engineArabic: vehicleDetails.engineArabic,
            modelArabic: vehicleDetails.modelArabic,
        })

        const payload: SaveJourneyAttributePayload = {
            journeyid: journeyId,
            journeystep: 'VEHICLEDETAILS',
            attributetype: `VEHICLEDETAILS-${nationalId}`,
            attributedetail: attributeDetail,
            isstepcompleted: false,
            completedoutsideapp: false,
            addedupdatedby: '',
            isreplacejson: '0',
            isdelete: false,
            param: {
                journeyid: journeyId,
                journeystep: 'VEHICLEDETAILS',
                attributetype: `VEHICLEDETAILS-${nationalId}`,
                attributedetail: attributeDetail.replace(/"/g, '\\"'),
                isstepcompleted: false,
                completedoutsideapp: false,
                addedupdatedby: '',
                isreplacejson: '0',
                isdelete: false,
            },
        }

        const { data } = await internalAxios.post(
            '/buyselltransaction/api/saveupdatejourneyattribute',
            payload
        )
        return data
    }

    // Main sequential execution
    const executeJourneyFlow = async (formData: GetCoveredFormData) => {
        try {
            // Step 1: Get Journey ID
            const journeyResponse = await getJourneyId()
            const journeyId = journeyResponse?.response?.journeyid
            updateJourney({ JOURNEYID: journeyId })

            // Check if national ID starts with 2
            const startsWithTwo = formData.nationalId.startsWith('2')

            let abiResponse = null
            let aibyiResponse = null
            let abynResponse = null
            let ninResponse = null
            let cibsResponse = null
            let cibcDateResponse = null
            let finalNinResponse = null
            let personInfo: PersonInfo = {}
            let addressInfo = null

            if (startsWithTwo) {
                // Step 2: GetModuleFormFieldAPIDetails - ABI (only for national IDs starting with 2)
                abiResponse = await getModuleFormFieldABI(formData.nationalId)
                const abiData =
                    abiResponse?.response?.moduleformfielddata[0]
                        ?.fieldapidetails?.apiresponsevalueobj
                updateJourney({
                    ...abiData,
                })
                updateJourney({
                    sequenceNo: formData.sequenceNo,
                    customNumber: formData.customNumber,
                    VehicleSelctedTab: formData.vehicleOption,
                })

                // Step 3: GetModuleFormFieldAPIDetails - AIBYI (only for national IDs starting with 2)
                aibyiResponse = await getModuleFormFieldAIBYI(
                    formData.nationalId,
                    formData.dob
                )
                const aibyiData =
                    aibyiResponse?.response?.moduleformfielddata[0]
                        ?.fieldapidetails?.apiresponsevalueobj
                updateJourney({ ...aibyiData })
                finalNinResponse = aibyiResponse

                // Extract data from AIBYI response for subsequent calls
                personInfo = aibyiData?.personBasicInfo || {}
                addressInfo =
                    abiData?.personNationalAddressInfo?.Addresses[0] || {}
            } else {
                // Step 2: GetModuleFormFieldAPIDetails - ABYN (only for national IDs starting with 1)
                abynResponse = await getModuleFormFieldABYN(formData.nationalId)
                const abynData =
                    abynResponse?.response?.moduleformfielddata[0]
                        ?.fieldapidetails?.apiresponsevalueobj
                updateJourney({ ...abynData })
                updateJourney({
                    sequenceNo: formData.sequenceNo,
                    customNumber: formData.customNumber,
                    VehicleSelctedTab: formData.vehicleOption,
                })
                // Step 3: GetModuleFormFieldAPIDetails - NIN (only for national IDs starting with 1)
                ninResponse = await getModuleFormFieldNIN(
                    formData.nationalId,
                    formData.dob
                )
                const ninData =
                    ninResponse?.response?.moduleformfielddata[0]
                        ?.fieldapidetails?.apiresponsevalueobj
                updateJourney({ ...ninData })
                finalNinResponse = ninResponse
                // Extract data from NIN response for subsequent calls
                personInfo = ninData?.personBasicInfo || {}
                addressInfo =
                    abynData?.personNationalAddressInfo?.Addresses[0] || {}
            }

            let vehicleDetails: VehicleInfo | null = null
            let vehicleCustomCardInfoValue: VehicleCustomCardInfo | null = null

            // for vehicle details - conditional based on sequenceNo
            if (formData.sequenceNo) {
                // Step 4: Get GetModuleFormFieldAPIDetails - for existing and ownership transfer
                cibsResponse = await getModuleFormFieldCIBS(
                    formData.nationalId,
                    formData.sequenceNo
                )
                const cibsData =
                    cibsResponse?.response?.moduleformfielddata[0]
                        ?.fieldapidetails?.apiresponsevalueobj

                vehicleDetails = cibsData?.vehicleInfo
                vehicleCustomCardInfoValue = cibsData?.vehicleCustomCardInfo

                // Remove vehicleCustomCardInfo if it exists and set vehicleInfo
                const { vehicleCustomCardInfo, ...restData } = cibsData || {}
                updateJourney({
                    ...restData,
                    vehicleInfo: cibsData?.vehicleInfo,
                    vehicleCustomCardInfo: undefined, // Remove new vehicle data
                })
            } else {
                // Step 4: Get GetModuleFormFieldAPIDetails - for new vehicle
                cibcDateResponse = await getModuleFormFieldCIBC(
                    formData.customNumber ?? '',
                    formData.modelYear ?? ''
                )
                const cibcData =
                    cibcDateResponse?.response?.moduleformfielddata[0]
                        ?.fieldapidetails?.apiresponsevalueobj

                vehicleCustomCardInfoValue = cibcData?.vehicleCustomCardInfo
                vehicleDetails = cibcData?.vehicleCustomCardInfo?.vehicleInfo

                // Remove vehicleInfo if it exists and set vehicleCustomCardInfo
                const { vehicleInfo, ...restData } = cibcData || {}
                updateJourney({
                    ...restData,
                    vehicleCustomCardInfo: cibcData?.vehicleCustomCardInfo,
                    vehicleInfo: undefined, // Remove existing vehicle data
                })
            }
            // Extract data for subsequent calls (with fallback values)
            const firstname = personInfo.firstNameT || ''
            const lastname = personInfo.familyNameT || ''
            const middlename = personInfo.fatherNameT || ''
            const fullname =
                personInfo.fullname ||
                `${firstname} ${middlename} ${lastname}`.trim()
            let gender: string = personInfo.sexCode || ''
            const countrycode = startsWithTwo ? personInfo?.countrycode : null
            if (gender) {
                gender =
                    gender.toLowerCase() === 'male'
                        ? 'M'
                        : gender.toLowerCase() === 'female'
                          ? 'F'
                          : ''
            }
            const maritalstatus = personInfo.maritalstatus || ''
            const nationality = personInfo.nationality || '207'
            const nationalityCode = formData.nationalId
                .toString()
                .startsWith('1')
                ? '113'
                : personInfo?.nationalityCode || ''
            const kidsCount =
                maritalstatus == '2' ? '1' : maritalstatus == '1' ? '0' : null

            // for vehicle details
            const makeEng = vehicleDetails?.makeCode || ''
            const transmissionEng = ''
            const useOfVehicleEng =
                vehicleCustomCardInfoValue?.vehcileTypeCode || ''
            const seatingEng = vehicleDetails?.capacity || ''
            const engineEng = vehicleDetails?.cylinder || ''
            const modelEng = vehicleDetails?.modelCode || ''

            const makeArabic = vehicleDetails?.make || ''
            const transmissionArabic = ''
            const useOfVehicleArabic = vehicleDetails?.vehicleClassDescAr || ''
            const seatingArabic = vehicleDetails?.capacity || ''
            const engineArabic = vehicleDetails?.cyliner || ''
            const modelArabic = vehicleDetails?.modelCode || ''
            // Step 5: AddProspect
            const prospectResponse = await addProspect(journeyId, {
                firstname,
                lastname,
                middlename,
                fullname,
                mobileno: formData.mobile,
                dob: formData.dob,
                gender,
                maritalstatus,
                nationalId: formData.nationalId,
                emailid: formData.email,
                countrycode: countrycode || null,
            })
            const prospectId = prospectResponse?.response[0]?.prospectid
            updateJourney({ PROSPECTID: prospectId })
            // Step 6: Prospect Address (if address data available from previous response)
            // const addressInfo =
            //     aibyiResponse?.response?.executedapiresponse?.address || {}
            if (prospectId && addressInfo) {
                await addProspectAddress(prospectId, {
                    addressLine1: addressInfo.fullAddressNameEn || '',
                    addressLine2: addressInfo.fullAddressNameAr || '',
                    latitude: addressInfo.latitude || '',
                    longitude: addressInfo.longitude || '',
                    cityName: addressInfo.City_L2 || '',
                    addressLine4: addressInfo.Latitude,
                    addressLine5: addressInfo.Longitude,
                    stateName: addressInfo.District_L2 || '',
                    pinCode: addressInfo.ShortAddress || '',
                })
            }

            // Step 7: Save Journey Attribute
            const journeyAttributeResponse = await saveJourneyAttribute(
                journeyId,
                formData.nationalId,
                {
                    fullname,
                    dob: formData.dob,
                    nationality,
                }
            )

            updateJourney({
                NationalID: formData.nationalId,
            })

            // Step 8: Save Policy Details
            const journeyPolicyDetails = await saveJourneyPolicyAttribute(
                journeyId,
                formData.nationalId,
                {
                    fullname,
                    dob: formData.dob,
                    nationality,
                    nationalityCode,
                    kidsCount,
                    ninResponse: finalNinResponse,
                }
            )

            // Step 9: Save VehicleInfo Details

            const journeyVehicleDetails = await saveJourneyVehicleAttribute(
                journeyId,
                formData.nationalId,
                {
                    makeEng,
                    transmissionEng,
                    useOfVehicleEng,
                    seatingEng,
                    engineEng,
                    modelEng,
                    makeArabic,
                    transmissionArabic,
                    useOfVehicleArabic,
                    seatingArabic,
                    engineArabic,
                    modelArabic,
                }
            )

            return {
                journeyResponse,
                abiResponse,
                aibyiResponse,
                prospectResponse,
                journeyAttributeResponse,
                journeyPolicyDetails,
                journeyVehicleDetails,
            }
        } catch (error) {
            console.error('Journey flow error:', error)
            throw error
        }
    }

    const journeyMutation = useMutation({
        mutationFn: executeJourneyFlow,
    })

    return {
        journeyMutation,
    }
}
