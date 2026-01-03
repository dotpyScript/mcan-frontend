# MCAN Frontend Architecture Guide

## 🏗️ Architecture Overview

This document explains the architectural decisions and patterns used in the MCAN donation website.

---

## 📐 Architecture Pattern: Component-Based Architecture

### **Why Component-Based?**
- **Reusability**: Build once, use everywhere
- **Maintainability**: Easy to locate and fix bugs
- **Scalability**: Add features without breaking existing code
- **Testability**: Test components in isolation

---

## 🎯 Component Hierarchy

```
App
├── Layout
│   ├── Header
│   │   ├── Navigation
│   │   └── MobileMenu
│   ├── Main Content (Pages)
│   │   ├── Home
│   │   │   ├── HeroSection
│   │   │   ├── StatsSection
│   │   │   ├── ProjectList
│   │   │   └── CTASection
│   │   ├── Projects
│   │   │   └── ProjectCard (multiple)
│   │   ├── Donate
│   │   │   ├── DonationForm
│   │   │   └── PaymentModal
│   │   └── Events
│   │       └── EventCard (multiple)
│   └── Footer
```

---

## 📂 Folder Structure Philosophy

### **1. `/components` - UI Building Blocks**

#### **`/components/common`** - Atomic Components
These are the smallest, most reusable components (like atoms in chemistry):

```jsx
// Button.jsx - Used everywhere in the app
<Button variant="primary" size="lg">Donate Now</Button>
<Button variant="secondary" size="sm">Learn More</Button>
```

**Principle:** Should have NO business logic, only UI logic

#### **`/components/layout`** - Structural Components
Components that define the page structure:

```jsx
// Layout.jsx - Wraps all pages
<Layout>
  <Header />
  <main>{children}</main>
  <Footer />
</Layout>
```

#### **`/components/donation`, `/components/projects`** - Feature Components
Components specific to a feature:

```jsx
// DonationForm.jsx - Only used for donations
<DonationForm onSubmit={handleDonate} />
```

**Principle:** Can contain business logic related to their feature

---

### **2. `/pages` - Route Components**

Each page represents a URL route:

```jsx
// pages/Home/Home.jsx
import HeroSection from '@/components/sections/HeroSection'
import StatsSection from '@/components/sections/StatsSection'

function Home() {
  return (
    <div>
      <HeroSection />
      <StatsSection />
      {/* Orchestrates section components */}
    </div>
  )
}
```

**Principle:** Pages are composers - they assemble components but have minimal logic

---

### **3. `/hooks` - Custom React Hooks**

Reusable logic extracted into hooks:

```jsx
// useProjects.js
export function useProjects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchProjects()
  }, [])

  return { projects, loading, error }
}

// Usage in component:
const { projects, loading, error } = useProjects()
```

**Principle:** If you use the same logic in multiple components, make it a hook

---

### **4. `/api` - API Communication Layer**

Centralized API calls:

```javascript
// api/services/donationService.js
import api from '../index'

export const donationService = {
  create: async (donationData) => {
    const response = await api.post('/donations', donationData)
    return response.data
  },

  getAll: async () => {
    const response = await api.get('/donations')
    return response.data
  }
}

// Usage in component:
import { donationService } from '@/api/services/donationService'

const donation = await donationService.create(data)
```

**Principle:** Components should NEVER make direct API calls - always use services

---

### **5. `/context` - Global State Management**

Share state across the entire app:

```jsx
// context/DonationContext.jsx
export const DonationContext = createContext()

export function DonationProvider({ children }) {
  const [cart, setCart] = useState([])

  const addToCart = (item) => {
    setCart([...cart, item])
  }

  return (
    <DonationContext.Provider value={{ cart, addToCart }}>
      {children}
    </DonationContext.Provider>
  )
}

// Usage:
const { cart, addToCart } = useContext(DonationContext)
```

**Principle:** Only use Context for truly global state (user auth, theme, cart)

---

### **6. `/utils` - Pure Utility Functions**

Helper functions with no side effects:

```javascript
// utils/formatters.js
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN'
  }).format(amount)
}

// utils/validators.js
export function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}
```

**Principle:** Utils should be pure functions - same input always produces same output

---

## 🔄 Data Flow Architecture

