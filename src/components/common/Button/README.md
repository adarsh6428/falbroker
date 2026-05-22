# Button Component

A reusable button component that matches the Figma design system with support for multiple variants and icons.

## Features

- Three variants: `filled` (default), `outlined`, and `text`
- Support for start and end icons
- Three sizes: `small`, `medium` (default), and `large`
- Loading state with spinner
- Full width option
- Disabled state
- Follows design system colors from variables.css

## Usage

### Basic Button

```tsx
import Button from '@/components/common/Button/Button'
;<Button>Click me</Button>
```

### With Variants

```tsx
// Filled (default)
<Button variant="filled">Filled Button</Button>

// Outlined
<Button variant="outlined">Outlined Button</Button>

// Text
<Button variant="text">Text Button</Button>
```

### With Icons

```tsx
import Button from '@/components/common/Button/Button'

const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
  </svg>
)

const ArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
)

// Start Icon
<Button startIcon={<PlusIcon />}>Add Item</Button>

// End Icon
<Button endIcon={<ArrowIcon />}>Continue</Button>

// Both Icons
<Button startIcon={<PlusIcon />} endIcon={<ArrowIcon />}>
  Add and Continue
</Button>
```

### Sizes

```tsx
<Button size="small">Small</Button>
<Button size="medium">Medium</Button>
<Button size="large">Large</Button>
```

### Other Props

```tsx
// Full Width
<Button fullWidth>Full Width Button</Button>

// Loading State
<Button isLoading>Loading...</Button>

// Disabled
<Button disabled>Disabled</Button>

// With className
<Button className="my-custom-class">Custom Styled</Button>

// With onClick
<Button onClick={() => console.log('clicked')}>
  Click Handler
</Button>
```

### Combined Example

```tsx
<Button
    variant="outlined"
    size="large"
    startIcon={<PlusIcon />}
    onClick={handleAddItem}
    className="my-button"
>
    Add New Item
</Button>
```

## Props

| Prop        | Type                               | Default    | Description                               |
| ----------- | ---------------------------------- | ---------- | ----------------------------------------- |
| `variant`   | `'filled' \| 'outlined' \| 'text'` | `'filled'` | Button style variant                      |
| `size`      | `'small' \| 'medium' \| 'large'`   | `'medium'` | Button size                               |
| `startIcon` | `React.ReactNode`                  | -          | Icon displayed before the button text     |
| `endIcon`   | `React.ReactNode`                  | -          | Icon displayed after the button text      |
| `fullWidth` | `boolean`                          | `false`    | Makes button take full width of container |
| `isLoading` | `boolean`                          | `false`    | Shows loading spinner and disables button |
| `disabled`  | `boolean`                          | `false`    | Disables the button                       |
| `className` | `string`                           | `''`       | Additional CSS classes                    |
| `children`  | `React.ReactNode`                  | -          | Button content (required)                 |

All standard HTML button attributes are also supported (onClick, type, etc.).

## Design System Colors

The button uses the following CSS variables from `variables.css`:

- `--primary`: Primary orange color (#FF5A1F)
- `--primary-dark`: Darker orange for hover states (#E64A07)
- `--primary-orange-light`: Light orange for backgrounds (#FFE8E0)
- `--white`: White color for text on filled buttons
- `--gray-*`: Various gray shades for disabled states
