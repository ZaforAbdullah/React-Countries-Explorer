# 🌍 REST Countries Explorer

A modern, responsive React TypeScript application for exploring countries around the world using the [REST Countries API](https://restcountries.com/). Built with cutting-edge technologies and best practices.

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Cypress](https://img.shields.io/badge/Cypress-17202C?style=flat-square&logo=cypress&logoColor=white)](https://www.cypress.io/)

## ✨ Features

- 🔍 **Search Countries**: Find countries by name with real-time search
- 🌏 **Filter by Region**: Browse countries by continent/region
- 📱 **Responsive Design**: Seamless experience across all devices
- 🌙 **Dark Mode**: Toggle between light and dark themes
- 🎯 **Country Details**: Detailed information including borders, languages, currencies
- 🔗 **Border Navigation**: Click on border countries to explore neighbors
- ⚡ **Fast Loading**: Optimized with React Query caching and skeleton loading
- 🧪 **Fully Tested**: Comprehensive unit and E2E testing coverage

## 🖼️ Screenshots

### 🏠 Countries List Page

![Countries List Page](assets/images/Countries%20List%20Page.png)

### 📋 Country Details Page

![Country Details Page](assets/images/Country%20Details%20Page.png)

### 🌙 Dark Mode

![Dark Mode](assets/images/Dark%20Mode.png)

## 🚀 Live Demo

> 🔗 [https://zaforabdullah.github.io/React-Countries-Explorer](https://zaforabdullah.github.io/React-Countries-Explorer)

## 🛠️ Tech Stack

### Frontend

- **React 19** - Modern React with latest features
- **TypeScript 5.8** - Type safety and better developer experience
- **Vite 6** - Lightning-fast build tool
- **TailwindCSS 4** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions

### State Management & Data Fetching

- **React Router 7** - Client-side routing
- **TanStack Query (React Query)** - Server state management and caching
- **Axios** - HTTP client for API requests

### UI Components

- **Radix UI** - Accessible, unstyled UI components
- **Lucide React** - Beautiful icon library
- **React Icons** - Icon components

### Testing & Quality

- **Vitest** - Fast unit testing framework
- **Cypress 15** - End-to-end testing
- **Testing Library** - Simple and complete testing utilities
- **ESLint 8** - Code linting with TypeScript support
- **Prettier** - Code formatting
- **Husky** - Git hooks for quality checks

### Development Tools

- **TypeScript** - Full TypeScript configuration
- **Vite Dev Server** - Hot reload development
- **Docker** - Containerized development environment

## 📦 Installation

### Prerequisites

- Node.js 18+
- npm or yarn

### Quick Start

```bash
# Clone the repository
git clone https://github.com/zaforabdullah/rest-countries-explorer.git
cd rest-countries-explorer

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Docker Setup

```bash
# Build and run with Docker
docker-compose up --build
```

## 🎯 Usage

### Available Scripts

```bash
# Development
npm run dev              # Start development server
npm run build           # Build for production
npm run preview         # Preview production build

# Testing
npm test                # Run unit tests
npm run test:coverage   # Run tests with coverage
npm run cypress:open    # Open Cypress test runner
npm run cypress         # Run E2E tests headlessly

# Code Quality
npm run lint            # Run ESLint
npm run lint-fix        # Fix ESLint issues
npm run format          # Format code with Prettier
npm run format:check    # Check code formatting
```

## 📁 Project Structure

```
src/
├── __tests__/              # Global tests
├── components/             # Reusable UI components
│   └── ui/                # Base UI components (Button, Card, etc.)
├── features/              # Feature-based modules
│   └── countries/         # Countries feature
│       ├── api.ts         # API functions
│       ├── components/    # Feature components
│       ├── hooks/         # Custom hooks
│       ├── pages/         # Page components
│       └── types.ts       # Type definitions
├── hooks/                 # Global custom hooks
├── lib/                   # Utility libraries
├── routes/                # Routing configuration
└── main.tsx              # Application entry point
```

## 🧪 Testing

This project maintains high test coverage with both unit and E2E tests:

- **Unit Tests**: Component and utility testing with Vitest and Testing Library
- **E2E Tests**: Full application flow testing with Cypress
- **Test Coverage**: Configured with coverage reports and thresholds

```bash
# Run all tests
npm test

# E2E testing
npm run cypress:open  # Interactive mode
npm run cypress       # Headless mode

# Coverage report
npm run test:coverage
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

### Deployment Options

- **Netlify**: Connect your GitHub repo for automatic deployments
- **Vercel**: Zero-configuration deployment for React apps
- **GitHub Pages**: Static hosting directly from your repository

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Quality Standards

- TypeScript strict mode enabled
- ESLint with Airbnb configuration
- Prettier for consistent formatting
- Comprehensive test coverage
- Accessible component design

## 📝 API Reference

This project uses the [REST Countries API v3.1](https://restcountries.com/):

- **Base URL**: `https://restcountries.com/v3.1`
- **Endpoints Used**:
  - `GET /independent?status=true` - Fetch all independent countries
  - `GET /alpha/{code}` - Fetch country by 3-letter code
  - `GET /alpha?codes={code1,code2}` - Fetch multiple countries by codes

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_BASE_PATH=/  # Base path for deployment (optional)
```

## 🐛 Known Issues

> No known issues at this time. Please report any bugs via GitHub Issues.

## 📈 Performance

- 💾 **Caching**: Smart caching with React Query for reduced API calls
- 📦 **Bundle Size**: Optimized with Vite's code splitting and tree shaking
- ⚡ **Fast Development**: Lightning-fast HMR with Vite
- 🎯 **Modern Architecture**: Built with performance-first principles

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Zafor Abdullah**

- GitHub: [@ZaforAbdullah](https://github.com/ZaforAbdullah)

## 🙏 Acknowledgments

- [REST Countries API](https://restcountries.com/) for providing the data
- [Radix UI](https://www.radix-ui.com/) for accessible components
- [TailwindCSS](https://tailwindcss.com/) for the styling system
- [React Community](https://reactjs.org/community/support.html) for inspiration and support

---

<div align="center">
  
**⭐ Star this repository if you found it helpful! ⭐**

</div>
