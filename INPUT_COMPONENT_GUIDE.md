# ✅ Input Component - Complete Guide

Great job creating the Input component! Here's what I improved and how to use it.

---

## 🎯 What Was Fixed

### **1. Parameter Naming (React Standard)**
- ❌ `onchange` (lowercase)
- ✅ `onChange` (camelCase - React standard)

### **2. Missing Value Prop**
- ✅ Added `value` prop to make it a proper controlled component
- ✅ Added `disabled` prop for disabled state
- ✅ Added `className` prop for custom styling

### **3. Color Palette Alignment**
- ❌ `gray-700`, `gray-200` (generic Tailwind)
- ✅ `neutral-700`, `neutral-300` (MCAN custom palette)
- ✅ `focus:ring-primary-500` (green focus ring)

### **4. Required Indicator**
- ❌ `<p>` tag (block element)
- ✅ `<span>` tag (inline element)

### **5. Better Structure**
- ✅ Added comprehensive JSDoc comments
- ✅ Added disabled state styling
- ✅ Better error state styling
- ✅ Cleaner className organization

---

## 📦 Input Component Features

### **Props**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | string | - | Label text for the input |
| `name` | string | - | Input name and id |
| `type` | string | 'text' | Input type (text, email, password, number, etc.) |
| `value` | string | - | Input value (controlled) |
| `onChange` | function | - | Change handler |
| `placeholder` | string | - | Placeholder text |
| `required` | boolean | false | Whether field is required |
| `error` | string | - | Error message to display |
| `disabled` | boolean | false | Disabled state |
| `className` | string | '' | Additional CSS classes |

---

## 💡 Usage Examples

### **Basic Input**
```jsx
import Input from './components/ui/Input'
import { useState } from 'react'

function MyForm() {
  const [name, setName] = useState('')

  return (
    <Input
      label="Full Name"
      name="name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="Enter your name"
    />
  )
}
```

### **Required Field**
```jsx
<Input
  label="Email Address"
  type="email"
  name="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  placeholder="your.email@example.com"
  required  // Shows red asterisk (*)
/>
```

### **With Error Message**
```jsx
import { useState } from 'react'

function LoginForm() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const validateEmail = (value) => {
    if (!value.includes('@')) {
      setError('Please enter a valid email')
    } else {
      setError('')
    }
  }

  return (
    <Input
      label="Email"
      type="email"
      name="email"
      value={email}
      onChange={(e) => {
        setEmail(e.target.value)
        validateEmail(e.target.value)
      }}
      placeholder="Enter email"
      error={error}  // Shows error message in red
      required
    />
  )
}
```

### **Disabled State**
```jsx
<Input
  label="Username"
  name="username"
  value="abbas_mahmud"
  onChange={() => {}}
  disabled  // Grayed out, not editable
/>
```

### **Password Field**
```jsx
<Input
  label="Password"
  type="password"
  name="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  placeholder="Enter password"
  required
/>
```

### **Number Input**
```jsx
<Input
  label="Donation Amount"
  type="number"
  name="amount"
  value={amount}
  onChange={(e) => setAmount(e.target.value)}
  placeholder="Enter amount in Naira"
  required
/>
```

---

## 🎨 Visual States

### **Normal State**
```
┌──────────────────────────────────┐
│ Full Name *                      │  ← Label with asterisk
│ ┌──────────────────────────────┐ │
│ │ Enter your name              │ │  ← Neutral border
│ └──────────────────────────────┘ │
└──────────────────────────────────┘
```

### **Focus State**
```
┌──────────────────────────────────┐
│ Email Address *                  │
│ ┌──────────────────────────────┐ │
│ │ your.email@example.com       │ │  ← Green ring (primary-500)
│ └──────────────────────────────┘ │
└──────────────────────────────────┘
```

### **Error State**
```
┌──────────────────────────────────┐
│ Email Address *                  │
│ ┌──────────────────────────────┐ │
│ │ invalid-email                │ │  ← Red border
│ └──────────────────────────────┘ │
│ Please enter a valid email       │  ← Red error message
└──────────────────────────────────┘
```

### **Disabled State**
```
┌──────────────────────────────────┐
│ Username                         │
│ ┌──────────────────────────────┐ │
│ │ abbas_mahmud                 │ │  ← Grayed out
│ └──────────────────────────────┘ │
└──────────────────────────────────┘
```

