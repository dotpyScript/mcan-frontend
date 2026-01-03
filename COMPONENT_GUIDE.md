# Component Building Guide

A visual guide to help you understand how components fit together in the MCAN project.

---

## 🧩 Component Hierarchy Visualization

```
App (Root Component)
│
└─── AppRouter
     │
     └─── Layout
          ├─── Header
          │    ├─── Logo (Link)
          │    ├─── Navigation
          │    │    └─── NavLink (multiple)
          │    └─── Button (Donate CTA)
          │
          ├─── Main Content (Changes per route)
          │    │
          │    ├─── Home Page
          │    │    ├─── HeroSection
          │    │    │    ├─── Heading
          │    │    │    ├─── Description
          │    │    │    └─── Button (multiple)
          │    │    │
          │    │    ├─── StatsSection
          │    │    │    └─── Card (3x)
          │    │    │         ├─── Statistic
          │    │    │         └─── Label
          │    │    │
          │    │    ├─── ProjectList
          │    │    │    └─── ProjectCard (multiple)
          │    │    │         ├─── Image
          │    │    │         ├─── Title
          │    │    │         ├─── Description
          │    │    │         ├─── ProgressBar
          │    │    │         └─── Button
          │    │    │
          │    │    └─── CTASection
          │    │         ├─── Heading
          │    │         └─── Button
          │    │
          │    ├─── Projects Page
          │    │    ├─── Filter Bar
          │    │    │    ├─── Input (search)
          │    │    │    └─── Select (category)
          │    │    │
          │    │    └─── ProjectList
          │    │         └─── ProjectCard (multiple)
          │    │
          │    ├─── Donate Page
          │    │    └─── DonationForm
          │    │         ├─── DonationAmountSelector
          │    │         │    └─── Button (preset amounts)
          │    │         │
          │    │         ├─── DonorInfoForm
          │    │         │    ├─── Input (name)
          │    │         │    ├─── Input (email)
          │    │         │    ├─── Input (phone)
          │    │         │    └─── Input (message)
          │    │         │
          │    │         ├─── Button (Submit)
          │    │         │
          │    │         └─── PaymentModal
          │    │              └─── Paystack Component
          │    │
          │    └─── Events Page
          │         ├─── EventCalendar (optional)
          │         └─── EventList
          │              └─── EventCard (multiple)
          │                   ├─── Image
          │                   ├─── Date Badge
          │                   ├─── Title
          │                   ├─── Description
          │                   └─── Button
          │
          └─── Footer
               ├─── Logo
               ├─── Quick Links
               ├─── Contact Info
               └─── Social Media Links
```

---

## 🎯 Component Categories Explained

### **1. Layout Components** (Structure)
These components define the overall page structure.

```jsx
// Layout.jsx - The wrapper for all pages
<Layout>
  <Header />      {/* Always visible */}
  <main>
    {children}    {/* Page content changes */}
  </main>
  <Footer />      {/* Always visible */}
</Layout>
```

**When to create:**
- When you need consistent structure across multiple pages
- Header, Footer, Sidebar, Navigation

---

### **2. Common Components** (Reusable UI)
Small, reusable components used throughout the app.

```jsx
// Button.jsx
<Button variant="primary" size="lg" onClick={handleClick}>
  Donate Now
</Button>

// Input.jsx
<Input
  label="Email"
  type="email"
  value={email}
  onChange={setEmail}
  error={errors.email}
/>

// Card.jsx
<Card>
  <h3>Project Title</h3>
  <p>Description...</p>
</Card>
```

**When to create:**
- When the same UI element appears in multiple places
- Button, Input, Card, Modal, Badge, Alert, Loader

---

### **3. Feature Components** (Business Logic)
Components specific to a feature with business logic.

```jsx
// DonationForm.jsx
<DonationForm>
  <DonationAmountSelector />
  <DonorInfoForm />
  <PaymentButton />
</DonationForm>

// ProjectCard.jsx
<ProjectCard project={project}>
  <img src={project.image} />
  <h3>{project.title}</h3>
  <ProgressBar current={project.raised} goal={project.goal} />
  <DonateButton projectId={project.id} />
</ProjectCard>
```

**When to create:**
- When combining multiple common components
- When you have specific business logic
- ProjectCard, DonationForm, EventCard, ReviewForm

---

### **4. Page Components** (Routes)
Top-level components that represent entire pages.

