# Phronesis AI Creator

## Overview

Phronesis is a full-stack web application that allows users to create, train, and manage AI chatbots. The platform provides a user-friendly interface for building custom AI personalities with training data, testing conversational capabilities, and monitoring performance analytics. Users can create multiple AI chatbots with different personalities and training datasets, with plan-based limitations (free vs premium accounts).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript for type safety and component-based development
- **UI Library**: shadcn/ui components built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with CSS custom properties for theming and responsive design
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React hooks with local state and TanStack React Query for server state management
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Server**: Express.js with TypeScript for RESTful API endpoints
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations and migrations
- **Database Provider**: Neon Database (@neondatabase/serverless) for serverless PostgreSQL
- **Storage Layer**: Abstract storage interface with both in-memory implementation for development and database implementation for production
- **Session Management**: Express sessions with PostgreSQL session store

### Data Storage Solutions
- **Primary Database**: PostgreSQL with the following schema:
  - Users table for account management and plan tracking
  - AI Chatbots table for storing chatbot configurations, training data, and status
  - Training History table for tracking training progress and metrics
  - Chat Sessions table for storing conversation history
- **Local Storage**: Browser localStorage for client-side caching and offline functionality
- **File Storage**: Local file system for AI model exports/imports

### Authentication and Authorization
- **User Management**: Simple user creation and retrieval system
- **Plan-based Access Control**: Free users limited to 3 AI chatbots, Premium users can create up to 25
- **Session Management**: Server-side session storage using connect-pg-simple with PostgreSQL

### AI Engine Design
- **Training Algorithm**: Simple pattern matching and keyword-based response generation
- **Response Generation**: Multi-tier matching system (exact match → keyword match → personality-based fallbacks)
- **Training Data Structure**: JSON-based storage with input/output pairs and optional keywords
- **Personality System**: Configurable personality traits that influence fallback responses

### External Dependencies
- **Database**: Neon Database for managed PostgreSQL hosting
- **UI Components**: Radix UI ecosystem for accessible component primitives
- **Development Tools**: Vite development server with HMR and error overlay
- **Deployment**: Replit platform integration with custom development banner and cartographer

The architecture follows a clear separation between client and server with shared TypeScript schemas, enabling type safety across the full stack. The system is designed for scalability with abstract storage interfaces and modular component design.