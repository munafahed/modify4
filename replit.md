# Overview

This is a Next.js-based AI-powered Flutter app generation platform called "Genius APPio" (branded as "AppForge AI"). The platform allows users to generate complete Flutter applications by providing natural language descriptions of their desired app features, design, and functionality. The system uses Google's Gemini AI to interpret user prompts and generate comprehensive Flutter projects with proper file structure, modern architecture patterns, and production-ready code.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: Next.js 15.3.3 with TypeScript and React Server Components for modern web development
- **Styling**: Tailwind CSS with shadcn/ui component library providing consistent, accessible design patterns
- **UI Components**: Radix UI primitives for robust accessibility and customization capabilities
- **Animations**: Framer Motion for smooth transitions and interactive user experiences
- **Theme Support**: Dark/light mode toggle with next-themes for user preference management
- **State Management**: React hooks and context for local state, with custom hooks for authentication

## Backend Architecture
- **AI Integration**: Google Genkit framework with Gemini 2.5 Flash model for intelligent Flutter code generation
- **Authentication**: Firebase Authentication for secure user management and session handling
- **Routing**: Next.js App Router with file-based routing and API routes for server-side functionality
- **Code Generation**: Custom Flutter template generator that creates complete project structures with modern patterns

## AI-Powered Code Generation
- **Prompt Processing**: Advanced prompt engineering to extract app specifications (name, features, pages, colors, backend preferences)
- **Template System**: Complete Flutter project skeleton generator including Android/iOS platform files, proper folder structure, and modern Dart patterns
- **Architecture Patterns**: Generated projects follow Flutter best practices with Riverpod state management, proper separation of concerns, and scalable file organization

## Flutter Project Structure
The platform generates complete Flutter projects with:
- **Core Architecture**: Clean separation between models, services, providers, screens, and widgets
- **Modern Patterns**: Material 3 design system, responsive layouts, and proper state management
- **Platform Support**: Full Android and iOS support with proper native platform files
- **Development Tools**: Proper pubspec.yaml configuration, analysis options, and build configurations

## External Dependencies

### AI Services
- **Google Gemini AI**: Primary language model for Flutter code generation via Google Genkit
- **Google GenAI**: Direct API integration for advanced AI capabilities

### Authentication & Backend
- **Firebase**: Complete authentication system with email/password and potential OAuth providers
- **Firebase Config**: Production-ready configuration with proper project setup

### UI & Design
- **Radix UI**: Comprehensive accessible component library (20+ components including dialogs, dropdowns, forms)
- **Lucide React**: Modern icon library for consistent visual design
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens

### Development & Build Tools
- **TypeScript**: Full type safety with strict configuration
- **ESLint**: Code quality enforcement with Next.js recommended rules
- **React Hook Form**: Form handling with Zod validation for type-safe data validation
- **Framer Motion**: Animation library for enhanced user interactions

### Utilities & Libraries
- **JSZip**: Client-side ZIP file generation for downloading complete Flutter projects
- **date-fns**: Date manipulation utilities
- **clsx/CVA**: Dynamic className generation and component variants
- **next-themes**: Theme management system