```jsx
// Home.jsx
function Home() {
  return (
    <div>
      <HeroSection />
      <StatsSection />
      <ProjectList />
      <CTASection />
    </div>
  )
}

// Projects.jsx
function Projects() {
  const { projects, loading } = useProjects()

  return (
    <div>
      <h1>Our Projects</h1>
      <FilterBar />
      <ProjectList projects={projects} loading={loading} />
    </div>
  )
}
```

**When to create:**
- One page component per route
- Home, About, Projects, Donate, Events, Contact

---

## 🔄 Data Flow Example

Let's trace how data flows when a user donates:

```
User enters amount
       ↓
DonationForm (state: amount)
       ↓
User clicks "Pay Now"
       ↓
handlePayment() function
       ↓
usePaystack hook
       ↓
Paystack Modal opens
       ↓
User completes payment
       ↓
onSuccess callback
       ↓
donationService.create() (API call)
       ↓
Backend saves to database
       ↓
Success message shown
       ↓
Navigate to Thank You page
```

**Code Example:**

```jsx
// DonationForm.jsx
function DonationForm() {
  // 1. State
  const [formData, setFormData] = useState({
    amount: 0,
    email: '',
    name: ''
  })

  // 2. Custom hook for payment
  const { handlePayment } = usePaystack({
    amount: formData.amount,
    email: formData.email
  })

  // 3. Success handler
  const onPaymentSuccess = async (reference) => {
    // 4. Call API to save donation
    await donationService.create({
      ...formData,
      reference: reference.reference
    })

    // 5. Show success message
    alert('Thank you for your donation!')

    // 6. Navigate away
    navigate('/thank-you')
  }

  // 7. Render form
  return (
    <form>
      <Input
        label="Amount"
        value={formData.amount}
        onChange={(e) => setFormData({...formData, amount: e.target.value})}
      />
      <Button onClick={() => handlePayment(onPaymentSuccess)}>
        Pay Now
      </Button>
    </form>
  )
}
```

---

## 🎨 Component Composition Patterns

### **Pattern 1: Container and Presentational**

**Container Component** (Smart - has logic)
```jsx
// pages/Projects/Projects.jsx
function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchProjects()
  }, [])

  const filteredProjects = projects.filter(p =>
    filter === 'all' ? true : p.category === filter
  )

  return (
    <div>
      <ProjectFilter filter={filter} onChange={setFilter} />
      <ProjectList projects={filteredProjects} loading={loading} />
    </div>
  )
}
```

**Presentational Component** (Dumb - just displays)
```jsx
// components/projects/ProjectList/ProjectList.jsx
function ProjectList({ projects, loading }) {
  if (loading) return <Loader />

  return (
    <div className="grid grid-cols-3 gap-4">
      {projects.map(project => (
        <ProjectCard key={project.id} {...project} />
      ))}
    </div>
  )
}
```

---

### **Pattern 2: Compound Components**

Components that work together as a family:

```jsx
// DonationForm (parent)
<DonationForm>
  <DonationForm.AmountSelector />
  <DonationForm.DonorInfo />
  <DonationForm.PaymentMethod />
  <DonationForm.SubmitButton />
</DonationForm>

// Implementation
function DonationForm({ children }) {
  const [formData, setFormData] = useState({})

  // Share state with children via Context
  return (
    <DonationContext.Provider value={{ formData, setFormData }}>
      <form>{children}</form>
    </DonationContext.Provider>
  )
}

DonationForm.AmountSelector = function AmountSelector() {
  const { formData, setFormData } = useDonation()
  return <input value={formData.amount} />
}
```

---

## 📋 Component Checklist

When creating a new component, ask yourself:

### **Purpose**
- [ ] What is this component's single responsibility?
- [ ] Is this component doing too much? (Should it be split?)
- [ ] Will this component be reused? (Common vs Feature component)

### **Props**
- [ ] What props does it need?
- [ ] Are the prop names clear and descriptive?
- [ ] Do I need default values for any props?
- [ ] Should any props be required?

### **State**
- [ ] Does this component need state?
- [ ] Should the state live here or in a parent component?
- [ ] Am I managing too much state in one component?

### **Styling**
- [ ] Am I using Tailwind utilities?
- [ ] Is the component responsive?
- [ ] Does it match the design system?

### **Accessibility**
- [ ] Are there proper labels for inputs?
- [ ] Can it be navigated with keyboard?
- [ ] Are there appropriate ARIA attributes?