### **Unidirectional Data Flow**

```
User Action → Event Handler → State Update → Re-render
```

Example:
```jsx
function DonationForm() {
  const [amount, setAmount] = useState(0)

  // 1. User clicks button (User Action)
  const handleAmountChange = (newAmount) => {
    // 2. Event Handler called
    setAmount(newAmount) // 3. State Update
  }

  // 4. Component re-renders with new amount
  return <div>Amount: {amount}</div>
}
```

---

## 🎨 Component Design Patterns

### **Pattern 1: Presentational vs Container Components**

#### **Presentational (Dumb) Components**
- Focus on how things look
- Receive data via props
- No state or API calls

```jsx
// components/projects/ProjectCard/ProjectCard.jsx
function ProjectCard({ title, description, image, progress }) {
  return (
    <div className="card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
      <ProgressBar value={progress} />
    </div>
  )
}
```

#### **Container (Smart) Components**
- Focus on how things work
- Fetch data, manage state
- Pass data to presentational components

```jsx
// pages/Projects/Projects.jsx
function Projects() {
  const { projects, loading } = useProjects() // Container logic

  if (loading) return <Loader />

  return (
    <div>
      {projects.map(project => (
        <ProjectCard key={project.id} {...project} />
      ))}
    </div>
  )
}
```

---

### **Pattern 2: Compound Components**

Components that work together:

```jsx
// DonationForm as compound component
<DonationForm>
  <DonationForm.AmountSelector />
  <DonationForm.DonorInfo />
  <DonationForm.PaymentMethod />
  <DonationForm.SubmitButton />
</DonationForm>
```

---

### **Pattern 3: Render Props Pattern**

Share logic between components:

```jsx
function DataFetcher({ url, render }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setData(data)
        setLoading(false)
      })
  }, [url])

  return render({ data, loading })
}

// Usage:
<DataFetcher
  url="/api/projects"
  render={({ data, loading }) => (
    loading ? <Loader /> : <ProjectList projects={data} />
  )}
/>
```

---

## 🔐 Security Architecture

### **Security Layers**

```
User Input → Frontend Validation → API Call → Backend Validation → Database
```

### **Frontend Security Checklist**

1. **Input Sanitization**
```javascript
// utils/sanitize.js
export function sanitizeInput(input) {
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .trim()
}
```

2. **Environment Variables**
```javascript
// ✅ GOOD - Public key in frontend
const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY

// ❌ BAD - Secret key should NEVER be in frontend
const secretKey = import.meta.env.VITE_PAYSTACK_SECRET_KEY // NEVER DO THIS!
```

3. **API Security**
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

// Add request interceptor for auth tokens
api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Add response interceptor for error handling
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // Redirect to login
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
```

4. **XSS Prevention**
- Never use `dangerouslySetInnerHTML` unless absolutely necessary
- Always validate and sanitize user input
- Use Content Security Policy (CSP) headers

---

## 🚀 Performance Architecture

### **Optimization Strategies**

#### **1. Code Splitting**
```jsx
import { lazy, Suspense } from 'react'

// Lazy load heavy components
const Projects = lazy(() => import('./pages/Projects/Projects'))

function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </Suspense>
  )
}
```

#### **2. Memoization**
```jsx
import { memo, useMemo, useCallback } from 'react'

// Memoize expensive components
const ProjectCard = memo(({ project }) => {
  return <div>{project.title}</div>
})

// Memoize expensive calculations
function ProjectList({ projects }) {
  const sortedProjects = useMemo(() => {
    return projects.sort((a, b) => b.priority - a.priority)
  }, [projects])

  // Memoize callback functions
  const handleClick = useCallback((id) => {
    console.log('Clicked project:', id)
  }, [])

  return sortedProjects.map(project => (
    <ProjectCard key={project.id} project={project} onClick={handleClick} />
  ))
}
```

#### **3. Image Optimization**
```jsx
// Use appropriate image formats
<img
  src="/images/project.webp"
  alt="Project"
  loading="lazy"  // Lazy load images
  width="400"
  height="300"
/>
```

---

## 🧪 Testing Architecture

### **Testing Pyramid**

```
        /\
       /  \      E2E Tests (Few)
      /----\
     /      \    Integration Tests (Some)
    /--------\
   /          \  Unit Tests (Many)
  /____________\
