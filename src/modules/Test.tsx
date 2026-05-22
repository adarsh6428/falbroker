import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import RiyalSvg from '../assets/svgs'
import { Dropdown, FormDropdown } from '../components/common/Dropdown'
import { FormTextField, TextField } from '../components/common/TextField'

// Form data type for React Hook Form example
interface FormData {
    firstName: string
    lastName: string
    email: string
    country: string
    role: string
    bio: string
}

// Dropdown options
const countryOptions = [
    { code: 'us', display: 'United States' },
    { code: 'uk', display: 'United Kingdom' },
    { code: 'ca', display: 'Canada' },
    { code: 'au', display: 'Australia' },
]

const roleOptions = [
    { code: 'admin', display: 'Administrator' },
    { code: 'user', display: 'User' },
    { code: 'guest', display: 'Guest' },
    { code: 'moderator', display: 'Moderator', disabled: true },
]

const Test = () => {
    // State for standalone components (without React Hook Form)
    const [standaloneValues, setStandaloneValues] = useState({
        username: '',
        email: '',
        category: '',
        priority: '',
        dob: '',
        password: '',
        amount: '',
    })

    // React Hook Form setup
    const methods = useForm<FormData>({
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            country: '',
            role: '',
            bio: '',
        },
    })

    const handleStandaloneChange = (field: string, value: string) => {
        setStandaloneValues((prev) => ({ ...prev, [field]: value }))
    }

    const onSubmit = (data: FormData) => {
        console.log('Form submitted:', data)
        alert(`Form submitted!\n${JSON.stringify(data, null, 2)}`)
    }

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-8">Component Test Page</h1>

            {/* Section 1: Standalone Components (Without React Hook Form) */}
            <section className="mb-12">
                <h2 className="text-xl font-semibold mb-4 pb-2 border-b">
                    1. Standalone Components (Without React Hook Form)
                </h2>

                <div className="space-y-6">
                    {/* TextField Examples */}
                    <div>
                        <h3 className="text-lg font-medium mb-3">
                            TextField Examples
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            <TextField
                                label="Username"
                                name="username"
                                value={standaloneValues.username}
                                onChange={(e) =>
                                    handleStandaloneChange(
                                        'username',
                                        e.target.value
                                    )
                                }
                                placeholder="Enter username"
                                required
                                helperText="Choose a unique username"
                            />
                            <TextField
                                label="DOB"
                                name="dob"
                                value={standaloneValues.dob}
                                onChange={(e) =>
                                    handleStandaloneChange(
                                        'dob',
                                        e.target.value
                                    )
                                }
                                placeholder="Enter date of birth"
                                required
                                type="date"
                            />
                            <TextField
                                label="Password"
                                name="password"
                                value={standaloneValues.password}
                                onChange={(e) =>
                                    handleStandaloneChange(
                                        'password',
                                        e.target.value
                                    )
                                }
                                placeholder="Enter password"
                                required
                                type="password"
                                showPasswordToggle={true}
                            />
                            <TextField
                                label="Amount"
                                name="amount"
                                value={standaloneValues.amount}
                                onChange={(e) =>
                                    handleStandaloneChange(
                                        'amount',
                                        e.target.value
                                    )
                                }
                                placeholder="Enter amount"
                                required
                                type="number"
                                isAmount={true}
                                inputClassName="text-red-500"
                            />

                            <TextField
                                label="Email"
                                name="email"
                                type="email"
                                value={standaloneValues.email}
                                onChange={(e) =>
                                    handleStandaloneChange(
                                        'email',
                                        e.target.value
                                    )
                                }
                                placeholder="Enter email address"
                                required
                                endIcon={{
                                    icon: (
                                        <RiyalSvg
                                            height="1em"
                                            width="1em"
                                            fill="currentColor"
                                        />
                                    ),
                                    onClick: () =>
                                        console.log('End icon clicked'),
                                    onMouseEnter: () =>
                                        console.log('Mouse entered end icon'),
                                    onMouseLeave: () =>
                                        console.log('Mouse left end icon'),
                                    ariaLabel: 'End icon',
                                }}
                                startIcon={{
                                    icon: (
                                        <RiyalSvg
                                            height="1em"
                                            width="1em"
                                            fill="currentColor"
                                        />
                                    ),
                                    onClick: () =>
                                        console.log('Start icon clicked'),
                                    onMouseEnter: () =>
                                        console.log('Mouse entered start icon'),
                                    onMouseLeave: () =>
                                        console.log('Mouse left start icon'),
                                    ariaLabel: 'Start icon',
                                }}
                            />
                        </div>

                        {/* TextField with error */}
                        <div className="mt-4">
                            <TextField
                                label="With Error State"
                                name="errorExample"
                                value="invalid"
                                error="This field has an error"
                                required
                            />
                        </div>
                    </div>

                    {/* Dropdown Examples */}
                    <div>
                        <h3 className="text-lg font-medium mb-3">
                            Dropdown Examples
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            <Dropdown
                                label="Category (Clearable)"
                                name="category"
                                options={[
                                    { code: 'tech', display: 'Technology' },
                                    { code: 'health', display: 'Healthcare' },
                                    { code: 'finance', display: 'Finance' },
                                    { code: 'education', display: 'Education' },
                                ]}
                                value={standaloneValues.category}
                                onChange={(e) =>
                                    handleStandaloneChange('category', e)
                                }
                                placeholder="Select a category"
                                required
                                clearable
                            />

                            <Dropdown
                                label="Priority (Clearable)"
                                name="priority"
                                options={[
                                    { code: 'low', display: 'Low' },
                                    { code: 'medium', display: 'Medium' },
                                    { code: 'high', display: 'High' },
                                ]}
                                value={standaloneValues.priority}
                                onChange={(e) =>
                                    handleStandaloneChange('priority', e)
                                }
                                placeholder="Select priority"
                                helperText="Choose the task priority level"
                                clearable
                            />
                        </div>

                        {/* Dropdown with error */}
                        <div className="mt-4">
                            <Dropdown
                                label="With Error State"
                                name="errorDropdown"
                                options={[
                                    { code: '1', display: 'Option 1' },
                                    { code: '2', display: 'Option 2' },
                                ]}
                                onChange={(e) =>
                                    handleStandaloneChange('errorDropdown', e)
                                }
                                value=""
                                error="Please select an option"
                                required
                            />
                        </div>
                    </div>

                    {/* Current standalone values display */}
                    <div className="p-4 bg-gray-100 rounded">
                        <h4 className="font-medium mb-2">
                            Current Standalone Values:
                        </h4>
                        <pre className="text-sm">
                            {JSON.stringify(standaloneValues, null, 2)}
                        </pre>
                    </div>
                </div>
            </section>

            {/* Section 2: React Hook Form Integration */}
            <section className="mb-12">
                <h2 className="text-xl font-semibold mb-4 pb-2 border-b">
                    2. React Hook Form Integration
                </h2>

                <FormProvider {...methods}>
                    <form
                        onSubmit={methods.handleSubmit(onSubmit)}
                        className="space-y-6"
                    >
                        {/* FormTextField Examples */}
                        <div>
                            <p className="text-xl font-medium mb-3">
                                FormTextField Examples
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                                <FormTextField
                                    name="firstName"
                                    label="First Name"
                                    placeholder="Enter first name"
                                    rules={{
                                        required: 'First name is required',
                                    }}
                                    required
                                />

                                <FormTextField
                                    name="lastName"
                                    label="Last Name"
                                    placeholder="Enter last name"
                                    rules={{
                                        required: 'Last name is required',
                                    }}
                                    required
                                />
                            </div>

                            <div className="mt-4">
                                <FormTextField
                                    name="email"
                                    label="Email Address"
                                    type="email"
                                    placeholder="Enter email"
                                    rules={{
                                        required: 'Email is required',
                                        pattern: {
                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                            message: 'Invalid email address',
                                        },
                                    }}
                                    required
                                />
                            </div>

                            <div className="mt-4">
                                <FormTextField
                                    name="bio"
                                    label="Bio"
                                    placeholder="Tell us about yourself..."
                                    multiline
                                    rows={4}
                                    helperText="Max 500 characters"
                                />
                            </div>
                        </div>

                        {/* FormDropdown Examples */}
                        <div>
                            <h3 className="text-lg font-medium mb-3">
                                FormDropdown Examples
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                <FormDropdown
                                    name="country"
                                    label="Country (Clearable)"
                                    options={countryOptions}
                                    placeholder="Select your country"
                                    rules={{ required: 'Country is required' }}
                                    required
                                    clearable
                                />

                                <FormDropdown
                                    name="role"
                                    label="Role (Clearable)"
                                    options={roleOptions}
                                    placeholder="Select your role"
                                    rules={{ required: 'Role is required' }}
                                    required
                                    clearable
                                    helperText="Moderator role is currently unavailable"
                                />
                            </div>
                        </div>

                        {/* Form Actions */}
                        <div className="flex gap-4 pt-4 border-t">
                            <button
                                type="submit"
                                className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                            >
                                Submit Form
                            </button>
                            <button
                                type="button"
                                onClick={() => methods.reset()}
                                className="px-6 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
                            >
                                Reset Form
                            </button>
                        </div>

                        {/* Form state display */}
                        <div className="p-4 bg-gray-100 rounded">
                            <h4 className="font-medium mb-2">
                                Current Form Values:
                            </h4>
                            <pre className="text-sm">
                                {JSON.stringify(methods.watch(), null, 2)}
                            </pre>
                        </div>
                    </form>
                </FormProvider>
            </section>

            {/* Section 3: Using control prop directly */}
            <section>
                <h2 className="text-xl font-semibold mb-4 pb-2 border-b">
                    3. Using Control Prop Directly
                </h2>
                <p className="text-gray-600 mb-4">
                    Alternative approach without FormProvider - pass control
                    directly to components.
                </p>

                <div className="grid grid-cols-2 gap-4">
                    <FormTextField
                        control={methods.control}
                        name="firstName"
                        label="First Name (via control)"
                        placeholder="Same field, different approach"
                        rules={{ required: 'Required' }}
                        required
                    />

                    <FormDropdown
                        control={methods.control}
                        name="country"
                        label="Country (via control)"
                        options={countryOptions}
                        placeholder="Same field, different approach"
                        rules={{ required: 'Required' }}
                        required
                        clearable
                    />
                </div>
            </section>
        </div>
    )
}

export default Test
