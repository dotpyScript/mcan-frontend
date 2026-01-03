# React Cheat Sheet for MCAN Project

Quick reference guide for React concepts you'll use in this project.

---

## 📦 Component Basics

### **Functional Component**
```jsx
// Simple component
function Welcome() {
  return <h1>Hello, MCAN!</h1>
}

// Component with props
function Greeting({ name, role }) {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>Role: {role}</p>
    </div>
  )
}

// Usage
<Greeting name="Abbas" role="Developer" />
```

### **Props Destructuring**
```jsx
// ❌ Without destructuring
function ProjectCard(props) {
  return <h2>{props.title}</h2>
}

// ✅ With destructuring (preferred)
function ProjectCard({ title, description, image }) {
  return (
    <div>
      <img src={image} alt={title} />
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}
```

### **Default Props**
```jsx
function Button({ variant = 'primary', size = 'md', children }) {
  return <button className={`btn-${variant} btn-${size}`}>{children}</button>
}

// Usage
<Button>Click Me</Button>  // Uses defaults
<Button variant="secondary" size="lg">Big Button</Button>
```

---

## 🎣 Hooks

### **useState - Component State**
```jsx
import { useState } from 'react'

function DonationForm() {
  // Declare state variable
  const [amount, setAmount] = useState(0)
  const [donorName, setDonorName] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Update state
  const handleAmountChange = (e) => {
    setAmount(Number(e.target.value))
  }

  return (
    <div>
      <input
        type="number"
        value={amount}
        onChange={handleAmountChange}
      />
      <p>You are donating: ₦{amount}</p>
    </div>
  )
}
```

### **useState with Objects**
```jsx
function UserForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,      // Spread previous state
      [name]: value // Update specific field
    }))
  }

  return (
    <form>
      <input name="name" value={formData.name} onChange={handleChange} />
      <input name="email" value={formData.email} onChange={handleChange} />
      <input name="phone" value={formData.phone} onChange={handleChange} />
    </form>
  )
}
```

### **useEffect - Side Effects**
```jsx
import { useEffect, useState } from 'react'

function Projects() {
  const [projects, setProjects] = useState([])

  // Run once on mount
  useEffect(() => {
    console.log('Component mounted')
    fetchProjects()
  }, []) // Empty dependency array = run once

  // Run when projects change
  useEffect(() => {
    console.log('Projects updated:', projects)
  }, [projects]) // Runs when projects state changes

  // Cleanup function
  useEffect(() => {
    const timer = setInterval(() => console.log('Tick'), 1000)

    // Cleanup on unmount
    return () => clearInterval(timer)
  }, [])

  return <div>...</div>
}
```

### **useEffect - Data Fetching**
```jsx
import { useEffect, useState } from 'react'

function ProjectList() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchProjects() {
      try {
        setLoading(true)
        const response = await fetch('/api/projects')
        const data = await response.json()
        setProjects(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <div>
      {projects.map(project => (
        <ProjectCard key={project.id} {...project} />
      ))}
    </div>
  )
}
```

### **Custom Hooks**
```jsx
// hooks/useProjects.js
import { useState, useEffect } from 'react'
import { projectService } from '@/api/services/projectService'

export function useProjects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadProjects() {
      try {
        setLoading(true)
        const data = await projectService.getAll()
        setProjects(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [])

  return { projects, loading, error }
}

// Usage in component
import { useProjects } from '@/hooks/useProjects'

function Projects() {
  const { projects, loading, error } = useProjects()

  if (loading) return <Loader />
  if (error) return <Alert type="error">{error}</Alert>

  return <ProjectList projects={projects} />
}
```

### **useContext - Global State**
```jsx
// 1. Create Context
import { createContext, useContext, useState } from 'react'

const DonationContext = createContext()

// 2. Create Provider Component
export function DonationProvider({ children }) {
  const [cart, setCart] = useState([])

  const addToCart = (item) => {
    setCart(prev => [...prev, item])
  }

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id))
  }

  const value = {
    cart,
    addToCart,
    removeFromCart
  }

  return (
    <DonationContext.Provider value={value}>
      {children}
    </DonationContext.Provider>
  )
}

// 3. Create custom hook for easy access
export function useDonation() {
  const context = useContext(DonationContext)
  if (!context) {
    throw new Error('useDonation must be used within DonationProvider')
  }
  return context
}

// 4. Wrap app with provider
// In App.jsx
<DonationProvider>
  <AppRouter />
</DonationProvider>

// 5. Use in components
function DonateButton({ project }) {
  const { addToCart } = useDonation()

  return (
    <button onClick={() => addToCart(project)}>
      Donate to {project.title}
    </button>
  )
}
```

