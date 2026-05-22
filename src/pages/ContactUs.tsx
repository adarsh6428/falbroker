import {
    FormAttachFileInput,
    FormDropdown,
    FormMobileNumberInput,
    FormTextField,
} from 'src/components'
import SponserSlider from './SponserSlider'
import { useContactFormValidation } from './hooks/useContactFormValidation'

export const ContactUs = () => {
    const { form, handleSubmit } = useContactFormValidation()
    const { control } = form

    const countryOptions = [
        { code: '+966', display: '+966' },
        { code: '+971', display: '+971' },
        { code: '+1', display: '+1' },
    ]

    const inquiryOptions = [
        { code: 'general', display: 'General Inquiry' },
        { code: 'claim', display: 'Claim Support' },
        { code: 'policy', display: 'Policy Question' },
        { code: 'technical', display: 'Technical Issue' },
        { code: 'other', display: 'Other' },
    ]

    return (
        <>
            <div className="w-full p-6 md:p-16 bg-[url('/assets/images/common-bg-header.svg')] bg-cover bg-center">
                <div className=" rounded-2xl bg-white px-4 py-12 shadow-md">
                    <div className="mx-auto max-w-5xl">
                        <div className="text-center mb-6">
                            <h1 className=" text-xl lg:text-2xl xl:text-4xl font-semibold text-indigo-900">
                                We're Here to Help
                            </h1>
                            <p className="mt-2 text-sm xl:text-xl text-gray-500 font-normal">
                                Our team is here to answer your questions and
                                support you at every step
                            </p>
                        </div>
                        {/* Contact Form Section */}
                        <form onSubmit={handleSubmit} className="px-8 py-2">
                            {/* First Row - First Name & Last Name */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                                <FormTextField
                                    label="First name"
                                    name="firstName"
                                    control={control}
                                    placeholder="Enter first name"
                                    className="bg-white"
                                    required
                                />
                                <FormTextField
                                    label="Last name"
                                    name="lastName"
                                    control={control}
                                    placeholder="Enter last name"
                                    className="bg-white"
                                    required
                                />
                            </div>

                            {/* Second Row - Email & Phone */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                                <FormTextField
                                    label="Email"
                                    name="email"
                                    type="email"
                                    className="bg-white"
                                    control={control}
                                    placeholder="Enter email id"
                                    required
                                />
                                <FormMobileNumberInput
                                    control={control}
                                    name="phoneNumber"
                                    label="Phone number"
                                    countryCodeName="countryCode"
                                    countryOptions={countryOptions}
                                    placeholder="5XXXXXXXX"
                                />
                            </div>

                            {/* Third Row - Type of Inquiry & File Upload */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                                <FormDropdown
                                    label="Type of Inquiry"
                                    name="inquiryType"
                                    control={control}
                                    options={inquiryOptions}
                                    placeholder="Select inquiry type"
                                    className="bg-white"
                                    required
                                />
                                <FormAttachFileInput
                                    label="Attach File"
                                    name="attachedFile"
                                    control={control}
                                    placeholder="No file chosen"
                                />
                            </div>

                            {/* Fourth Row - Inquiry Details */}
                            <div className="mb-4">
                                <FormTextField
                                    label="Inquiry Details"
                                    name="inquiryDetails"
                                    control={control}
                                    placeholder="Leave us a message..."
                                    className="bg-white"
                                    multiline
                                    rows={3}
                                    required
                                />
                            </div>

                            {/* Submit Button */}
                            <div className="flex justify-center">
                                <button
                                    type="submit"
                                    className="w-full  px-12 py-2 bg-primary text-white rounded-md font-medium hover:bg-primary-600 transition-colors"
                                >
                                    Send
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {/* Authorized & Sponsors Section */}
            <SponserSlider />
        </>
    )
}
