# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**AppSuite** is a personal ecosystem monorepo built with Next.js 15 (App Router), React 19, and TypeScript. It's a unified platform containing multiple "mini-apps" (Booker, Watcher, Tracker, Notes, Spender, Cooker, Browser, Forge, Split) with shared authentication, navigation, and theming.

## Common Development Commands

```bash
# Development
npm run dev          # Start development server (Next.js)
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run format       # Format code with Prettier

# Database
npm run update-types # Regenerate TypeScript types from Supabase schema
```

## Architecture & Structure

### High-Level Architecture

```
src/
├── app/                    # Next.js App Router (each folder = module route)
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── booker/            # Book library management
│   ├── cooker/            # Recipe management
│   ├── dashboard/         # Main landing page
│   ├── notes/             # Structured notes with folders
│   ├── spender/           # Expense & subscription tracking
│   ├── tracker/           # Workout/fitness tracking
│   ├── watcher/           # Movie/TV tracking
│   ├── browser/           # Web bookmarks
│   ├── forge/             # AI UI builder
│   └── split/             # Split-screen dual app view
├── components/            # React components
│   ├── booker/            # Booker-specific components
│   ├── chat/              # AI Agent components
│   ├── cooker/            # Cooker-specific components
│   ├── forge/             # Forge-specific components
│   ├── notes/             # Notes-specific components
│   ├── spender/           # Spender-specific components
│   ├── tracker/           # Tracker-specific components
│   ├── ui/                # Shared UI primitives
│   ├── watcher/           # Watcher-specific components
│   └── (shared: AppHeader, AppLayout, NavigationMenu, AuthForm, etc.)
├── hooks/                 # Custom React hooks (module-specific + shared)
├── lib/                   # Utilities & configurations
│   ├── ai/                # AI Agent tools
│   ├── server/            # Server-side only (Kafka, Redis, auth helpers)
│   └── (utils: format, folder, workout)
├── types/                 # TypeScript definitions
│   └── supabase.ts        # Generated DB types (run update-types to refresh)
└── config/                # App configuration
    └── modules.ts         # Module definitions, themes, navigation
```

### Key Technical Patterns

**Authentication Flow** (`src/hooks/useAuth.ts`, `src/components/AuthProvider.tsx`):
- Supabase Auth with email/password
- Client-side session management via `onAuthStateChange`
- Protected routes redirect to `/auth` if unauthenticated
- Kafka events sent on login/logout for audit trail

**Module System** (`src/config/modules.ts`):
- 9 modules defined with unique IDs, themes, icons, paths
- Each module has a color theme (AppTheme interface)
- `getModuleByPath()` resolves current module from pathname
- NavigationMenu filters out current module

**Layout Pattern** (`src/components/AppLayout.tsx` + `AppHeader.tsx`):
- `AppLayout`: Fixed header + scrollable main, supports custom padding/maxWidth
- `AppHeader`: Sticky header with navigation button, user menu, back button
- Split mode (`?mode=split`) hides navigation chrome

**Database**:
- Supabase (PostgreSQL) with Row Level Security
- Types auto-generated via `npm run update-types` → `src/types/supabase.ts`
- Key tables: books, medias, notes/note_folders, workout_sessions/exercises, subscriptions, browser_apps, reading_sessions, watching_sessions, user_roles

**AI Agent** (`src/lib/ai/tools.ts`, `src/components/chat/`):
- Tool-based agent with Supabase-backed tools (notes, tracker)
- `getAgentTools(supabase, userId)` returns typed tool registry
- Available to admins via NavigationMenu

**Kafka Integration** (`src/lib/server/kafka.ts`):
- RedPanda-compatible Kafka client (kafkajs)
- Sends user connection/disconnection events
- Graceful degradation (won't block auth if Kafka unavailable)

### Important Files to Know

| File | Purpose |
|------|---------|
| `src/config/modules.ts` | Module registry, themes, navigation config |
| `src/components/AppLayout.tsx` | Shared layout wrapper used by all modules |
| `src/components/AppHeader.tsx` | Sticky header with nav + user menu |
| `src/components/NavigationMenu.tsx` | Global slide-out navigation drawer |
| `src/hooks/useAuth.ts` | Auth state + actions (signIn, signUp, signOut) |
| `src/components/AuthProvider.tsx` | Auth context + route protection |
| `src/lib/supabase.ts` | Supabase client (typed with generated types) |
| `src/types/supabase.ts` | **Generated** - do not edit manually |

### Adding a New Module

1. Add module to `src/config/modules.ts` (id, name, path, icon, theme)
2. Create route folder under `src/app/<module>/`
3. Add module-specific components under `src/components/<module>/`
4. Add module-specific hooks under `src/hooks/<module>/`
5. Define DB tables in Supabase, run `npm run update-types`

### Environment Variables

Required in `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
# Optional for Kafka
KAFKA_BROKER=
KAFKA_USERNAME=
KAFKA_PASSWORD=
KAFKA_CLIENT_ID=
KAFKA_USER_EVENTS_TOPIC=
```

### TypeScript Notes

- Path alias `@/*` maps to `src/*`
- Strict mode enabled
- Database types are generated - use `Tables<'table_name'>` from `@/types/supabase`

### Styling

- Tailwind CSS v4 (via `@tailwindcss/postcss`)
- Module-specific themes via `AppTheme` in `modules.ts`
- Framer Motion for animations
- Headless UI for accessible components