```

### **Unit Test Example**
```jsx
// Button.test.jsx
import { render, screen, fireEvent } from '@testing-library/react'
import Button from './Button'

describe('Button Component', () => {
  test('renders button with text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  test('calls onClick when clicked', () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Click me</Button>)

    fireEvent.click(screen.getByText('Click me'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  test('applies correct variant class', () => {
    const { container } = render(<Button variant="primary">Click me</Button>)
    expect(container.firstChild).toHaveClass('btn-primary')
  })
})
```

---

## 📊 State Management Decision Tree

```
Do you need state?
├─ No → Use props
└─ Yes → Where should it live?
    ├─ Only one component needs it?
    │   └─ Use useState in that component
    ├─ Multiple components need it?
    │   ├─ Close siblings?
    │   │   └─ Lift state to parent component
    │   └─ Far apart in tree?
    │       ├─ Few components (2-3)?
    │       │   └─ Pass props down (prop drilling)
    │       └─ Many components?
    │           └─ Use Context API
```

---

## 🔌 API Integration Architecture

### **Service Layer Pattern**

```javascript
// api/services/projectService.js
import api from '../index'
import { endpoints } from '../endpoints'

export const projectService = {
  // Get all projects
  getAll: async (filters = {}) => {
    try {
      const response = await api.get(endpoints.projects.getAll, {
        params: filters
      })
      return response.data
    } catch (error) {
      console.error('Failed to fetch projects:', error)
      throw error
    }
  },

  // Get single project
  getById: async (id) => {
    try {
      const response = await api.get(endpoints.projects.getById(id))
      return response.data
    } catch (error) {
      console.error(`Failed to fetch project ${id}:`, error)
      throw error
    }
  },

  // Create project (admin only)
  create: async (projectData) => {
    try {
      const response = await api.post(endpoints.projects.create, projectData)
      return response.data
    } catch (error) {
      console.error('Failed to create project:', error)
      throw error
    }
  }
}
```

```javascript
// api/endpoints.js
const API_VERSION = 'v1'

export const endpoints = {
  projects: {
    getAll: `/${API_VERSION}/projects`,
    getById: (id) => `/${API_VERSION}/projects/${id}`,
    create: `/${API_VERSION}/projects`,
    update: (id) => `/${API_VERSION}/projects/${id}`,
    delete: (id) => `/${API_VERSION}/projects/${id}`,
  },
  donations: {
    create: `/${API_VERSION}/donations`,
    verify: (reference) => `/${API_VERSION}/donations/verify/${reference}`,
  },
  events: {
    getAll: `/${API_VERSION}/events`,
    getById: (id) => `/${API_VERSION}/events/${id}`,
  }
}
```

---

## 🎯 Routing Architecture

```javascript
// router/AppRouter.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from '@/components/layout/Layout'

// Public routes
import Home from '@/pages/Home/Home'
import Projects from '@/pages/Projects/Projects'
import ProjectDetails from '@/pages/Projects/ProjectDetails'

// Lazy load heavy pages
const Events = lazy(() => import('@/pages/Events/Events'))
const Gallery = lazy(() => import('@/pages/Gallery/Gallery'))

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Routes with layout */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="projects">
            <Route index element={<Projects />} />
            <Route path=":projectId" element={<ProjectDetails />} />
          </Route>
          <Route path="events">
            <Route index element={<Events />} />
            <Route path=":eventId" element={<EventDetails />} />
          </Route>
          <Route path="donate" element={<Donate />} />
          <Route path="contact" element={<Contact />} />
        </Route>

        {/* 404 Not Found */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
```

---

## 💾 Local Storage Architecture

```javascript
// utils/storage.js
const STORAGE_KEYS = {
  DONATION_DRAFT: 'mcan_donation_draft',
  USER_PREFERENCES: 'mcan_user_preferences',
  AUTH_TOKEN: 'mcan_auth_token',
}

class Storage {
  static set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('Failed to save to localStorage:', error)
    }
  }

  static get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch (error) {
      console.error('Failed to read from localStorage:', error)
      return defaultValue
    }
  }

  static remove(key) {
    try {
      localStorage.removeItem(key)
    } catch (error) {
      console.error('Failed to remove from localStorage:', error)
    }
  }

  static clear() {
    try {
      localStorage.clear()
    } catch (error) {
      console.error('Failed to clear localStorage:', error)
    }
  }
}

export { Storage, STORAGE_KEYS }

// Usage:
import { Storage, STORAGE_KEYS } from '@/utils/storage'

// Save donation draft
Storage.set(STORAGE_KEYS.DONATION_DRAFT, donationData)

// Get donation draft
const draft = Storage.get(STORAGE_KEYS.DONATION_DRAFT)
```

---

## 🎨 Styling Architecture (Tailwind CSS)

### **Utility-First Approach**

```jsx
// ✅ GOOD - Use Tailwind utilities
<button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors">
  Donate Now
</button>

// ❌ AVOID - Custom CSS unless necessary
<button className="custom-donate-button">Donate Now</button>
```

### **Component Variants Pattern**

```javascript
// components/common/Button/Button.jsx
const buttonVariants = {
  primary: 'bg-green-600 hover:bg-green-700 text-white',
  secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
  outline: 'border-2 border-green-600 text-green-600 hover:bg-green-50',
}

const buttonSizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

function Button({ variant = 'primary', size = 'md', children, ...props }) {
  const className = `
    ${buttonVariants[variant]}
    ${buttonSizes[size]}
    rounded-lg font-medium transition-colors
  `.trim()

  return (
    <button className={className} {...props}>
      {children}
    </button>
  )
}
```

---

## 📱 Responsive Design Architecture

### **Mobile-First Approach**

```jsx
// Start with mobile, enhance for larger screens
<div className="
  grid
  grid-cols-1           // Mobile: 1 column
  md:grid-cols-2        // Tablet: 2 columns
  lg:grid-cols-3        // Desktop: 3 columns
  gap-4                 // Mobile gap
  md:gap-6              // Larger gap on tablet+
">
  {projects.map(project => (
    <ProjectCard key={project.id} {...project} />
  ))}
</div>
```

### **Breakpoints**
```javascript
// Tailwind default breakpoints
sm: 640px   // Small tablets
md: 768px   // Tablets
lg: 1024px  // Laptops
xl: 1280px  // Desktops
2xl: 1536px // Large desktops
```

---

## 🔄 Error Handling Architecture

### **Error Boundary Component**

```jsx
// components/common/ErrorBoundary.jsx
import { Component } from 'react'

class ErrorBoundary extends Component {
  state = { hasError: false, error: null }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
    // Send to error tracking service (Sentry, etc.)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-container">
          <h1>Oops! Something went wrong</h1>
          <p>We're working on fixing this issue.</p>
          <button onClick={() => window.location.reload()}>
            Reload Page
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

// Usage in App.jsx
<ErrorBoundary>
  <AppRouter />
</ErrorBoundary>
```

---

## 📦 Build & Deployment Architecture

### **Build Process**

```bash
# Development
npm run dev     # Hot reload, source maps, dev tools

# Production
npm run build   # Minified, optimized, tree-shaken
npm run preview # Preview production build locally
```

### **Environment-Specific Builds**

```javascript
// vite.config.js
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  define: {
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
  },
  build: {
    sourcemap: mode === 'development',
    minify: mode === 'production' ? 'esbuild' : false,
  }
}))
```

---

## 🎓 Learning Progression

### **Week 1-2: Foundation**
- Understand component structure
- Learn props and state
- Master JSX syntax

### **Week 3-4: Intermediate**
- React Router navigation
- useEffect for side effects
- Custom hooks

### **Week 5-6: Advanced**
- Context API
- API integration
- Performance optimization

### **Week 7-8: Expert**
- Testing
- Security
- Deployment

---

## 📌 Key Principles to Remember

1. **Component Composition** - Build complex UIs from simple components
2. **Single Responsibility** - Each component should do one thing well
3. **DRY (Don't Repeat Yourself)** - Extract repeated logic into hooks/utils
4. **Props Down, Events Up** - Data flows down, events bubble up
5. **Separation of Concerns** - UI, logic, and data should be separate
6. **Progressive Enhancement** - Start simple, add complexity when needed

---

**This architecture is designed to scale with your learning and the project's growth. Start simple and add complexity as you understand more!**
