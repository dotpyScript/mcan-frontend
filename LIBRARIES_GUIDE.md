# Libraries & Dependencies Guide

Complete guide to all libraries installed in the MCAN project and how to use them.

---

## 📦 Installed Libraries

### **Core Dependencies**

| Library | Version | Purpose |
|---------|---------|---------|
| `react` | 19.2.0 | UI library |
| `react-dom` | 19.2.0 | React DOM rendering |
| `react-router-dom` | Latest | Client-side routing |
| `@reduxjs/toolkit` | Latest | State management (modern Redux) |
| `react-redux` | Latest | React bindings for Redux |
| `axios` | Latest | HTTP client for API calls |
| `react-hook-form` | Latest | Form handling & validation |
| `framer-motion` | Latest | Animation library |
| `lucide-react` | Latest | Icon library |
| `dayjs` | Latest | Date/time library |
| `clsx` | Latest | Conditional className utility |
| `react-paystack` | Latest | Paystack payment integration |

### **UI Component Libraries (Radix UI)**

| Library | Purpose |
|---------|---------|
| `@radix-ui/react-dialog` | Modal/Dialog components |
| `@radix-ui/react-select` | Select/Dropdown components |
| `@radix-ui/react-accordion` | Accordion components |
| `@radix-ui/react-tabs` | Tab components |

---

## 📚 Library Usage Guide

### **1. React Router DOM** - Navigation

**Installation:** ✅ Installed

**Purpose:** Handle routing and navigation between pages

**Basic Usage:**
```jsx
import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom'

// Setup router
function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

// Navigation
<Link to="/donate">Donate</Link>

// Programmatic navigation
const navigate = useNavigate()
navigate('/thank-you')

// Get URL params
const { id } = useParams()
```

**Documentation:** https://reactrouter.com

---

### **2. Redux Toolkit** - State Management

**Installation:** ✅ Installed

**Purpose:** Global state management (modern, simplified Redux)

**Basic Usage:**

**Step 1: Create a slice**
```jsx
// src/store/slices/donationSlice.js
import { createSlice } from '@reduxjs/toolkit'

const donationSlice = createSlice({
  name: 'donation',
  initialState: {
    cart: [],
    total: 0
  },
  reducers: {
    addToCart: (state, action) => {
      state.cart.push(action.payload)
      state.total += action.payload.amount
    },
    clearCart: (state) => {
      state.cart = []
      state.total = 0
    }
  }
})

export const { addToCart, clearCart } = donationSlice.actions
export default donationSlice.reducer
```

**Step 2: Create store**
```jsx
// src/store/store.js
import { configureStore } from '@reduxjs/toolkit'
import donationReducer from './slices/donationSlice'

export const store = configureStore({
  reducer: {
    donation: donationReducer
  }
})
```

**Step 3: Provide store**
```jsx
// src/main.jsx
import { Provider } from 'react-redux'
import { store } from './store/store'

<Provider store={store}>
  <App />
</Provider>
```

**Step 4: Use in components**
```jsx
import { useSelector, useDispatch } from 'react-redux'
import { addToCart, clearCart } from './store/slices/donationSlice'

function DonateButton({ project }) {
  const dispatch = useDispatch()
  const cart = useSelector(state => state.donation.cart)
  const total = useSelector(state => state.donation.total)

  const handleDonate = () => {
    dispatch(addToCart(project))
  }

  return (
    <div>
      <button onClick={handleDonate}>Add to Cart</button>
      <p>Total: ₦{total}</p>
    </div>
  )
}
```

**Documentation:** https://redux-toolkit.js.org

---

### **3. Axios** - HTTP Client

**Installation:** ✅ Installed

**Purpose:** Make API calls to your backend

**Basic Setup:**
```jsx
// src/api/axios.js
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor (add auth token)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor (handle errors)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Redirect to login
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
```

**Usage in Services:**
```jsx
// src/api/services/donationService.js
import api from '../axios'

export const donationService = {
  // GET request
  getAll: async () => {
    const response = await api.get('/donations')
    return response.data
  },

  // POST request
  create: async (data) => {
    const response = await api.post('/donations', data)
    return response.data
  },

  // PUT request
  update: async (id, data) => {
    const response = await api.put(`/donations/${id}`, data)
    return response.data
  },

  // DELETE request
  delete: async (id) => {
    const response = await api.delete(`/donations/${id}`)
    return response.data
  }
}
```

