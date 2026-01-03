# MCAN Donation Website - Project Structure & Learning Guide

## 🎯 Project Overview
A modern, secure donation platform for Muslim Corpers Association of Nigeria (MCAN) built with React, Vite, and Tailwind CSS.

---

## 📁 Complete File Structure

```
mcan-frontend/
│
├── public/
│   ├── favicon_io/              # Favicon files (already exists)
│   ├── images/
│   │   ├── logo/
│   │   │   ├── mcan-logo.svg
│   │   │   └── mcan-logo-white.svg
│   │   ├── hero/
│   │   │   ├── hero-banner.jpg
│   │   │   └── hero-bg.jpg
│   │   ├── projects/            # Project images
│   │   └── events/              # Event images
│   └── robots.txt
│
├── src/
│   │
│   ├── api/                     # API Integration Layer
│   │   ├── index.js            # Axios instance configuration
│   │   ├── endpoints.js        # API endpoint constants
│   │   └── services/
│   │       ├── donationService.js
│   │       ├── projectService.js
│   │       ├── eventService.js
│   │       ├── reviewService.js
│   │       └── paystackService.js
│   │
│   ├── assets/                  # Static Assets
│   │   ├── icons/
│   │   │   └── index.js        # SVG icon components
│   │   └── images/             # Imported images
│   │
│   ├── components/              # Reusable Components
│   │   │
│   │   ├── common/             # Shared UI Components
│   │   │   ├── Button/
│   │   │   │   ├── Button.jsx
│   │   │   │   └── Button.test.jsx
│   │   │   ├── Input/
│   │   │   │   ├── Input.jsx
│   │   │   │   └── Input.test.jsx
│   │   │   ├── Card/
│   │   │   │   └── Card.jsx
│   │   │   ├── Modal/
│   │   │   │   └── Modal.jsx
│   │   │   ├── Loader/
│   │   │   │   └── Loader.jsx
│   │   │   ├── Alert/
│   │   │   │   └── Alert.jsx
│   │   │   └── Badge/
│   │   │       └── Badge.jsx
│   │   │
│   │   ├── layout/             # Layout Components
│   │   │   ├── Header/
│   │   │   │   ├── Header.jsx
│   │   │   │   ├── Navigation.jsx
│   │   │   │   └── MobileMenu.jsx
│   │   │   ├── Footer/
│   │   │   │   └── Footer.jsx
│   │   │   └── Layout.jsx      # Main layout wrapper
│   │   │
│   │   ├── donation/           # Donation Related Components
│   │   │   ├── DonationForm/
│   │   │   │   ├── DonationForm.jsx
│   │   │   │   ├── DonationAmountSelector.jsx
│   │   │   │   └── DonorInfoForm.jsx
│   │   │   ├── PaymentModal/
│   │   │   │   └── PaymentModal.jsx
│   │   │   └── DonationCard/
│   │   │       └── DonationCard.jsx
│   │   │
│   │   ├── projects/           # Project Components
│   │   │   ├── ProjectCard/
│   │   │   │   └── ProjectCard.jsx
│   │   │   ├── ProjectList/
│   │   │   │   └── ProjectList.jsx
│   │   │   ├── ProjectDetail/
│   │   │   │   └── ProjectDetail.jsx
│   │   │   └── ProjectProgress/
│   │   │       └── ProjectProgress.jsx
│   │   │
│   │   ├── events/             # Event Components
│   │   │   ├── EventCard/
│   │   │   │   └── EventCard.jsx
│   │   │   ├── EventList/
│   │   │   │   └── EventList.jsx
│   │   │   └── EventCalendar/
│   │   │       └── EventCalendar.jsx
│   │   │
│   │   ├── reviews/            # Review Components
│   │   │   ├── ReviewCard/
│   │   │   │   └── ReviewCard.jsx
│   │   │   ├── ReviewList/
│   │   │   │   └── ReviewList.jsx
│   │   │   └── ReviewForm/
│   │   │       └── ReviewForm.jsx
│   │   │
│   │   └── sections/           # Page Sections
│   │       ├── HeroSection/
│   │       │   └── HeroSection.jsx
│   │       ├── AboutSection/
│   │       │   └── AboutSection.jsx
│   │       ├── StatsSection/
│   │       │   └── StatsSection.jsx
│   │       └── CTASection/
│   │           └── CTASection.jsx
│   │
│   ├── pages/                  # Page Components (Route Pages)
│   │   ├── Home/
│   │   │   └── Home.jsx
│   │   ├── About/
│   │   │   └── About.jsx
│   │   ├── Donate/
│   │   │   └── Donate.jsx
│   │   ├── Projects/
│   │   │   ├── Projects.jsx
│   │   │   └── ProjectDetails.jsx
│   │   ├── Events/
│   │   │   ├── Events.jsx
│   │   │   └── EventDetails.jsx
│   │   ├── Gallery/
│   │   │   └── Gallery.jsx
│   │   ├── Contact/
│   │   │   └── Contact.jsx
│   │   └── NotFound/
│   │       └── NotFound.jsx
│   │
│   ├── hooks/                  # Custom React Hooks
│   │   ├── usePaystack.js      # Paystack payment hook
│   │   ├── useDonation.js      # Donation logic hook
│   │   ├── useProjects.js      # Fetch projects hook
│   │   ├── useEvents.js        # Fetch events hook
│   │   ├── useReviews.js       # Fetch reviews hook
│   │   ├── useForm.js          # Form handling hook
│   │   └── useLocalStorage.js  # LocalStorage hook
│   │
│   ├── context/                # React Context (State Management)
│   │   ├── AuthContext.jsx     # User authentication context
│   │   ├── DonationContext.jsx # Donation state context
│   │   └── ThemeContext.jsx    # Theme/dark mode context
│   │
│   ├── utils/                  # Utility Functions
│   │   ├── formatters.js       # Currency, date formatters
│   │   ├── validators.js       # Form validation functions
│   │   ├── constants.js        # App constants
│   │   ├── helpers.js          # Helper functions
│   │   └── storage.js          # LocalStorage utilities
│   │
│   ├── config/                 # Configuration Files
│   │   ├── routes.js           # Route definitions
│   │   ├── api.config.js       # API configuration
│   │   └── paystack.config.js  # Paystack configuration
│   │
│   ├── styles/                 # Global Styles
│   │   ├── index.css           # Tailwind imports & global styles
│   │   └── animations.css      # Custom animations
│   │
│   ├── data/                   # Mock/Static Data (for development)
│   │   ├── mockProjects.js
│   │   ├── mockEvents.js
│   │   └── mockReviews.js
│   │
│   ├── router/                 # Routing Configuration
│   │   └── AppRouter.jsx       # Main router setup
│   │
│   ├── App.jsx                 # Root App Component
│   ├── main.jsx               # Application Entry Point
│   └── index.css              # Main CSS file (already exists)
│
├── .env.example               # Environment variables template
├── .env.local                 # Local environment variables (git ignored)
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## 🎓 Learning Path & Implementation Order

### **Phase 1: Foundation (Week 1-2)**
Learn: Components, Props, JSX, File Structure

#### Step 1: Setup & Basic Components
- [ ] Create folder structure
- [ ] Build `Button` component (learn props, children, className)
- [ ] Build `Input` component (learn controlled inputs)
- [ ] Build `Card` component (learn composition)

#### Step 2: Layout Components
- [ ] Create `Layout.jsx` (learn component composition)
- [ ] Create `Header.jsx` with navigation (learn conditional rendering)
- [ ] Create `Footer.jsx` (learn props and reusable components)

---

### **Phase 2: Routing & Pages (Week 2-3)**
Learn: React Router, Navigation, Multi-page Apps

#### Step 3: Setup Routing
- [ ] Install `react-router-dom`
- [ ] Create `AppRouter.jsx` (learn BrowserRouter, Routes, Route)
- [ ] Create basic pages: Home, About, Donate, Projects, Events, Contact
- [ ] Learn navigation with `Link` and `useNavigate`

#### Step 4: Build Home Page
- [ ] Create `HeroSection` component
- [ ] Create `StatsSection` component (learn arrays and .map())
- [ ] Create `AboutSection` component
- [ ] Assemble Home page

---

### **Phase 3: State Management (Week 3-4)**
Learn: useState, useEffect, Context API

#### Step 5: Projects Feature
- [ ] Create mock data in `data/mockProjects.js`
- [ ] Build `ProjectCard` component (learn props destructuring)
- [ ] Build `ProjectList` component (learn .map() and keys)
- [ ] Create `Projects` page with state (learn useState)
- [ ] Add filtering functionality (learn event handlers)
- [ ] Create `ProjectDetails` page (learn useParams from router)

#### Step 6: Events Feature
- [ ] Create mock data in `data/mockEvents.js`
- [ ] Build `EventCard` component
- [ ] Build `EventList` component
- [ ] Create `Events` page
- [ ] Learn date formatting (utils/formatters.js)

---

### **Phase 4: Forms & Validation (Week 4-5)**
Learn: Form Handling, Validation, Custom Hooks

#### Step 7: Custom Hooks
- [ ] Create `useForm.js` hook (learn custom hooks)
- [ ] Create form validation functions in `utils/validators.js`

#### Step 8: Donation Form
- [ ] Create `DonationForm` component
- [ ] Create `DonationAmountSelector` component
- [ ] Create `DonorInfoForm` component
- [ ] Implement form validation
- [ ] Learn controlled components

---

### **Phase 5: API Integration (Week 5-6)**
Learn: API Calls, Axios, useEffect, Async/Await

#### Step 9: Setup API Layer
- [ ] Install `axios`
- [ ] Create API instance in `api/index.js`
- [ ] Create service files (donationService, projectService, etc.)
- [ ] Learn environment variables (.env setup)

#### Step 10: Connect to Backend
- [ ] Fetch projects from API (learn useEffect)
- [ ] Fetch events from API
- [ ] Fetch reviews from API
- [ ] Handle loading states (learn conditional rendering)
- [ ] Handle error states (learn error boundaries)

---

### **Phase 6: Payment Integration (Week 6-7)**
Learn: Third-party Integration, Security

#### Step 11: Paystack Integration
- [ ] Install `react-paystack`
- [ ] Create `usePaystack` custom hook
- [ ] Create `PaymentModal` component
- [ ] Implement payment flow
- [ ] Handle payment callbacks
- [ ] Learn security best practices (never expose secret keys)

#### Step 12: Complete Donation Flow
- [ ] Connect form → validation → payment → API
- [ ] Save donation data to backend
- [ ] Show success/error messages
- [ ] Create `Alert` component for notifications

---

### **Phase 7: Reviews & Comments (Week 7-8)**
Learn: CRUD Operations, Optimistic Updates

#### Step 13: Reviews System
- [ ] Create `ReviewCard` component
- [ ] Create `ReviewList` component
- [ ] Create `ReviewForm` component
- [ ] Implement POST request for new reviews
- [ ] Learn optimistic UI updates

---

### **Phase 8: Advanced Features (Week 8-9)**
Learn: Context API, Performance, UX

#### Step 14: Context & Global State
- [ ] Create `AuthContext` (if user login needed)
- [ ] Create `DonationContext` for cart-like functionality
- [ ] Create `ThemeContext` for dark/light mode
- [ ] Learn useContext hook

#### Step 15: UI/UX Enhancements
- [ ] Add loading spinners (`Loader` component)
- [ ] Add animations (Tailwind transitions)
- [ ] Make responsive (mobile-first design)
- [ ] Add accessibility (ARIA labels, keyboard navigation)

---

### **Phase 9: Testing & Security (Week 9-10)**
Learn: Component Testing, Security Best Practices

#### Step 16: Security Hardening
- [ ] Implement input sanitization
- [ ] Add CSRF protection considerations
- [ ] Validate all user inputs
- [ ] Learn XSS prevention
- [ ] Implement rate limiting on frontend

#### Step 17: Testing (Optional but Recommended)
- [ ] Install `vitest` and `@testing-library/react`
- [ ] Write tests for Button component
- [ ] Write tests for form validation
- [ ] Learn component testing basics

---

### **Phase 10: Optimization & Deployment (Week 10-11)**
Learn: Performance, Build Process

#### Step 18: Performance Optimization
- [ ] Learn React.memo for component optimization
- [ ] Implement lazy loading with React.lazy
- [ ] Optimize images
- [ ] Code splitting

#### Step 19: Deployment
- [ ] Build for production (`npm run build`)
- [ ] Deploy to Vercel/Netlify
- [ ] Setup environment variables in hosting
- [ ] Test production build

---

## 🔧 Technical Stack Details

### **Core Dependencies**
```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-router-dom": "^6.x.x",
  "axios": "^1.x.x",
  "react-paystack": "^5.x.x"
}
```

### **Utility Libraries (Optional)**
```json
{
  "date-fns": "^3.x.x",           // Date formatting
  "react-icons": "^5.x.x",        // Icon library
  "react-hook-form": "^7.x.x",    // Advanced form handling
  "zod": "^3.x.x",                // Schema validation
  "clsx": "^2.x.x"                // Conditional classNames
}
```

---

## 🎨 Design & Styling Guidelines

### **Tailwind CSS Organization**
```javascript
// tailwind.config.js
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#22c55e',  // Main brand color
          600: '#16a34a',
          700: '#15803d',
        },
        secondary: {
          500: '#3b82f6',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    }
  }
}
```

### **Component Naming Convention**
- PascalCase for components: `DonationForm.jsx`
- Folder per component for complex components
- Co-locate tests with components

---

## 🔒 Security Best Practices

### **Environment Variables**
```env
# .env.local
VITE_API_BASE_URL=http://localhost:5000/api
VITE_PAYSTACK_PUBLIC_KEY=pk_test_xxxxxxxxxxxxx

