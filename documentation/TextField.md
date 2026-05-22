# TextField Component

A versatile text input component that supports both standalone usage and seamless React Hook Form integration.

## Overview

The TextField component provides two variants:

- **`TextField`** - Standalone component for use without form libraries
- **`FormTextField`** - React Hook Form integrated version using `useController`

## Features

- Single-line text input and multiline textarea support
- Multiple input types (text, password, email, number, tel, url, search, date, time, datetime-local)
- Required field indicator (red asterisk)
- Blue border focus state with ring effect
- Error and helper text display
- Full accessibility support (aria attributes, label association)
- Customizable styling via className props
- Forward ref support for DOM access

## Installation

Import from the common components:

```tsx
import { TextField, FormTextField } from '@/components/common/TextField'
```

## Props

### TextFieldProps

| Prop                 | Type      | Default  | Description                                  |
| -------------------- | --------- | -------- | -------------------------------------------- |
| `label`              | `string`  | -        | Label text displayed above the input         |
| `helperText`         | `string`  | -        | Helper text displayed below the input        |
| `error`              | `string`  | -        | Error message displayed below the input      |
| `required`           | `boolean` | `false`  | Shows red asterisk next to label             |
| `fullWidth`          | `boolean` | `true`   | Makes input take full container width        |
| `containerClassName` | `string`  | `""`     | CSS class for the wrapper div                |
| `labelClassName`     | `string`  | `""`     | CSS class for the label element              |
| `inputClassName`     | `string`  | `""`     | CSS class for the input element              |
| `multiline`          | `boolean` | `false`  | Renders as textarea instead of input         |
| `rows`               | `number`  | `4`      | Number of rows for textarea (when multiline) |
| `type`               | `string`  | `"text"` | Input type (text, password, email, etc.)     |

Additionally accepts all standard HTML input attributes except `type` (use the `type` prop instead).

### FormTextFieldProps

Extends `TextFieldProps` (excluding `name`, `error`, `value`, `onChange`, `onBlur`) with React Hook Form's `UseControllerProps`:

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
import { TextField } from '@/components/common/TextField'
import { useState } from 'react'

function BasicExample() {
    const [value, setValue] = useState('')

    return (
        <TextField
            label="Email Address"
            name="email"
            type="email"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter your email"
            required
        />
    )
}
```

### With Error State

```tsx
import { TextField } from '@/components/common/TextField'

function ErrorExample() {
    return (
        <TextField
            label="Username"
            name="username"
            value="ab"
            error="Username must be at least 3 characters"
            required
        />
    )
}
```

### With Helper Text

```tsx
import { TextField } from '@/components/common/TextField'

function HelperTextExample() {
    return (
        <TextField
            label="Password"
            name="password"
            type="password"
            helperText="Must contain at least 8 characters"
            required
        />
    )
}
```

### Multiline Textarea

```tsx
import { TextField } from '@/components/common/TextField'

function TextareaExample() {
    return (
        <TextField
            label="Description"
            name="description"
            multiline
            rows={6}
            placeholder="Enter a detailed description..."
        />
    )
}
```

### React Hook Form Integration

#### With FormProvider

```tsx
import { FormProvider, useForm } from 'react-hook-form'
import { FormTextField } from '@/components/common/TextField'

interface FormData {
    email: string
    password: string
}

function FormProviderExample() {
    const methods = useForm<FormData>()

    const onSubmit = (data: FormData) => {
        console.log(data)
    }

    return (
        <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)}>
                <FormTextField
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

                <FormTextField
                    name="password"
                    label="Password"
                    type="password"
                    rules={{
                        required: 'Password is required',
                        minLength: {
                            value: 8,
                            message: 'Password must be at least 8 characters',
                        },
                    }}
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
import { FormTextField } from '@/components/common/TextField'

interface FormData {
    firstName: string
    lastName: string
}

function ControlPropExample() {
    const { control, handleSubmit } = useForm<FormData>()

    const onSubmit = (data: FormData) => {
        console.log(data)
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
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

            <button type="submit">Submit</button>
        </form>
    )
}
```

### Different Input Types

```tsx
import { TextField } from '@/components/common/TextField'

function InputTypesExample() {
    return (
        <div>
            <TextField label="Text" name="text" type="text" />
            <TextField label="Email" name="email" type="email" />
            <TextField label="Password" name="password" type="password" />
            <TextField label="Number" name="number" type="number" />
            <TextField label="Phone" name="phone" type="tel" />
            <TextField label="URL" name="url" type="url" />
            <TextField label="Search" name="search" type="search" />
            <TextField label="Date" name="date" type="date" />
            <TextField label="Time" name="time" type="time" />
            <TextField label="DateTime" name="datetime" type="datetime-local" />
        </div>
    )
}
```

### Custom Styling

```tsx
import { TextField } from '@/components/common/TextField'

function CustomStyleExample() {
    return (
        <TextField
            label="Custom Styled Input"
            name="custom"
            containerClassName="mb-4 p-2 bg-gray-50 rounded"
            labelClassName="text-blue-600 font-bold"
            inputClassName="border-2 border-blue-300"
            fullWidth={false}
        />
    )
}
```

## Accessibility

The TextField component includes built-in accessibility features:

- **Label Association**: The `htmlFor` attribute links the label to the input
- **Error Announcements**: Error messages use `role="alert"` for screen reader announcements
- **ARIA Attributes**:
    - `aria-invalid` is set when there's an error
    - `aria-describedby` references error or helper text
- **Required Indicator**: Visual asterisk indicates required fields

## Styling

The component uses the following CSS classes from `form.css`:

- `.form-input` - Base input styling
- `.form-textarea` - Textarea-specific styling
- `.form-error` - Error message styling
- `.form-helper` - Helper text styling
- `.error` - Error state border color

Focus states use Tailwind classes:

- `focus:border-blue-500` - Blue border on focus
- `focus:ring-2 focus:ring-blue-500/20` - Blue ring effect on focus