### **useRef - DOM References**
```jsx
import { useRef, useEffect } from 'react'

function SearchInput() {
  const inputRef = useRef(null)

  useEffect(() => {
    // Focus input on mount
    inputRef.current.focus()
  }, [])

  const handleClear = () => {
    inputRef.current.value = ''
    inputRef.current.focus()
  }

  return (
    <div>
      <input ref={inputRef} type="text" />
      <button onClick={handleClear}>Clear</button>
    </div>
  )
}
```

---

## 🛣️ React Router

### **Setup Router**
```jsx
// router/AppRouter.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:id" element={<ProjectDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
```

### **Navigation**
```jsx
import { Link, NavLink } from 'react-router-dom'

// Link - Simple navigation
<Link to="/donate">Donate Now</Link>

// NavLink - Active state styling
<NavLink
  to="/projects"
  className={({ isActive }) =>
    isActive ? 'text-green-600 font-bold' : 'text-gray-600'
  }
>
  Projects
</NavLink>
```

### **Programmatic Navigation**
```jsx
import { useNavigate } from 'react-router-dom'

function DonationForm() {
  const navigate = useNavigate()

  const handleSubmit = async (data) => {
    await submitDonation(data)
    navigate('/thank-you') // Navigate after success
  }

  return <form onSubmit={handleSubmit}>...</form>
}
```

### **URL Parameters**
```jsx
import { useParams } from 'react-router-dom'

function ProjectDetails() {
  const { id } = useParams() // Get :id from URL

  useEffect(() => {
    fetchProject(id)
  }, [id])

  return <div>Project ID: {id}</div>
}
```

### **Query Parameters**
```jsx
import { useSearchParams } from 'react-router-dom'

function Projects() {
  const [searchParams, setSearchParams] = useSearchParams()

  const category = searchParams.get('category') // ?category=education

  const handleFilterChange = (newCategory) => {
    setSearchParams({ category: newCategory })
  }

  return (
    <div>
      <button onClick={() => handleFilterChange('education')}>
        Education
      </button>
      <button onClick={() => handleFilterChange('health')}>
        Health
      </button>
    </div>
  )
}
```

### **Nested Routes**
```jsx
// Nested routes with Layout
<Route path="/" element={<Layout />}>
  <Route index element={<Home />} />
  <Route path="projects">
    <Route index element={<Projects />} />
    <Route path=":id" element={<ProjectDetails />} />
  </Route>
</Route>

// Layout.jsx
import { Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div>
      <Header />
      <main>
        <Outlet /> {/* Child routes render here */}
      </main>
      <Footer />
    </div>
  )
}
```

---

## 📝 Forms

### **Controlled Components**
```jsx
function DonationForm() {
  const [formData, setFormData] = useState({
    amount: 0,
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form data:', formData)
    // Submit to API
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Your Name"
      />
      <input
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Your Email"
      />
      <button type="submit">Donate</button>
    </form>
  )
}
```

### **Form Validation**
```jsx
function DonationForm() {
  const [formData, setFormData] = useState({ email: '', amount: 0 })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}

    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }

    if (formData.amount < 100) {
      newErrors.amount = 'Minimum donation is ₦100'
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    // Submit form
    submitDonation(formData)
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          name="email"
          value={formData.email}
          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div>
        <input
          name="amount"
          type="number"
          value={formData.amount}
          onChange={(e) => setFormData(prev => ({ ...prev, amount: Number(e.target.value) }))}
        />
        {errors.amount && <span className="error">{errors.amount}</span>}
      </div>

      <button type="submit">Submit</button>
    </form>
  )
}
```

---

## 🎨 Conditional Rendering

### **If/Else**
```jsx
function ProjectCard({ project, isPremium }) {
  if (!project) {
    return <div>No project available</div>
  }

  return (
    <div>
      <h2>{project.title}</h2>
      {isPremium ? (
        <Badge>Premium</Badge>
      ) : (
        <Badge>Standard</Badge>
      )}
    </div>
  )
}
```

