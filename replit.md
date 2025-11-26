# Sunnyside Nature Tour

## Overview

This is a mobile-first web application for exploring plants and trees on Sunnyside's campus. The application provides an educational nature tour experience, allowing users to browse plant information, view detailed descriptions with images, listen to text-to-speech narration, scan QR codes to identify plants, and maintain a personal log of plant observations with photos and notes.

The project is built as a single-page application (SPA) with a React frontend and Express backend, designed to run on Replit with support for future database integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework and Build System**
- React 18 with TypeScript for type safety and modern component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for client-side routing (lightweight alternative to React Router)
- TanStack Query (React Query) for server state management and API data fetching

**UI Component System**
- Shadcn/ui component library built on Radix UI primitives for accessible, unstyled components
- Tailwind CSS for utility-first styling with custom design tokens
- CSS variables for theming (defined in index.css with support for light/dark modes)
- Custom fonts: Afacad, Hanken Grotesk, Fira Code, and Geist Mono

**State Management Strategy**
- Local browser storage (localStorage) for plant observation logs
- React Query for server state caching and synchronization
- React hooks (useState, useEffect) for component-level state
- Browser's SpeechSynthesis API for text-to-speech functionality

**Key Features**
- Mobile-optimized responsive design (393px base width)
- Image carousel and detail views for plant exploration
- Camera integration for capturing plant photos
- QR code scanning placeholder for plant identification
- Audio narration with volume control using Web Speech API

### Backend Architecture

**Server Framework**
- Express.js as the HTTP server with TypeScript
- Custom middleware for request logging and JSON response capture
- Vite middleware integration for development hot reloading
- Error handling middleware for consistent error responses

**Development vs Production**
- Development: Vite dev server with HMR, runtime error overlays, and Replit-specific plugins
- Production: Static file serving from dist/public with pre-built client assets
- ESBuild for server-side bundling in production builds

**API Design Pattern**
- RESTful API convention with `/api` prefix for all backend routes
- Storage abstraction layer (IStorage interface) for future database integration
- In-memory storage implementation (MemStorage) as current data layer

### Data Storage Solutions

**Current Implementation**
- In-memory storage using JavaScript Map for user data
- Browser localStorage for client-side plant observation logs
- Static plant data exported from shared/plantData.ts module

**Database Preparation**
- Drizzle ORM configured for PostgreSQL (using @neondatabase/serverless)
- Schema defined in shared/schema.ts with users table and Zod validation
- Migration infrastructure ready (drizzle-kit configured, migrations directory)
- Environment variable requirement for DATABASE_URL

**Data Models**
- User schema: id (UUID), username (unique), password
- Plant interface: id, slug, image, commonName, scientificName, badge, description
- PlantLog interface: id, image, description, dateTime (stored in localStorage)

**Design Rationale**
The storage abstraction (IStorage interface) allows seamless transition from in-memory storage to database-backed storage without changing route handlers. This supports rapid prototyping while maintaining a clear migration path.

### External Dependencies

**Database and ORM**
- Neon Serverless PostgreSQL (@neondatabase/serverless) - serverless Postgres provider
- Drizzle ORM for type-safe database queries with PostgreSQL dialect
- connect-pg-simple for potential session storage integration

**UI and Component Libraries**
- Radix UI primitives (20+ component packages) for accessible, unstyled UI components
- Tailwind CSS with PostCSS and Autoprefixer for styling
- Embla Carousel for touch-friendly image carousels
- Lucide React for consistent iconography

**Form and Validation**
- React Hook Form with Hookform Resolvers for form state management
- Zod for runtime type validation and schema definition
- drizzle-zod for automatic Zod schema generation from database schemas

**Development Tools**
- Replit-specific Vite plugins for error overlays, cartography, and dev banners
- tsx for TypeScript execution in development
- esbuild for production bundling

**Utilities**
- date-fns for date formatting and manipulation
- nanoid for generating unique identifiers
- clsx and tailwind-merge (via cn utility) for conditional class composition
- class-variance-authority for variant-based component styling

**Rationale for Key Choices**
- Wouter over React Router: Smaller bundle size for mobile-first application
- Drizzle over Prisma: Better TypeScript inference and lighter weight
- Radix UI over Material-UI: Unstyled primitives allow custom design while maintaining accessibility
- TanStack Query: Industry-standard solution for server state management with excellent caching
- Neon Serverless: Optimized for serverless deployments with edge compatibility