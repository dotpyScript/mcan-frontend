# Getting Started - Your First Steps

Welcome to your React learning journey! This guide will help you take your first steps in building the MCAN donation website.

---

## 🎯 Phase 1: Setup & First Component (Start Here!)

### **Step 1: Create the Folder Structure**

Run these commands in your terminal to create the basic folders:

```bash
# Create main folders
mkdir -p src/components/common src/components/layout src/pages src/hooks src/api/services src/utils src/config src/router

# Create component subfolders
mkdir -p src/components/common/Button src/components/common/Input src/components/common/Card
mkdir -p src/components/layout/Header src/components/layout/Footer
mkdir -p src/pages/Home src/pages/About src/pages/Donate
```

Or create them manually using your file explorer.

---

### **Step 2: Your First Component - Button**

Create your first reusable component!

**File:** `src/components/common/Button/Button.jsx`

```jsx
function Button({ children, variant = 'primary', size = 'md', onClick, type = 'button' }) {
  // Define styles for different variants
  const variants = {
    primary: 'bg-green-600 hover:bg-green-700 text-white',
    secondary: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
    outline: 'border-2 border-green-600 text-green-600 hover:bg-green-50',
  }

  // Define styles for different sizes
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  // Combine all classes
  const className = `
    ${variants[variant]}
    ${sizes[size]}
    rounded-lg
    font-medium
    transition-colors
    cursor-pointer
    disabled:opacity-50
    disabled:cursor-not-allowed
  `.trim()

  return (
    <button className={className} onClick={onClick} type={type}>
      {children}
    </button>
  )
}

export default Button
```

**What you're learning:**
- Component structure
- Props (children, variant, size, onClick)
- Default prop values
- Template literals for className
- Export/import syntax

---

### **Step 3: Update App.jsx to Test Your Button**

**File:** `src/App.jsx`

```jsx
import Button from './components/common/Button/Button'

function App() {
  const handleClick = () => {
    alert('Button clicked!')
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          MCAN Donation Platform
        </h1>

        {/* Test different button variants */}
        <div className="space-x-4">
          <Button variant="primary" onClick={handleClick}>
            Primary Button
          </Button>

          <Button variant="secondary" onClick={handleClick}>
            Secondary Button
          </Button>

          <Button variant="outline" onClick={handleClick}>
            Outline Button
          </Button>
        </div>

        {/* Test different button sizes */}
        <div className="space-x-4">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </div>
    </div>
  )
}

export default App
```

---

### **Step 4: Add Tailwind Directives**

**File:** `src/index.css` (update existing file)

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Remove or comment out the existing CSS */

/* Custom styles (optional) */
body {
  margin: 0;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

---

### **Step 5: Run Your App!**

```bash
npm run dev
```

Open your browser to `http://localhost:5173` and you should see your buttons!

**Congratulations! You've created your first React component! 🎉**

---

## 🎯 Phase 2: Build More Components

### **Component 2: Input Component**

**File:** `src/components/common/Input/Input.jsx`

```jsx
function Input({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  error,
  required = false,
}) {
  return (
    <div className="mb-4">
      {/* Label */}
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Input field */}
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`
          w-full
          px-4
          py-2
          border
          rounded-lg
          focus:outline-none
          focus:ring-2
          transition-colors
          ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-green-500'}
        `}
      />

      {/* Error message */}
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  )
}

export default Input
```

**Test it in App.jsx:**

```jsx
import { useState } from 'react'
import Button from './components/common/Button/Button'
import Input from './components/common/Input/Input'

function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Name: ${name}, Email: ${email}`)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Test Form
        </h1>

        <form onSubmit={handleSubmit}>
          <Input
            label="Full Name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            required
          />

          <Input
            label="Email Address"
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your.email@example.com"
            required
          />

          <Button type="submit" variant="primary" size="lg">
            Submit
          </Button>
        </form>
      </div>
    </div>
  )
}

export default App
```

**What you're learning:**
- Controlled inputs
- Form handling
- State management with useState
- Event handlers
- Conditional rendering

---

### **Component 3: Card Component**

**File:** `src/components/common/Card/Card.jsx`

```jsx
function Card({ children, className = '' }) {
  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      {children}
    </div>
  )
}

export default Card
```

**Test it:**

```jsx
import Card from './components/common/Card/Card'

<Card>
  <h2 className="text-2xl font-bold mb-4">Project Title</h2>
  <p className="text-gray-600">Project description goes here...</p>
</Card>
```

---

## 🎯 Phase 3: Create Your First Page Component

### **Home Page**

**File:** `src/pages/Home/Home.jsx`

```jsx
import Button from '@/components/common/Button/Button'
import Card from '@/components/common/Card/Card'