### **Logical AND (&&)**
```jsx
function DonationButton({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn && <button>Donate Now</button>}
      {!isLoggedIn && <p>Please login to donate</p>}
    </div>
  )
}
```

### **Ternary Operator**
```jsx
function ProjectList({ loading, projects }) {
  return (
    <div>
      {loading ? (
        <Loader />
      ) : (
        <div>
          {projects.map(p => <ProjectCard key={p.id} project={p} />)}
        </div>
      )}
    </div>
  )
}
```

---

## 🔄 Lists & Keys

### **Mapping Arrays**
```jsx
function ProjectList({ projects }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {projects.map(project => (
        <ProjectCard
          key={project.id}  // ⚠️ Always use unique key
          {...project}       // Spread all props
        />
      ))}
    </div>
  )
}
```

### **Filtering Lists**
```jsx
function Projects() {
  const [projects, setProjects] = useState([])
  const [filter, setFilter] = useState('all')

  const filteredProjects = projects.filter(project => {
    if (filter === 'all') return true
    return project.category === filter
  })

  return (
    <div>
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="education">Education</option>
        <option value="health">Health</option>
      </select>

      {filteredProjects.map(project => (
        <ProjectCard key={project.id} {...project} />
      ))}
    </div>
  )
}
```

---

## 🌐 API Calls with Axios

### **Setup Axios Instance**
```javascript
// api/index.js
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
})

export default api
```

### **GET Request**
```javascript
// api/services/projectService.js
import api from '../index'

export const projectService = {
  async getAll() {
    const response = await api.get('/projects')
    return response.data
  },

  async getById(id) {
    const response = await api.get(`/projects/${id}`)
    return response.data
  }
}

// Usage in component
import { projectService } from '@/api/services/projectService'

function Projects() {
  const [projects, setProjects] = useState([])

  useEffect(() => {
    async function fetchData() {
      const data = await projectService.getAll()
      setProjects(data)
    }
    fetchData()
  }, [])

  return <div>...</div>
}
```

### **POST Request**
```javascript
export const donationService = {
  async create(donationData) {
    const response = await api.post('/donations', donationData)
    return response.data
  }
}

// Usage
const handleDonate = async (formData) => {
  try {
    const result = await donationService.create(formData)
    alert('Donation successful!')
  } catch (error) {
    alert('Donation failed: ' + error.message)
  }
}
```

---

## 💳 Paystack Integration

### **Install Paystack**
```bash
npm install react-paystack
```

### **Basic Paystack Usage**
```jsx
import { usePaystackPayment } from 'react-paystack'

function DonateButton({ amount, email, onSuccess }) {
  const config = {
    reference: new Date().getTime().toString(),
    email: email,
    amount: amount * 100, // Amount in kobo (₦1 = 100 kobo)
    publicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY,
  }

  const onPaystackSuccess = (reference) => {
    console.log('Payment successful:', reference)
    onSuccess(reference)
  }

  const onPaystackClose = () => {
    console.log('Payment closed')
  }

  const initializePayment = usePaystackPayment(config)

  return (
    <button
      onClick={() => {
        initializePayment(onPaystackSuccess, onPaystackClose)
      }}
    >
      Pay ₦{amount}
    </button>
  )
}
```

### **Custom Paystack Hook**
```javascript
// hooks/usePaystack.js
import { usePaystackPayment } from 'react-paystack'

export function usePaystack({ amount, email, metadata }) {
  const config = {
    reference: `MCAN-${new Date().getTime()}`,
    email,
    amount: amount * 100,
    publicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY,
    metadata,
  }

  const initializePayment = usePaystackPayment(config)

  const handlePayment = (onSuccess, onClose) => {
    initializePayment(onSuccess, onClose)
  }

  return { handlePayment, config }
}

// Usage
function DonationForm() {
  const [formData, setFormData] = useState({ email: '', amount: 0 })

  const { handlePayment } = usePaystack({
    amount: formData.amount,
    email: formData.email,
    metadata: {
      donor_name: formData.name,
      project_id: formData.projectId,
    }
  })

  const onSuccess = async (reference) => {
    // Verify payment on backend
    await donationService.verify(reference.reference)
    alert('Thank you for your donation!')
  }

  return (
    <button onClick={() => handlePayment(onSuccess, () => {})}>
      Donate ₦{formData.amount}
    </button>
  )
}
```

---

## 🎯 Event Handling