---

## 🎓 Building Your First Feature Component

Let's build a `ProjectCard` component step by step:

### **Step 1: Plan the Component**

What does it need to display?
- Project image
- Project title
- Description
- Progress bar (funds raised vs goal)
- Donate button

### **Step 2: Identify Props**

```jsx
function ProjectCard({
  id,           // For routing
  title,        // Display
  description,  // Display
  image,        // Display
  raised,       // For progress calculation
  goal,         // For progress calculation
  category      // For filtering/display
}) {
  // Component logic here
}
```

### **Step 3: Break Down into Smaller Components**

```jsx
function ProjectCard({ id, title, description, image, raised, goal, category }) {
  const progress = (raised / goal) * 100

  return (
    <Card>
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover rounded-t-lg"
      />

      {/* Content */}
      <div className="p-4">
        {/* Category Badge */}
        <Badge color="green">{category}</Badge>

        {/* Title */}
        <h3 className="text-xl font-bold mt-2 mb-2">{title}</h3>

        {/* Description */}
        <p className="text-gray-600 mb-4">{description}</p>

        {/* Progress Bar */}
        <ProgressBar value={progress} />

        {/* Stats */}
        <div className="flex justify-between text-sm mb-4">
          <span className="font-bold">₦{raised.toLocaleString()}</span>
          <span className="text-gray-500">of ₦{goal.toLocaleString()}</span>
        </div>

        {/* Donate Button */}
        <Button
          variant="primary"
          size="md"
          onClick={() => navigate(`/donate?project=${id}`)}
        >
          Donate Now
        </Button>
      </div>
    </Card>
  )
}
```

### **Step 4: Extract Reusable Parts**

Notice we use:
- `<Card>` - Common component
- `<Badge>` - Common component
- `<ProgressBar>` - Common component (needs to be created)
- `<Button>` - Common component

This is good! We're composing from smaller pieces.

---

## 🔨 Creating the ProgressBar Component

Let's create one of the missing pieces:

```jsx
// components/common/ProgressBar/ProgressBar.jsx
function ProgressBar({ value, max = 100, color = 'green' }) {
  // Ensure value is between 0 and max
  const percentage = Math.min(Math.max(value, 0), max)

  const colors = {
    green: 'bg-green-600',
    blue: 'bg-blue-600',
    red: 'bg-red-600',
  }

  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5">
      <div
        className={`${colors[color]} h-2.5 rounded-full transition-all duration-300`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}

export default ProgressBar
```

**Usage:**
```jsx
<ProgressBar value={75} color="green" />  // 75% progress
<ProgressBar value={30} color="blue" />   // 30% progress
```

---

## 📊 Component Size Guidelines

### **Small Component** (< 50 lines)
- Button, Input, Badge, Card
- Single responsibility
- Minimal or no logic
- Highly reusable

### **Medium Component** (50-150 lines)
- ProjectCard, EventCard, DonationForm
- Some business logic
- Composed of smaller components
- Feature-specific but reusable

### **Large Component** (150-300 lines)
- Page components, complex forms
- Orchestrates multiple components
- Significant business logic
- Consider breaking into smaller pieces

### **Too Large** (> 300 lines)
- ⚠️ Probably needs to be split
- Hard to test and maintain
- Violates single responsibility

---

## 🎯 Next Steps

1. **Start with Common Components**
   - Build Button ✅
   - Build Input ✅
   - Build Card ✅
   - Build Badge
   - Build ProgressBar
   - Build Loader

2. **Then Layout Components**
   - Build Header
   - Build Footer
   - Build Layout

3. **Then Feature Components**
   - Build ProjectCard
   - Build EventCard
   - Build DonationForm

4. **Finally Page Components**
   - Build Home page
   - Build Projects page
   - Build Donate page

---

## 💡 Pro Tips

1. **Start Simple** - Get it working, then make it pretty
2. **Extract Early** - If you copy-paste code, make it a component
3. **Think in Components** - Break UIs into component hierarchies
4. **Props Down, Events Up** - Data flows down, events bubble up
5. **Composition > Inheritance** - Build complex UIs by composing simple components
6. **Test As You Go** - View each component in isolation before integrating

---

**Remember: Every large application is just a bunch of small components working together!**

Start small, build incrementally, and before you know it, you'll have a complete application! 🚀