**Usage in Components:**
```jsx
import { useState, useEffect } from 'react'
import { donationService } from '@/api/services/donationService'

function Donations() {
  const [donations, setDonations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchDonations() {
      try {
        const data = await donationService.getAll()
        setDonations(data)
      } catch (error) {
        console.error('Error:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchDonations()
  }, [])

  return <div>...</div>
}
```

**Documentation:** https://axios-http.com

---

### **4. React Hook Form** - Forms

**Installation:** ✅ Installed

**Purpose:** Handle forms with validation (better performance than Redux)

**Basic Usage:**
```jsx
import { useForm } from 'react-hook-form'

function DonationForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      amount: 0
    }
  })

  const onSubmit = async (data) => {
    console.log(data)
    // Submit to API
    await donationService.create(data)
    reset() // Clear form
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Name field */}
      <input
        {...register('name', {
          required: 'Name is required',
          minLength: {
            value: 3,
            message: 'Name must be at least 3 characters'
          }
        })}
        placeholder="Your Name"
      />
      {errors.name && <span>{errors.name.message}</span>}

      {/* Email field */}
      <input
        {...register('email', {
          required: 'Email is required',
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: 'Invalid email address'
          }
        })}
        placeholder="Email"
      />
      {errors.email && <span>{errors.email.message}</span>}

      {/* Amount field */}
      <input
        type="number"
        {...register('amount', {
          required: 'Amount is required',
          min: {
            value: 100,
            message: 'Minimum donation is ₦100'
          }
        })}
        placeholder="Amount"
      />
      {errors.amount && <span>{errors.amount.message}</span>}

      <button type="submit">Donate</button>
    </form>
  )
}
```

**Advanced Validation:**
```jsx
// Custom validation function
const validatePhoneNumber = (value) => {
  const phoneRegex = /^(\+234|0)[789][01]\d{8}$/
  return phoneRegex.test(value) || 'Invalid Nigerian phone number'
}

<input
  {...register('phone', {
    required: 'Phone is required',
    validate: validatePhoneNumber
  })}
/>
```

**Documentation:** https://react-hook-form.com

---

### **5. Framer Motion** - Animations

**Installation:** ✅ Installed

**Purpose:** Add smooth animations and transitions

**Basic Usage:**
```jsx
import { motion } from 'framer-motion'

// Fade in
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  Content here
</motion.div>

// Slide in from left
<motion.div
  initial={{ x: -100, opacity: 0 }}
  animate={{ x: 0, opacity: 1 }}
  transition={{ duration: 0.3 }}
>
  Content
</motion.div>

// Hover effect
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Click me
</motion.button>

// List animations
const list = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
}

<motion.ul variants={list} initial="hidden" animate="show">
  {items.map(item => (
    <motion.li key={item.id} variants={item}>
      {item.name}
    </motion.li>
  ))}
</motion.ul>
```

**Page Transitions:**
```jsx
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
      >
        <Routes location={location}>
          {/* Your routes */}
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}
```

**Documentation:** https://www.framer.com/motion

---

### **6. Lucide React** - Icons

**Installation:** ✅ Installed

**Purpose:** Beautiful, consistent icons

**Basic Usage:**
```jsx
import {
  Heart,
  Home,
  User,
  Calendar,
  Mail,
  Phone,
  CheckCircle,
  AlertCircle,
  X,
  Menu,
  ChevronRight,
  DollarSign
} from 'lucide-react'

// Basic icon
<Heart className="w-6 h-6 text-red-500" />

// Icon with size
<Home size={24} />

// Icon with custom color
<User color="#16a34a" size={32} />

// Icon in button
<button className="flex items-center gap-2">
  <DollarSign size={20} />
  Donate Now
</button>

// Icon list
<ul>
  <li className="flex items-center gap-2">
    <CheckCircle size={16} className="text-green-600" />
    Verified Organization
  </li>
  <li className="flex items-center gap-2">
    <CheckCircle size={16} className="text-green-600" />
    Secure Payments
  </li>
</ul>
```

**Common Icons for MCAN:**
```jsx
import {
  Heart,           // Donations, favorites
  DollarSign,      // Money, payments
  Users,           // Community, members
  Calendar,        // Events
  MapPin,          // Location
  Mail,            // Contact
  Phone,           // Contact
  CheckCircle,     // Success
  AlertCircle,     // Warnings
  Info,            // Information
  Share2,          // Social sharing
  Download,        // Downloads
  Upload,          // Uploads
  Search,          // Search
  Filter,          // Filtering
  ChevronRight,    // Navigation
  Menu,            // Mobile menu
  X                // Close
} from 'lucide-react'
```

