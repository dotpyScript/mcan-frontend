# 🎨 MCAN Color Palette Guide

Your minimalist, professional color scheme for the MCAN Donation Platform.

---

## 🎯 Design Philosophy

**Simple. Clean. Professional.**

The MCAN website uses a minimal color palette:
- **Black & White** - Primary content colors
- **Gray & Slate** - Subtle accents and backgrounds
- **Green (#22c55e)** - Action color (buttons, links, highlights)

This creates a modern, clean aesthetic that puts focus on content while the vibrant green draws attention to important actions like donations. Green also represents growth, prosperity, and holds special significance in Islamic tradition.

---

## 🎨 Color Palette

### **Primary Color - Green**

Your main brand color for buttons, links, and calls-to-action.

```css
primary-500: #22c55e  /* Main button color */
```

| Shade | Hex | Usage |
|-------|-----|-------|
| `primary-50` | #f0fdf4 | Light backgrounds, hover states |
| `primary-100` | #dcfce7 | Subtle highlights |
| `primary-200` | #bbf7d0 | Light accents |
| `primary-300` | #86efac | Medium tint |
| `primary-400` | #4ade80 | Lighter button variant |
| **`primary-500`** | **#22c55e** | **Main buttons, CTAs** ⭐ |
| `primary-600` | #16a34a | Button hover state |
| `primary-700` | #15803d | Button active/pressed |
| `primary-800` | #166534 | Dark accents |
| `primary-900` | #14532d | Very dark accents |

**Preview:**
```
█ #f0fdf4  █ #dcfce7  █ #bbf7d0  █ #86efac  █ #4ade80
█ #22c55e  █ #16a34a  █ #15803d  █ #166534  █ #14532d
```

---

### **Neutral Colors - Black, White, Gray**

Your primary content colors.

| Shade | Hex | Usage |
|-------|-----|-------|
| `neutral-white` | #ffffff | White backgrounds, light text |
| `neutral-50` | #fafafa | Off-white backgrounds |
| `neutral-100` | #f5f5f5 | Card backgrounds |
| `neutral-200` | #e5e5e5 | Borders, dividers |
| `neutral-300` | #d4d4d4 | Disabled states |
| `neutral-400` | #a3a3a3 | Secondary text |
| `neutral-500` | #737373 | Placeholder text |
| `neutral-600` | #525252 | Body text |
| `neutral-700` | #404040 | Dark text |
| `neutral-800` | #262626 | Headings |
| `neutral-900` | #171717 | Primary headings |
| `neutral-black` | #000000 | Pure black |

**Preview:**
```
█ #ffffff  █ #fafafa  █ #f5f5f5  █ #e5e5e5  █ #d4d4d4
█ #a3a3a3  █ #737373  █ #525252  █ #404040  █ #262626
█ #171717  █ #000000
```

---

### **Slate - Professional Gray**

Cool-toned grays for professional UI elements.

| Shade | Hex | Usage |
|-------|-----|-------|
| `slate-50` | #f8fafc | Very light backgrounds |
| `slate-100` | #f1f5f9 | Section backgrounds |
| `slate-200` | #e2e8f0 | Subtle borders |
| `slate-300` | #cbd5e1 | Input borders |
| `slate-400` | #94a3b8 | Icons, secondary elements |
| `slate-500` | #64748b | Muted text |
| `slate-600` | #475569 | Body text alternative |
| `slate-700` | #334155 | Headings alternative |
| `slate-800` | #1e293b | Dark backgrounds |
| `slate-900` | #0f172a | Footer, dark sections |

**Preview:**
```
█ #f8fafc  █ #f1f5f9  █ #e2e8f0  █ #cbd5e1  █ #94a3b8
█ #64748b  █ #475569  █ #334155  █ #1e293b  █ #0f172a
```

---

## 💡 Usage Guide

### **1. Backgrounds**

```jsx
// Page backgrounds
<div className="bg-white">           {/* Pure white */}
<div className="bg-neutral-50">      {/* Off-white */}
<div className="bg-slate-50">        {/* Cool off-white */}

// Section backgrounds
<section className="bg-neutral-100">  {/* Light gray */}
<section className="bg-slate-900">    {/* Dark section */}

// Card backgrounds
<div className="bg-white shadow-soft"> {/* White cards */}
```

### **2. Text Colors**

```jsx
// Headings
<h1 className="text-neutral-900">    {/* Primary headings */}
<h2 className="text-neutral-800">    {/* Secondary headings */}
<h3 className="text-slate-700">      {/* Tertiary headings */}

// Body text
<p className="text-neutral-700">     {/* Primary body text */}
<p className="text-neutral-600">     {/* Secondary body text */}
<p className="text-slate-600">       {/* Alternative body text */}

// Muted text
<span className="text-neutral-500">  {/* Muted/helper text */}
<span className="text-slate-400">    {/* Very muted text */}
```

### **3. Buttons**

```jsx
// Primary button (Call to Action)
<button className="bg-primary-500 hover:bg-primary-600 text-white">
  Donate Now
</button>

// Secondary button
<button className="bg-neutral-900 hover:bg-neutral-800 text-white">
  Learn More
</button>

// Outline button
<button className="border-2 border-primary-500 text-primary-500 hover:bg-primary-50">
  View Projects
</button>

// Ghost button
<button className="text-neutral-700 hover:bg-neutral-100">
  Cancel
</button>
```

### **4. Borders & Dividers**

```jsx
// Subtle borders
<div className="border border-neutral-200">
<div className="border border-slate-200">

// Dividers
<hr className="border-neutral-200" />
<div className="divide-y divide-neutral-200">
```

### **5. Icons**

```jsx
import { Heart, DollarSign } from 'lucide-react'

// Primary action icons
<Heart className="text-primary-500" />

// Neutral icons
<DollarSign className="text-neutral-600" />
<Menu className="text-neutral-700" />

// Muted icons
<Info className="text-slate-400" />
```

---

## 📋 Component Examples

### **Button Component**

```jsx
// src/components/ui/Button.jsx
import clsx from 'clsx'

export default function Button({ variant = 'primary', size = 'md', children, ...props }) {
  const baseClasses = 'font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2'

  const variants = {
    primary: 'bg-primary-500 hover:bg-primary-600 active:bg-primary-700 text-white',
    secondary: 'bg-neutral-900 hover:bg-neutral-800 active:bg-neutral-700 text-white',
    outline: 'border-2 border-primary-500 text-primary-500 hover:bg-primary-50 active:bg-primary-100',
    ghost: 'text-neutral-700 hover:bg-neutral-100 active:bg-neutral-200'
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }

  return (
    <button
      className={clsx(baseClasses, variants[variant], sizes[size])}
      {...props}
    >
      {children}
    </button>
  )
}
```

**Usage:**
```jsx
<Button variant="primary">Donate Now</Button>
<Button variant="secondary">Learn More</Button>
<Button variant="outline">View Projects</Button>
<Button variant="ghost">Cancel</Button>
```

---

### **Card Component**

```jsx
// src/components/ui/Card.jsx
export default function Card({ children, className = '' }) {
  return (
    <div className={`bg-white rounded-lg shadow-soft p-6 border border-neutral-200 ${className}`}>
      {children}
    </div>
  )
}
```

---

### **Hero Section**

```jsx
function HeroSection() {
  return (
    <section className="bg-neutral-900 text-white py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-5xl font-bold mb-6">
          Muslim Corpers Association of Nigeria
        </h1>
        <p className="text-xl text-neutral-300 mb-8 max-w-2xl mx-auto">
          Supporting Muslim corps members across Nigeria through education, welfare, and community development
        </p>
        <div className="flex gap-4 justify-center">
          <Button variant="primary" size="lg">
            Donate Now
          </Button>
          <button className="border-2 border-white text-white hover:bg-white hover:text-neutral-900 px-8 py-4 text-lg rounded-lg transition-colors">
            Learn More
          </button>
        </div>
      </div>
    </section>
  )
}
```

---

### **Stats Section**

```jsx
function StatsSection() {
  return (
    <section className="py-16 bg-neutral-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="text-center">
            <h3 className="text-4xl font-bold text-primary-500 mb-2">500+</h3>
            <p className="text-neutral-600">Projects Completed</p>
          </Card>

          <Card className="text-center">
            <h3 className="text-4xl font-bold text-primary-500 mb-2">₦50M+</h3>
            <p className="text-neutral-600">Funds Raised</p>
          </Card>

          <Card className="text-center">
            <h3 className="text-4xl font-bold text-primary-500 mb-2">10,000+</h3>
            <p className="text-neutral-600">Lives Impacted</p>
          </Card>
        </div>
      </div>
    </section>
  )
}
```

---

## 🎨 Color Accessibility

### **Text Contrast Ratios**

For WCAG AA compliance, maintain these contrast ratios:

**On White Background:**
- ✅ `text-neutral-900` - Excellent contrast (16.1:1)
- ✅ `text-neutral-800` - Excellent contrast (13.6:1)
- ✅ `text-neutral-700` - Great contrast (10.2:1)
- ✅ `text-neutral-600` - Good contrast (7.3:1)
- ⚠️ `text-neutral-500` - Marginal (4.6:1) - Use for large text only
- ❌ `text-neutral-400` - Poor (2.9:1) - Don't use for text

**On Dark Background (neutral-900):**
- ✅ `text-white` - Excellent contrast
- ✅ `text-neutral-50` - Great contrast
- ✅ `text-neutral-100` - Great contrast
- ✅ `text-primary-500` - Excellent contrast with good visibility

**Button Contrast:**
- ✅ Primary button (#00eda2 bg + white text) - Great contrast
- ✅ Dark button (neutral-900 bg + white text) - Excellent contrast

---

## 🎯 Design Patterns

### **When to Use Each Color**

| Element | Primary Color | Usage |
|---------|---------------|-------|
| **Buttons (CTA)** | `primary-500` | Main actions, donations |
| **Buttons (Secondary)** | `neutral-900` | Alternative actions |
| **Links** | `primary-500` | Hover: `primary-600` |
| **Headings** | `neutral-900` | Dark, bold |
| **Body Text** | `neutral-700` | Easy to read |
| **Muted Text** | `neutral-500` or `slate-500` | Captions, dates |
| **Borders** | `neutral-200` or `slate-200` | Subtle division |
| **Backgrounds (Light)** | `white`, `neutral-50`, `slate-50` | Pages, cards |
| **Backgrounds (Dark)** | `neutral-900`, `slate-900` | Hero, footer |
| **Icons (Active)** | `primary-500` | Interactive icons |
| **Icons (Neutral)** | `neutral-600`, `slate-400` | Decorative icons |

---

## 🖼️ Visual Examples

### **Light Theme Layout**
```
┌─────────────────────────────────────┐
│  Header (bg-white)                  │
│  Text: neutral-900                  │
│  Logo: primary-500                  │
└─────────────────────────────────────┘
│                                     │
│  Hero (bg-neutral-900, text-white)  │
│  ┌─────────────────┐               │
│  │ Donate (primary)│               │
│  └─────────────────┘               │
└─────────────────────────────────────┘
│                                     │
│  Content (bg-white)                 │
│  Heading: neutral-900               │
│  Text: neutral-700                  │
│                                     │
│  ┌──────────────┐ ┌──────────────┐ │
│  │ Card (white) │ │ Card (white) │ │
│  │ border: 200  │ │ border: 200  │ │
│  └──────────────┘ └──────────────┘ │
└─────────────────────────────────────┘
│                                     │
│  Footer (bg-slate-900, text-white)  │
└─────────────────────────────────────┘
```

---

## 🚀 Quick Reference

### **Most Used Classes**

```jsx
// Backgrounds
bg-white
bg-neutral-50
bg-neutral-900
bg-primary-500

// Text
text-neutral-900    // Headings
text-neutral-700    // Body
text-neutral-500    // Muted
text-white          // On dark bg
text-primary-500    // Links, highlights

// Borders
border-neutral-200
border-slate-200

// Buttons
bg-primary-500 hover:bg-primary-600 text-white
bg-neutral-900 hover:bg-neutral-800 text-white

// Shadows
shadow-soft
shadow-medium
shadow-strong
```

---

## 💻 Tailwind Usage

All these colors are now available in your Tailwind config!

```jsx
// Background
className="bg-primary-500"
className="bg-neutral-900"
className="bg-slate-50"

// Text
className="text-primary-500"
className="text-neutral-700"
className="text-slate-600"

// Borders
className="border-primary-500"
className="border-neutral-200"

// Hover states
className="hover:bg-primary-600"
className="hover:text-primary-500"

// Focus rings
className="focus:ring-primary-500"
```

---

## 🎨 Color Psychology

**Why This Palette Works:**

1. **Green (#22c55e)**
   - Represents: Growth, prosperity, harmony, trust
   - Perfect for: Donations, positive actions, charity
   - Creates: Sense of hope, progress, and giving
   - Islamic significance: Green is the traditional color of Islam

2. **Black & White**
   - Represents: Simplicity, clarity, professionalism
   - Perfect for: Content, readability
   - Creates: Clean, modern aesthetic

3. **Gray & Slate**
   - Represents: Balance, neutrality, sophistication
   - Perfect for: UI elements, backgrounds
   - Creates: Professional, trustworthy feel

---

**Your MCAN website will have a clean, modern, professional look with strategic pops of vibrant green to guide users to important actions! 🎨✨**

---

*Color palette generated for MCAN Donation Platform*
*Last updated: January 2, 2026*
