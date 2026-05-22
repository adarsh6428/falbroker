# Dropdown Component

A select/dropdown component that supports both standalone usage and seamless React Hook Form integration.

## Overview

The Dropdown component provides two variants:

- **`Dropdown`** - Standalone component for use without form libraries
- **`FormDropdown`** - React Hook Form integrated version using `useController`

## Features

- Configurable options with value/label pairs
- Placeholder option support
- Required field indicator (red asterisk)
- Blue border focus state with ring effect
- Error and helper text display
- Disabled options support
- Full accessibility support (aria attributes, label association)
- Customizable styling via className props
- Forward ref support for DOM access

## Installation

Import from the common components:

```tsx
import { Dropdown, FormDropdown } from '@/components/common/Dropdown'
import type { DropdownOption } from '@/components/common/Dropdown'
```

## Types

### DropdownOption

```tsx
type DropdownOption = {
    value: string // The value submitted with the form
    label: string // The display text shown to users
    disabled?: boolean // Whether the option is disabled
}
```

## Props

### DropdownProps

| Prop                 | Type               | Default  | Description                                   |
| -------------------- | ------------------ | -------- | --------------------------------------------- |
| `label`              | `string`           | -        | Label text displayed above the dropdown       |
| `options`            | `DropdownOption[]` | Required | Array of options to display                   |
| `placeholder`        | `string`           | -        | Placeholder text shown when no value selected |
| `helperText`         | `string`           | -        | Helper text displayed below the dropdown      |
| `error`              | `string`           | -        | Error message displayed below the dropdown    |
| `required`           | `boolean`          | `false`  | Shows red asterisk next to label              |
| `fullWidth`          | `boolean`          | `true`   | Makes dropdown take full container width      |
| `containerClassName` | `string`           | `""`     | CSS class for the wrapper div                 |
| `labelClassName`     | `string`           | `""`     | CSS class for the label element               |
| `selectClassName`    | `string`           | `""`     | CSS class for the select element              |

Additionally accepts all standard HTML select attributes except `children`.

### FormDropdownProps

Extends `DropdownProps` (excluding `name`, `error`, `value`, `onChange`, `onBlur`) with React Hook Form's `UseControllerProps`:

| Prop               | Type         | Required | Description                                      |
| ------------------ | ------------ | -------- | ------------------------------------------------ |
| `name`             | `Path<T>`    | Yes      | Field name for form registration                 |
| `control`          | `Control<T>` | No       | Form control object (optional with FormProvider) |
| `rules`            | `object`     | No       | Validation rules                                 |
| `defaultValue`     | `any`        | No       | Default field value                              |
| `shouldUnregister` | `boolean`    | No       | Unregister field on unmount                      |

## Usage Examples

### Basic Standalone Usage

```tsx
import { Dropdown } from '@/components/common/Dropdown'
import { useState } from 'react'

const countryOptions = [
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' },
    { value: 'au', label: 'Australia' },
]

function BasicExample() {
    const [country, setCountry] = useState('')

    return (
        <Dropdown
            label="Country"
            name="country"
            options={countryOptions}
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Select a country"
            required
        />
    )
}
```

### With Error State

```tsx
import { Dropdown } from '@/components/common/Dropdown'

function ErrorExample() {
    return (
        <Dropdown
            label="Category"
            name="category"
            options={[
                { value: 'tech', label: 'Technology' },
                { value: 'health', label: 'Healthcare' },
            ]}
            value=""
            error="Please select a category"
            required
        />
    )
}
```

### With Helper Text

```tsx
import { Dropdown } from '@/components/common/Dropdown'

function HelperTextExample() {
    return (
        <Dropdown
            label="Priority"
            name="priority"
            options={[
                { value: 'low', label: 'Low' },
                { value: 'medium', label: 'Medium' },
                { value: 'high', label: 'High' },
            ]}
            helperText="Select the priority level for this task"
        />
    )
}
```

### With Disabled Options