**Documentation:** https://lucide.dev

---

### **7. Day.js** - Date Handling

**Installation:** ✅ Installed

**Purpose:** Format and manipulate dates (lightweight alternative to date-fns)

**Basic Usage:**
```jsx
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import customParseFormat from 'dayjs/plugin/customParseFormat'

// Enable plugins
dayjs.extend(relativeTime)
dayjs.extend(customParseFormat)

// Format dates
const date = dayjs('2024-01-15')

dayjs().format('MMMM D, YYYY')           // "January 15, 2024"
dayjs().format('DD/MM/YYYY')             // "15/01/2024"
dayjs().format('MMM D, YYYY h:mm A')     // "Jan 15, 2024 3:30 PM"

// Relative time
dayjs('2024-01-01').fromNow()            // "2 days ago"
dayjs('2024-01-20').toNow()              // "in 5 days"

// Manipulate dates
dayjs().add(7, 'day')                    // Add 7 days
dayjs().subtract(1, 'month')             // Subtract 1 month
dayjs().startOf('month')                 // Start of month
dayjs().endOf('year')                    // End of year

// Compare dates
dayjs('2024-01-15').isAfter('2024-01-10')   // true
dayjs('2024-01-15').isBefore('2024-01-20')  // true
dayjs('2024-01-15').isSame('2024-01-15')    // true

// Get components
dayjs().year()        // 2024
dayjs().month()       // 0 (January is 0)
dayjs().date()        // 15
dayjs().day()         // 1 (Monday)
dayjs().hour()        // 14
dayjs().minute()      // 30
```

**Usage in Components:**
```jsx
import dayjs from 'dayjs'

function EventCard({ event }) {
  const eventDate = dayjs(event.date)
  const isUpcoming = eventDate.isAfter(dayjs())

  return (
    <div>
      <p>{eventDate.format('MMMM D, YYYY')}</p>
      <p>{eventDate.fromNow()}</p>
      {isUpcoming && <Badge>Upcoming</Badge>}
    </div>
  )
}
```

**Documentation:** https://day.js.org

---

### **8. clsx** - Conditional Classes

**Installation:** ✅ Installed

**Purpose:** Conditionally join classNames together

**Basic Usage:**
```jsx
import clsx from 'clsx'

// Basic usage
<div className={clsx('base-class', 'another-class')} />
// Result: "base-class another-class"

// Conditional classes
<button
  className={clsx(
    'px-4 py-2 rounded',
    isPrimary && 'bg-green-600 text-white',
    isSecondary && 'bg-gray-200 text-gray-800',
    isDisabled && 'opacity-50 cursor-not-allowed'
  )}
/>

// Object syntax
<div
  className={clsx({
    'bg-green-500': isActive,
    'bg-red-500': isError,
    'bg-gray-500': !isActive && !isError
  })}
/>

// Array syntax
<div
  className={clsx([
    'base-class',
    isActive && 'active-class',
    isDisabled && 'disabled-class'
  ])}
/>

// Mixed
<button
  className={clsx(
    'btn',
    {
      'btn-primary': variant === 'primary',
      'btn-secondary': variant === 'secondary'
    },
    size === 'large' && 'btn-lg'
  )}
/>
```

**Real Example:**
```jsx
function Button({ variant = 'primary', size = 'md', disabled, children }) {
  return (
    <button
      className={clsx(
        'rounded-lg font-medium transition-colors',
        {
          // Variants
          'bg-green-600 hover:bg-green-700 text-white': variant === 'primary',
          'bg-gray-200 hover:bg-gray-300 text-gray-800': variant === 'secondary',
          'border-2 border-green-600 text-green-600': variant === 'outline',

          // Sizes
          'px-4 py-2 text-sm': size === 'sm',
          'px-6 py-3 text-base': size === 'md',
          'px-8 py-4 text-lg': size === 'lg',

          // States
          'opacity-50 cursor-not-allowed': disabled
        }
      )}
      disabled={disabled}
    >
      {children}
    </button>
  )
}
```

---

### **9. Radix UI** - Accessible Components

