# Drawer Component

A responsive, accessible drawer (side panel) component built with React and Tailwind CSS.

## Features

✅ **Fully Responsive** - Adapts to mobile, tablet, and desktop screens
✅ **Tailwind CSS** - No custom CSS files, all styling via Tailwind utilities
✅ **Smooth Animations** - Slide-in animation from the right
✅ **Keyboard Support** - Close with Escape key
✅ **Accessibility** - ARIA labels, focus management, semantic HTML
✅ **Body Scroll Lock** - Prevents background scrolling when open
✅ **Overlay Click** - Close by clicking outside the drawer

## Usage

```tsx
import { useState } from 'react'
import Drawer from '@/components/common/Drawer/Drawer'

function MyComponent() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <>
            <button onClick={() => setIsOpen(true)}>Open Drawer</button>

            <Drawer
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Drawer Title"
                width="600px"
            >
                <div className="p-6">Your content here</div>
            </Drawer>
        </>
    )
}
```

## Props

| Prop       | Type              | Required | Default   | Description                          |
| ---------- | ----------------- | -------- | --------- | ------------------------------------ |
| `isOpen`   | `boolean`         | Yes      | -         | Controls drawer visibility           |
| `onClose`  | `() => void`      | Yes      | -         | Callback when drawer should close    |
| `title`    | `string`          | Yes      | -         | Drawer header title                  |
| `children` | `React.ReactNode` | Yes      | -         | Drawer content                       |
| `width`    | `string`          | No       | `"700px"` | Drawer width (e.g., "600px", "50vw") |

## Responsive Behavior

The drawer automatically adjusts for different screen sizes:

- **Desktop**: Uses specified width (e.g., 920px)
- **Mobile/Tablet**: Full width (100vw) when screen is smaller than drawer width
- **All Devices**: Maximum width is always 100vw (never exceeds viewport)

```tsx
// Desktop: 920px wide
// Mobile: Full screen width
<Drawer width="920px" ... />
```

## Accessibility Features

- **Keyboard Navigation**: Press `Escape` to close
- **ARIA Attributes**:
    - `role="dialog"`
    - `aria-modal="true"`
    - `aria-labelledby` for title
    - `aria-label` for close button
- **Focus Management**: Proper focus trap within drawer
- **Semantic HTML**: Uses semantic elements for better screen reader support

## Styling

The drawer uses Tailwind CSS classes with theme colors:

```tsx
// Header close button hover state
className = 'hover:bg-gray-100'

// Close button focus state
className = 'focus:ring-2 focus:ring-primary focus:ring-offset-2'

// Overlay
className = 'bg-black bg-opacity-50'
```

### Theme Colors Used

- `bg-white` - Drawer background
- `border-gray-200` - Header border
- `text-gray-900` - Title text
- `text-gray-500` - Close icon
- `focus:ring-primary` - Focus ring

## Animation

The drawer slides in from the right with a smooth 300ms animation:

```css
@keyframes slide-in-right {
    from {
        transform: translateX(100%);
    }
    to {
        transform: translateX(0);
    }
}
```

## Structure

```
Drawer
├── Overlay (backdrop)
└── Panel (slides from right)
    ├── Header
    │   ├── Title
    │   └── Close Button
    └── Content (scrollable)
```

## Best Practices

### 1. Always Provide Width for Desktop

```tsx
// ✅ Good - explicit width
<Drawer width="920px" />

// ❌ Avoid - relies on default
<Drawer />
```

### 2. Manage Content Padding

The drawer content area has no padding by default. Add padding to your content:

```tsx
<Drawer ...>
  <div className="p-6">
    Content with padding
  </div>
</Drawer>
```

### 3. Handle Fixed Footer

For fixed footers (like action buttons), use flex layout:

```tsx
<Drawer ...>
  <div className="flex flex-col h-full">
    {/* Scrollable content */}
    <div className="flex-1 overflow-y-auto p-6">
      Content
    </div>

    {/* Fixed footer */}
    <div className="border-t p-6 bg-white">
      <button>Action</button>
    </div>
  </div>
</Drawer>
```

## Examples

### Basic Drawer

```tsx
<Drawer
    isOpen={isOpen}
    onClose={() => setIsOpen(false)}
    title="Settings"
    width="500px"
>
    <div className="p-6">
        <p>Settings content</p>
    </div>
</Drawer>
```

### Drawer with Footer

```tsx
<Drawer
    isOpen={isOpen}
    onClose={() => setIsOpen(false)}
    title="Confirm Action"
    width="400px"
>
    <div className="flex flex-col h-full">
        <div className="flex-1 p-6">
            <p>Are you sure you want to proceed?</p>
        </div>

        <div className="border-t p-6 flex gap-3">
            <button className="flex-1 bg-gray-200">Cancel</button>
            <button className="flex-1 bg-primary text-white">Confirm</button>
        </div>
    </div>
</Drawer>
```

### Full-Width Mobile Drawer

```tsx
// Automatically full-width on mobile
<Drawer
    isOpen={isOpen}
    onClose={() => setIsOpen(false)}
    title="Mobile Menu"
    width="600px"
>
    <nav className="p-6">Navigation items</nav>
</Drawer>
```

## Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support (iOS & macOS)
- Mobile browsers: ✅ Full support

## Performance

- **Conditional Rendering**: Component returns `null` when closed
- **Body Scroll Lock**: Prevents background scroll jank
- **Smooth Animation**: Hardware-accelerated transform animation
- **Escape Listener**: Cleaned up on unmount

## Migration from Old Drawer

If you're migrating from the old CSS-based drawer:

```tsx
// Old (with drawer.css)
import './drawer.css'
<div className="drawer-overlay" />
<div className="drawer" />

// New (Tailwind only)
// No CSS import needed!
<Drawer ... />
```

The new drawer:

- ✅ No CSS file import required
- ✅ Theme colors from design system
- ✅ Responsive by default
- ✅ Better accessibility
- ✅ Escape key support
- ✅ Cleaner API
