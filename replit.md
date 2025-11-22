# NOVE - College Student Platform

## Overview

NOVE is a web-based platform designed to help college students manage their classes, deadlines, and study materials in one centralized location. The platform enables students to create or join groups for classes or projects, add subjects and syllabi, track deadlines, share resources, and interact with an AI assistant called NOVERS for academic support.

The application follows an iOS-inspired design language (Apple Human Interface Guidelines) to provide a familiar and intuitive experience for college students, with emphasis on clarity, deference, and depth through subtle layering and motion.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18+ with TypeScript for type safety
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- React Query (TanStack Query) for server state management

**UI Component System:**
- shadcn/ui component library with Radix UI primitives
- Tailwind CSS for utility-first styling
- Custom design system following iOS/Apple HIG principles
- SF Pro Display font family with system font fallbacks
- Theme system supporting light/dark modes via ThemeProvider

**State Management:**
- React Query for all server-side data fetching and caching
- Local React state (useState, useContext) for UI-specific state
- Form state managed by react-hook-form with Zod validation

**Key Pages:**
- Landing page for unauthenticated users
- Home dashboard showing user's groups and upcoming deadlines
- Group management (create, join, detail views)
- AI chat interface with NOVERS assistant
- Profile management with notification preferences
- Notifications center

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript
- Separate development and production server configurations
- Session-based authentication with secure cookie management

**API Design:**
- RESTful API endpoints under `/api` prefix
- Middleware for authentication checks on protected routes
- Request/response logging for monitoring
- JSON request body parsing with raw body preservation for webhooks

**Authentication & Authorization:**
- Replit Auth integration using OpenID Connect (OIDC)
- Passport.js strategy for authentication flow
- Session management using connect-pg-simple with PostgreSQL storage
- User claims stored in session with token refresh capabilities
- Protected routes require `isAuthenticated` middleware

**Database Layer:**
- Drizzle ORM for type-safe database operations
- PostgreSQL via Neon serverless driver with WebSocket support
- Schema-first approach with Drizzle migrations
- Zod schemas derived from Drizzle tables for validation

**Database Schema:**
- `users`: User profiles with opt-in preferences for notifications
- `groups`: Class/project groups with unique codes for joining
- `groupMembers`: Many-to-many relationship with role-based access
- `subjects`: Academic subjects within groups
- `syllabi`: Course syllabi with AI-generated summaries
- `deadlines`: Assignment/exam deadlines with notifications
- `resources`: Shared study materials and documents
- `aiConversations`: Chat history with NOVERS AI assistant
- `notifications`: User notification queue
- `sessions`: Server-side session storage

**Storage Pattern:**
- Abstract storage interface (`IStorage`) for database operations
- Centralized storage module implementing all CRUD operations
- Transaction support for complex operations
- Soft deletes using `isActive` flags where applicable

### External Dependencies

**AI Integration:**
- OpenAI GPT-5 API for NOVERS AI assistant
- Context-aware chat with group information and syllabus summaries
- Automatic syllabus summarization for uploaded course materials
- Conversation history persistence

**Database:**
- Neon PostgreSQL serverless database
- Connection pooling for efficient resource usage
- WebSocket support for real-time capabilities
- Environment-based configuration via `DATABASE_URL`

**Authentication:**
- Replit Identity Service (OIDC provider)
- OAuth 2.0 token management
- Configurable issuer URL via environment variables

**Development Tools:**
- Replit-specific Vite plugins for development experience
- Runtime error overlay for debugging
- Cartographer for code navigation
- Development banner for environment awareness

**Validation & Type Safety:**
- Zod for runtime validation schemas
- TypeScript for compile-time type checking
- Drizzle-Zod integration for schema-to-validator conversion

**UI Component Libraries:**
- Radix UI primitives for accessible components
- Lucide React for icons
- date-fns for date manipulation
- class-variance-authority for component variants
- cmdk for command palette functionality

**Environment Configuration:**
- `DATABASE_URL`: PostgreSQL connection string
- `SESSION_SECRET`: Session encryption key
- `OPENAI_API_KEY`: OpenAI API authentication
- `REPL_ID`: Replit environment identifier
- `ISSUER_URL`: OIDC provider URL (defaults to Replit)
- `NODE_ENV`: Environment mode (development/production)