```tsx
import { Dropdown } from '@/components/common/Dropdown'

function DisabledOptionsExample() {
    return (
        <Dropdown
            label="Subscription Plan"
            name="plan"
            options={[
                { value: 'free', label: 'Free' },
                { value: 'basic', label: 'Basic - $9/mo' },
                { value: 'pro', label: 'Pro - $29/mo' },
                {
                    value: 'enterprise',
                    label: 'Enterprise (Coming Soon)',
                    disabled: true,
                },
            ]}
            placeholder="Choose a plan"
        />
    )
}
```

### React Hook Form Integration

#### With FormProvider

```tsx
import { FormProvider, useForm } from 'react-hook-form'
import { FormDropdown } from '@/components/common/Dropdown'

interface FormData {
    country: string
    state: string
}

const countryOptions = [
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' },
]

const stateOptions = [
    { value: 'ny', label: 'New York' },
    { value: 'ca', label: 'California' },
    { value: 'tx', label: 'Texas' },
]

function FormProviderExample() {
    const methods = useForm<FormData>()

    const onSubmit = (data: FormData) => {
        console.log(data)
    }

    return (
        <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)}>
                <FormDropdown
                    name="country"
                    label="Country"
                    options={countryOptions}
                    placeholder="Select country"
                    rules={{ required: 'Country is required' }}
                    required
                />

                <FormDropdown
                    name="state"
                    label="State"
                    options={stateOptions}
                    placeholder="Select state"
                    rules={{ required: 'State is required' }}
                    required
                />

                <button type="submit">Submit</button>
            </form>
        </FormProvider>
    )
}
```

#### With Control Prop

```tsx
import { useForm } from 'react-hook-form'
import { FormDropdown } from '@/components/common/Dropdown'

interface FormData {
    department: string
    role: string
}

function ControlPropExample() {
    const { control, handleSubmit } = useForm<FormData>()

    const onSubmit = (data: FormData) => {
        console.log(data)
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <FormDropdown
                control={control}
                name="department"
                label="Department"
                options={[
                    { value: 'engineering', label: 'Engineering' },
                    { value: 'design', label: 'Design' },
                    { value: 'marketing', label: 'Marketing' },
                    { value: 'sales', label: 'Sales' },
                ]}
                placeholder="Select department"
                rules={{ required: 'Department is required' }}
                required
            />

            <FormDropdown
                control={control}
                name="role"
                label="Role"
                options={[
                    { value: 'manager', label: 'Manager' },
                    { value: 'senior', label: 'Senior' },
                    { value: 'junior', label: 'Junior' },
                    { value: 'intern', label: 'Intern' },
                ]}
                placeholder="Select role"
                rules={{ required: 'Role is required' }}
                required
            />

            <button type="submit">Submit</button>
        </form>
    )
}
```

### Dynamic Options

```tsx
import { useForm } from 'react-hook-form'
import { FormDropdown } from '@/components/common/Dropdown'
import { useState, useEffect } from 'react'

interface FormData {
    category: string
    subcategory: string
}

function DynamicOptionsExample() {
    const { control, watch, setValue } = useForm<FormData>()
    const selectedCategory = watch('category')
    const [subcategories, setSubcategories] = useState<DropdownOption[]>([])

    const categories = [
        { value: 'electronics', label: 'Electronics' },
        { value: 'clothing', label: 'Clothing' },
        { value: 'books', label: 'Books' },
    ]

    const subcategoryMap: Record<string, DropdownOption[]> = {
        electronics: [
            { value: 'phones', label: 'Phones' },
            { value: 'laptops', label: 'Laptops' },
            { value: 'tablets', label: 'Tablets' },
        ],
        clothing: [
            { value: 'shirts', label: 'Shirts' },
            { value: 'pants', label: 'Pants' },
            { value: 'shoes', label: 'Shoes' },
        ],
        books: [
            { value: 'fiction', label: 'Fiction' },
            { value: 'nonfiction', label: 'Non-Fiction' },
            { value: 'technical', label: 'Technical' },
        ],
    }

    useEffect(() => {
        if (selectedCategory) {
            setSubcategories(subcategoryMap[selectedCategory] || [])
            setValue('subcategory', '') // Reset subcategory when category changes
        }
    }, [selectedCategory])

    return (
        <form>
            <FormDropdown
                control={control}
                name="category"
                label="Category"
                options={categories}
                placeholder="Select category"
                required
            />

            <FormDropdown
                control={control}
                name="subcategory"
                label="Subcategory"
                options={subcategories}
                placeholder="Select subcategory"
                disabled={!selectedCategory}
                required
            />
        </form>
    )
}
```