**Installation:** ✅ Installed (Dialog, Select, Accordion, Tabs)

**Purpose:** Unstyled, accessible UI components

#### **Dialog (Modal)**
```jsx
import * as Dialog from '@radix-ui/react-dialog'

<Dialog.Root>
  <Dialog.Trigger asChild>
    <button>Open Dialog</button>
  </Dialog.Trigger>

  <Dialog.Portal>
    <Dialog.Overlay className="fixed inset-0 bg-black/50" />
    <Dialog.Content className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg">
      <Dialog.Title className="text-xl font-bold mb-4">
        Confirm Donation
      </Dialog.Title>
      <Dialog.Description className="text-gray-600 mb-4">
        You are about to donate ₦5,000 to this project.
      </Dialog.Description>

      <div className="flex gap-4">
        <Dialog.Close asChild>
          <button className="px-4 py-2 bg-gray-200 rounded">
            Cancel
          </button>
        </Dialog.Close>
        <button className="px-4 py-2 bg-green-600 text-white rounded">
          Confirm
        </button>
      </div>

      <Dialog.Close asChild>
        <button className="absolute top-4 right-4">
          <X size={20} />
        </button>
      </Dialog.Close>
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>
```

#### **Select (Dropdown)**
```jsx
import * as Select from '@radix-ui/react-select'

<Select.Root>
  <Select.Trigger className="px-4 py-2 border rounded">
    <Select.Value placeholder="Select category" />
  </Select.Trigger>

  <Select.Portal>
    <Select.Content className="bg-white border rounded shadow-lg">
      <Select.Item value="education" className="px-4 py-2 hover:bg-gray-100">
        <Select.ItemText>Education</Select.ItemText>
      </Select.Item>
      <Select.Item value="health" className="px-4 py-2 hover:bg-gray-100">
        <Select.ItemText>Health</Select.ItemText>
      </Select.Item>
      <Select.Item value="welfare" className="px-4 py-2 hover:bg-gray-100">
        <Select.ItemText>Welfare</Select.ItemText>
      </Select.Item>
    </Select.Content>
  </Select.Portal>
</Select.Root>
```

**Documentation:** https://www.radix-ui.com

---

### **10. React Paystack** - Payment

**Installation:** ✅ Installed

**Purpose:** Integrate Paystack payment gateway

**Basic Usage:**
```jsx
import { usePaystackPayment } from 'react-paystack'

function PaymentButton({ amount, email, onSuccess }) {
  const config = {
    reference: `MCAN-${new Date().getTime()}`,
    email: email,
    amount: amount * 100, // Convert to kobo
    publicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY,
    metadata: {
      donor_name: 'Abbas Mahmud',
      project_id: '123'
    }
  }

  const initializePayment = usePaystackPayment(config)

  const handleSuccess = (reference) => {
    console.log('Payment successful:', reference)
    onSuccess(reference)
  }

  const handleClose = () => {
    console.log('Payment closed')
  }

  return (
    <button
      onClick={() => initializePayment(handleSuccess, handleClose)}
      className="bg-green-600 text-white px-6 py-3 rounded-lg"
    >
      Pay ₦{amount.toLocaleString()}
    </button>
  )
}
```

**Documentation:** https://github.com/iamraphson/react-paystack

---

## 🎯 Quick Reference

### **State Management: Redux or Context?**

Use **Redux Toolkit** when:
- State is shared across many components
- Complex state updates
- Need dev tools for debugging
- Examples: User auth, shopping cart, app settings

Use **Context API** when:
- Simple global state
- Theme preferences
- Language settings
- Small apps

### **Form Handling: React Hook Form**

Always use React Hook Form for forms (not Redux Form):
- Better performance
- Less boilerplate
- Great validation
- Easy to use

### **Icons: Lucide React**

- Consistent design
- Tree-shakeable (only imports what you use)
- TypeScript support
- 1000+ icons

### **Dates: Day.js**

- 2KB (much smaller than Moment.js)
- Same API as Moment.js
- Plugin-based

---

## 📋 Next Steps

1. **Setup Redux store** (optional, start with Context if simpler)
2. **Create API service layer** with Axios
3. **Build forms** with React Hook Form
4. **Add animations** with Framer Motion
5. **Use icons** from Lucide React
6. **Integrate Paystack** for payments

---

**All libraries are installed and ready to use! Check the examples above to get started.** 🚀