---

## 🎯 Complete Form Example

```jsx
import { useState } from 'react'
import Input from './components/ui/Input'
import Button from './components/ui/Button'

function DonationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    amount: ''
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.includes('@')) {
      newErrors.email = 'Invalid email address'
    }

    if (formData.amount < 100) {
      newErrors.amount = 'Minimum donation is ₦100'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (validateForm()) {
      console.log('Form submitted:', formData)
      // Submit to API
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-8">
      <h2 className="text-2xl font-bold mb-6 text-neutral-900">
        Make a Donation
      </h2>

      <Input
        label="Full Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Your full name"
        error={errors.name}
        required
      />

      <Input
        label="Email Address"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="your.email@example.com"
        error={errors.email}
        required
      />

      <Input
        label="Phone Number"
        type="tel"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        placeholder="08012345678"
      />

      <Input
        label="Donation Amount (₦)"
        type="number"
        name="amount"
        value={formData.amount}
        onChange={handleChange}
        placeholder="Enter amount"
        error={errors.amount}
        required
      />

      <Button type="submit" variant="primary" size="lg" fullWidth>
        Donate Now
      </Button>
    </form>
  )
}
```

---

## 🎨 Color Scheme

The Input component uses the MCAN color palette:

| State | Colors Used |
|-------|-------------|
| **Label** | `text-neutral-700` |
| **Border (normal)** | `border-neutral-300` |
| **Focus ring** | `focus:ring-primary-500` (green) |
| **Focus border** | `focus:border-primary-500` (green) |
| **Error border** | `border-red-500` |
| **Error ring** | `focus:ring-red-500` |
| **Error text** | `text-red-500` |
| **Disabled bg** | `bg-neutral-100` |
| **Required asterisk** | `text-red-500` |

---

## ✅ Input Types Supported

The component works with all HTML input types:

```jsx
// Text
<Input type="text" ... />

// Email
<Input type="email" ... />

// Password
<Input type="password" ... />

// Number
<Input type="number" ... />

// Tel
<Input type="tel" ... />

// URL
<Input type="url" ... />

// Date
<Input type="date" ... />

// Time
<Input type="time" ... />

// Search
<Input type="search" ... />
```

---

## 🔍 Accessibility Features

✅ **Label-Input Association**
- Uses `htmlFor` and `id` to connect label and input
- Screen readers can properly announce the label

✅ **Required Field Indication**
- Visual asterisk (*) for sighted users
- `required` attribute for form validation

✅ **Error Messages**
- Clear error text below input
- Red color for visual indication
- Proper ARIA can be added if needed

✅ **Disabled State**
- Proper cursor and opacity
- Prevents interaction when disabled

---

## 💡 Best Practices

### **1. Always Use Controlled Components**
```jsx
// ✅ Good - Controlled
const [value, setValue] = useState('')
<Input value={value} onChange={(e) => setValue(e.target.value)} />

// ❌ Bad - Uncontrolled
<Input />
```

### **2. Validate on Change or Blur**
```jsx
const handleEmailChange = (e) => {
  setEmail(e.target.value)
  validateEmail(e.target.value)  // Validate immediately
}
```

### **3. Clear Error Messages**
```jsx
// ✅ Good - Specific
error="Email must contain @"

// ❌ Bad - Vague
error="Invalid"
```

### **4. Use Appropriate Input Types**
```jsx
// ✅ Good - Correct type
<Input type="email" ... />  // Shows email keyboard on mobile

// ❌ Bad - Wrong type
<Input type="text" ... />  // Generic keyboard
```

---

## 🚀 Next Steps

Now that you have the Input component:

1. ✅ **Create more form components**
   - Textarea
   - Select/Dropdown
   - Checkbox
   - Radio buttons

2. ✅ **Build complete forms**
   - Contact form
   - Donation form
   - Login/Register forms

3. ✅ **Add validation**
   - Use React Hook Form (already installed)
   - Create validation utilities

---

**Your Input component is now production-ready with the MCAN green color palette! 🎉**

---

*Input component created for MCAN Donation Platform*
*Using green (#22c55e) for focus states*