### Custom Styling

```tsx
import { Dropdown } from '@/components/common/Dropdown'

function CustomStyleExample() {
    return (
        <Dropdown
            label="Custom Styled Dropdown"
            name="custom"
            options={[
                { value: '1', label: 'Option 1' },
                { value: '2', label: 'Option 2' },
            ]}
            containerClassName="mb-4 p-2 bg-gray-50 rounded"
            labelClassName="text-blue-600 font-bold"
            selectClassName="border-2 border-blue-300"
            fullWidth={false}
        />
    )
}
```

### Complete Form Example

```tsx
import { useForm } from 'react-hook-form'
import { FormTextField } from '@/components/common/TextField'
import { FormDropdown } from '@/components/common/Dropdown'

interface UserFormData {
    firstName: string
    lastName: string
    email: string
    country: string
    role: string
}

function CompleteFormExample() {
    const { control, handleSubmit } = useForm<UserFormData>()

    const onSubmit = (data: UserFormData) => {
        console.log('Form submitted:', data)
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <FormTextField
                    control={control}
                    name="firstName"
                    label="First Name"
                    rules={{ required: 'First name is required' }}
                    required
                />

                <FormTextField
                    control={control}
                    name="lastName"
                    label="Last Name"
                    rules={{ required: 'Last name is required' }}
                    required
                />
            </div>

            <FormTextField
                control={control}
                name="email"
                label="Email"
                type="email"
                rules={{
                    required: 'Email is required',
                    pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                    },
                }}
                required
            />

            <div className="grid grid-cols-2 gap-4">
                <FormDropdown
                    control={control}
                    name="country"
                    label="Country"
                    options={[
                        { value: 'us', label: 'United States' },
                        { value: 'uk', label: 'United Kingdom' },
                        { value: 'ca', label: 'Canada' },
                    ]}
                    placeholder="Select country"
                    rules={{ required: 'Country is required' }}
                    required
                />

                <FormDropdown
                    control={control}
                    name="role"
                    label="Role"
                    options={[
                        { value: 'admin', label: 'Administrator' },
                        { value: 'user', label: 'User' },
                        { value: 'guest', label: 'Guest' },
                    ]}
                    placeholder="Select role"
                    rules={{ required: 'Role is required' }}
                    required
                />
            </div>

            <button
                type="submit"
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
                Submit
            </button>
        </form>
    )
}
```

## Accessibility

The Dropdown component includes built-in accessibility features:

- **Label Association**: The `htmlFor` attribute links the label to the select
- **Error Announcements**: Error messages use `role="alert"` for screen reader announcements
- **ARIA Attributes**:
    - `aria-invalid` is set when there's an error
    - `aria-describedby` references error or helper text
- **Required Indicator**: Visual asterisk indicates required fields
- **Keyboard Navigation**: Full keyboard support via native select element

## Styling

The component uses the following CSS classes from `form.css`:

- `.form-select` - Base select styling
- `.form-error` - Error message styling
- `.form-helper` - Helper text styling
- `.error` - Error state border color

Focus states use Tailwind classes:

- `focus:border-blue-500` - Blue border on focus
- `focus:ring-2 focus:ring-blue-500/20` - Blue ring effect on focus

## Comparison: Dropdown vs TextField

| Feature            | TextField              | Dropdown                   |
| ------------------ | ---------------------- | -------------------------- |
| Input Type         | Text input / Textarea  | Select dropdown            |
| Options            | N/A                    | Array of value/label pairs |
| Placeholder        | Input placeholder text | Disabled first option      |
| Multiline          | Yes (textarea mode)    | No                         |
| Form Integration   | FormTextField          | FormDropdown               |
| Required Indicator | Red asterisk           | Red asterisk               |
| Focus Style        | Blue border + ring     | Blue border + ring         |