# Never commit .env.local to git!
# Never use secret keys in frontend!
```

### **Input Validation**
```javascript
// Always validate on both frontend and backend
// Frontend validation is for UX only
// Backend validation is for security
```

### **API Security**
- Use HTTPS only in production
- Implement CORS properly on backend
- Sanitize all user inputs
- Rate limit API requests

---

## 📚 Key React Concepts You'll Learn

1. **Components & Props** - Building blocks of React
2. **State Management** - useState, useReducer, Context
3. **Side Effects** - useEffect, data fetching
4. **Routing** - react-router-dom navigation
5. **Custom Hooks** - Reusable logic
6. **Form Handling** - Controlled components, validation
7. **API Integration** - Axios, async/await
8. **Performance** - React.memo, useMemo, useCallback
9. **Testing** - Component testing, integration tests
10. **Security** - XSS prevention, input validation

---

## 💡 Development Tips

### **Code Style**
- Use functional components (not class components)
- Use hooks for state and effects
- Keep components small and focused
- One component per file
- Extract reusable logic into custom hooks

### **File Naming**
- Components: `ComponentName.jsx`
- Hooks: `useHookName.js`
- Utils: `utilName.js`
- Services: `serviceName.js`

### **Git Workflow**
```bash
# Create feature branches
git checkout -b feature/donation-form
git checkout -b feature/project-listing

# Commit often with clear messages
git commit -m "Add: Donation form component"
git commit -m "Fix: Payment validation bug"
```

---

## 🚀 Getting Started Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

---

## 📖 Recommended Learning Resources

1. **Official React Docs** - https://react.dev
2. **React Router Docs** - https://reactrouter.com
3. **Tailwind CSS Docs** - https://tailwindcss.com
4. **Paystack Docs** - https://paystack.com/docs
5. **JavaScript.info** - Modern JavaScript tutorial

---

## 🎯 Success Metrics

By the end of this project, you will have:
- Built a production-ready React application
- Mastered React fundamentals and advanced concepts
- Integrated payment gateway
- Implemented secure API communication
- Created responsive, accessible UI
- Learned modern web development best practices

---

## 📝 Notes

- Take your time with each phase
- Don't skip the basics
- Build incrementally
- Test as you go
- Ask questions when stuck
- Read documentation
- Use console.log() for debugging
- Use React DevTools browser extension

**Remember:** The goal is LEARNING, not just finishing. Understand each concept before moving to the next.

Good luck on your React journey! 🚀
