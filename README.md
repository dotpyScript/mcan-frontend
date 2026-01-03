# MCAN Donation Platform - Frontend

A modern, secure donation platform for the Muslim Corpers Association of Nigeria (MCAN) built with React, Vite, and Tailwind CSS.

## 🎯 Project Overview

This is a comprehensive learning project designed to teach React from fundamentals to advanced concepts while building a real-world donation website with:

- 💰 Payment integration via Paystack
- 📊 Project showcase and tracking
- 📅 Event management
- 💬 Reviews and testimonials
- 🔒 Secure user data handling
- 📱 Fully responsive design

## 🚀 Tech Stack

- **React 19.2.0** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **React Paystack** - Payment integration
- **ESLint** - Code linting

## 📚 Learning Resources

This project includes comprehensive documentation to guide your React learning journey:

1. **[GETTING_STARTED.md](GETTING_STARTED.md)** - Start here! Step-by-step guide to build your first components
2. **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - Complete file structure and 10-week learning roadmap
3. **[ARCHITECTURE.md](ARCHITECTURE.md)** - Architectural patterns and best practices
4. **[REACT_CHEATSHEET.md](REACT_CHEATSHEET.md)** - Quick reference for React concepts

## 🏗️ Project Structure

```
mcan-frontend/
├── src/
│   ├── api/              # API services and configuration
│   ├── components/       # Reusable UI components
│   │   ├── common/      # Shared components (Button, Input, Card)
│   │   ├── layout/      # Layout components (Header, Footer)
│   │   ├── donation/    # Donation-specific components
│   │   ├── projects/    # Project components
│   │   └── events/      # Event components
│   ├── pages/           # Route pages
│   ├── hooks/           # Custom React hooks
│   ├── context/         # React Context for state management
│   ├── utils/           # Utility functions
│   ├── config/          # Configuration files
│   └── router/          # Routing configuration
├── public/              # Static assets
└── docs/                # Documentation
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Code editor (VS Code recommended)

### Installation

1. **Clone the repository** (or you're already here!)

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   # Copy the example file
   cp .env.example .env.local

   # Edit .env.local and add your configuration
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 📝 Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run ESLint
npm run lint
```

## 🎓 Learning Path

This project follows a structured 10-week learning path:

### **Week 1-2: Foundation**
- ✅ Components, Props, JSX
- ✅ Building reusable UI components
- ✅ Tailwind CSS styling

### **Week 3-4: Routing & State**
- 🔄 React Router setup
- 🔄 useState and useEffect
- 🔄 Form handling

### **Week 5-6: API Integration**
- 📡 Axios setup
- 📡 Data fetching
- 📡 Error handling

### **Week 7-8: Payment Integration**
- 💳 Paystack setup
- 💳 Payment flow
- 💳 Transaction verification

### **Week 9-10: Advanced Features**
- 🎨 Context API
- 🎨 Custom hooks
- 🎨 Performance optimization

See [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for the complete roadmap.

## 🔒 Security Best Practices

This project emphasizes security:

- ✅ Input validation on frontend and backend
- ✅ XSS prevention
- ✅ Secure API communication
- ✅ Environment variables for sensitive data
- ✅ No secret keys in frontend code
- ✅ HTTPS in production

## 🎨 Code Style

- Functional components only (no class components)
- Hooks for state and side effects
- Tailwind CSS for styling
- ESLint for code quality
- One component per file
- Clear, descriptive naming

## 📦 Key Dependencies

```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-router-dom": "^6.x.x",
  "axios": "^1.x.x",
  "react-paystack": "^5.x.x",
  "tailwindcss": "^3.4.19"
}
```

## 🤝 Contributing

As this is a learning project, feel free to:

1. Experiment with the code
2. Try different approaches
3. Break things and fix them
4. Add your own features
5. Refactor and improve

## 🆘 Getting Help

As you work through this project:

1. Check the documentation files
2. Read error messages carefully
3. Use console.log for debugging
4. Install React DevTools browser extension
5. Ask your tutor (me!) questions

## 🎯 Project Goals

By completing this project, you will:

- ✅ Master React fundamentals
- ✅ Understand modern React patterns
- ✅ Build production-ready applications
- ✅ Integrate third-party APIs
- ✅ Implement secure payment processing
- ✅ Write clean, maintainable code
- ✅ Follow industry best practices

## 📖 Resources

- [React Official Docs](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [React Router Docs](https://reactrouter.com)
- [Paystack Documentation](https://paystack.com/docs)

## 🚀 Deployment

When ready to deploy:

```bash
# Build the project
npm run build

# The dist/ folder contains production-ready files
# Deploy to Vercel, Netlify, or any static hosting
```

## 📄 License

This is a learning project for educational purposes.

---

**Ready to start learning? Open [GETTING_STARTED.md](GETTING_STARTED.md) and begin your React journey! 🚀**

---

## 💡 Quick Start

New to React? Follow this path:

1. Read [GETTING_STARTED.md](GETTING_STARTED.md) - Build your first component
2. Review [REACT_CHEATSHEET.md](REACT_CHEATSHEET.md) - Learn syntax and patterns
3. Study [ARCHITECTURE.md](ARCHITECTURE.md) - Understand project structure
4. Follow [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - Complete the roadmap

Happy coding! 🎉