### **Click Events**
```jsx
function Counter() {
  const [count, setCount] = useState(0)

  const handleIncrement = () => {
    setCount(count + 1)
  }

  const handleDecrement = () => {
    setCount(prev => prev - 1) // Using function form
  }

  return (
    <div>
      <button onClick={handleDecrement}>-</button>
      <span>{count}</span>
      <button onClick={handleIncrement}>+</button>
    </div>
  )
}
```

### **Form Events**
```jsx
function SearchBar() {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault() // Prevent page reload
    console.log('Searching for:', query)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search projects..."
      />
      <button type="submit">Search</button>
    </form>
  )
}
```

### **Passing Arguments to Event Handlers**
```jsx
function ProjectList({ projects }) {
  const handleDelete = (id) => {
    console.log('Deleting project:', id)
  }

  return (
    <div>
      {projects.map(project => (
        <div key={project.id}>
          <h3>{project.title}</h3>
          {/* ✅ Correct - Use arrow function */}
          <button onClick={() => handleDelete(project.id)}>Delete</button>

          {/* ❌ Wrong - Calls immediately on render */}
          <button onClick={handleDelete(project.id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}
```

---

## 💾 Local Storage

### **Save to Local Storage**
```jsx
import { useState, useEffect } from 'react'

function DonationDraft() {
  const [draft, setDraft] = useState(() => {
    // Initialize from localStorage
    const saved = localStorage.getItem('donation_draft')
    return saved ? JSON.parse(saved) : { amount: 0, name: '' }
  })

  // Save to localStorage whenever draft changes
  useEffect(() => {
    localStorage.setItem('donation_draft', JSON.stringify(draft))
  }, [draft])

  return (
    <form>
      <input
        value={draft.name}
        onChange={(e) => setDraft(prev => ({ ...prev, name: e.target.value }))}
      />
    </form>
  )
}
```

---

## �� Styling with Tailwind

### **Basic Utility Classes**
```jsx
// Layout
<div className="container mx-auto px-4 py-8">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {/* Content */}
  </div>
</div>

// Typography
<h1 className="text-4xl font-bold text-gray-900">Title</h1>
<p className="text-base text-gray-600 leading-relaxed">Description</p>

// Colors
<div className="bg-green-500 text-white">Primary Color</div>
<div className="bg-gray-100 text-gray-800">Neutral Color</div>

// Spacing
<div className="p-4 m-2">Padding and Margin</div>
<div className="mt-8 mb-4 px-6 py-3">Individual spacing</div>

// Borders & Rounded
<div className="border border-gray-300 rounded-lg shadow-md">Card</div>

// Hover & Focus
<button className="bg-blue-500 hover:bg-blue-600 focus:ring-2 focus:ring-blue-300">
  Hover Me
</button>
```

---

## 🚨 Common Mistakes to Avoid

### **1. Mutating State Directly**
```jsx
// ❌ WRONG
const [items, setItems] = useState([1, 2, 3])
items.push(4) // Direct mutation
setItems(items)

// ✅ CORRECT
setItems([...items, 4]) // Create new array
```

### **2. Missing Keys in Lists**
```jsx
// ❌ WRONG
{projects.map(p => <ProjectCard {...p} />)}

// ✅ CORRECT
{projects.map(p => <ProjectCard key={p.id} {...p} />)}
```

### **3. useEffect Dependencies**
```jsx
// ❌ WRONG - Missing dependency
useEffect(() => {
  fetchProject(projectId)
}, [])

// ✅ CORRECT
useEffect(() => {
  fetchProject(projectId)
}, [projectId])
```

### **4. Async Functions in useEffect**
```jsx
// ❌ WRONG
useEffect(async () => {
  const data = await fetchData()
}, [])

// ✅ CORRECT
useEffect(() => {
  async function loadData() {
    const data = await fetchData()
  }
  loadData()
}, [])
```

---

## 📚 Quick Tips

1. **Always use functional components** (not class components)
2. **Use arrow functions** for event handlers to preserve `this`
3. **Extract repeated JSX** into components
4. **Use TypeScript** for better type safety (optional but recommended)
5. **Install React DevTools** browser extension for debugging
6. **Use `console.log`** liberally for debugging
7. **Read error messages** carefully - they're usually helpful
8. **Start simple** - don't over-engineer early

---

This cheat sheet covers 90% of what you'll need for the MCAN project. Keep it handy! 🚀