function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-green-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Muslim Corpers Association of Nigeria
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Supporting Muslim corps members across Nigeria through education, welfare, and community development
          </p>
          <div className="space-x-4">
            <Button variant="primary" size="lg">
              Donate Now
            </Button>
            <Button variant="outline" size="lg">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <h3 className="text-4xl font-bold text-green-600 mb-2">500+</h3>
              <p className="text-gray-600">Projects Completed</p>
            </Card>

            <Card className="text-center">
              <h3 className="text-4xl font-bold text-green-600 mb-2">₦50M+</h3>
              <p className="text-gray-600">Funds Raised</p>
            </Card>

            <Card className="text-center">
              <h3 className="text-4xl font-bold text-green-600 mb-2">10,000+</h3>
              <p className="text-gray-600">Lives Impacted</p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
```

**Update App.jsx to show Home page:**

```jsx
import Home from './pages/Home/Home'

function App() {
  return <Home />
}

export default App
```

---

## 🎯 Phase 4: Setup React Router

### **Step 1: Install React Router**

```bash
npm install react-router-dom
```

### **Step 2: Create Router Configuration**

**File:** `src/router/AppRouter.jsx`

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '@/pages/Home/Home'

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter
```

### **Step 3: Update main.jsx**

**File:** `src/main.jsx`

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppRouter from './router/AppRouter.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppRouter />
  </StrictMode>,
)
```

---

## 🎯 Phase 5: Add More Pages

### **Create About Page**

**File:** `src/pages/About/About.jsx`

```jsx
function About() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">About MCAN</h1>
        <p className="text-lg text-gray-600 mb-4">
          The Muslim Corpers Association of Nigeria (MCAN) is a religious organization
          established to cater for the spiritual, educational and welfare needs of
          Muslim Youth Corps Members serving across Nigeria.
        </p>
      </div>
    </div>
  )
}

export default About
```

### **Update Router**

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from '@/pages/Home/Home'
import About from '@/pages/About/About'

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  )
}
```

---

## 🎯 Phase 6: Add Navigation Header

### **Create Header Component**

**File:** `src/components/layout/Header/Header.jsx`

```jsx
import { Link } from 'react-router-dom'
import Button from '@/components/common/Button/Button'

function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-green-600">
            MCAN
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="text-gray-700 hover:text-green-600">
              Home
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-green-600">
              About
            </Link>
            <Link to="/projects" className="text-gray-700 hover:text-green-600">
              Projects
            </Link>
            <Link to="/events" className="text-gray-700 hover:text-green-600">
              Events
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-green-600">
              Contact
            </Link>
          </nav>

          {/* CTA Button */}
          <Link to="/donate">
            <Button variant="primary">Donate Now</Button>
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header
```

### **Create Layout Component**

**File:** `src/components/layout/Layout.jsx`

```jsx
import { Outlet } from 'react-router-dom'
import Header from './Header/Header'

function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
```

### **Update Router with Layout**

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from '@/components/layout/Layout'
import Home from '@/pages/Home/Home'
import About from '@/pages/About/About'

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
```

---

## 🔧 Important Configuration

### **Setup Path Aliases (Optional but Recommended)**

**File:** `vite.config.js`

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

Now you can import like this:
```jsx
import Button from '@/components/common/Button/Button'
// Instead of
import Button from '../../components/common/Button/Button'
```

---

## 📝 Your Learning Checklist

After completing these steps, you should understand:

- [x] How to create functional components
- [x] How to use props
- [x] How to manage state with useState
- [x] How to handle events
- [x] How to create reusable components
- [x] How to use Tailwind CSS for styling
- [x] How to setup React Router
- [x] How to create multi-page applications
- [x] How to create layout components

---

## 🎯 Next Steps

1. **Practice**: Modify the components, add your own styles
2. **Experiment**: Try breaking things and fixing them
3. **Build**: Create more pages (Projects, Events, Contact)
4. **Learn**: Read the React documentation
5. **Progress**: Move to Phase 2 in PROJECT_STRUCTURE.md

---

## 🆘 Troubleshooting

### **Import errors?**
- Make sure file paths are correct
- Check if you exported the component with `export default`
- Restart the dev server (`npm run dev`)

### **Styles not working?**
- Check if Tailwind is configured in `tailwind.config.js`
- Make sure `@tailwind` directives are in `index.css`
- Clear browser cache

### **Component not rendering?**
- Check browser console for errors
- Use `console.log()` to debug
- Make sure you're importing and using the component correctly

---

## 💡 Pro Tips

1. **Use React DevTools** - Install the browser extension
2. **Read error messages** - They usually tell you what's wrong
3. **Console.log everything** - Don't be afraid to debug
4. **Take breaks** - Learning takes time
5. **Ask questions** - There are no stupid questions
6. **Build iteratively** - Start simple, add features gradually

---

**You're ready to start coding! Open your editor and let's build something amazing! 🚀**

Remember: I'm here as your tutor. As you code, you can ask me:
- "Why isn't this working?"
- "How do I implement [feature]?"
- "Can you explain [concept]?"
- "Is this the right approach?"

Happy coding!
