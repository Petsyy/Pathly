# Pathly — Project Context and AI Development Instructions

## 1. Project Overview

**Project Name:** Pathly

**Purpose:** Pathly is a web-based IT career exploration platform that helps students discover which IT specialization best matches their interests, preferred working styles, and career goals.

The platform is intended for students who are interested in technology but are unsure which IT career path to pursue. It should make career exploration approachable, understandable, interactive, and motivating, especially for beginners.

Pathly should feel like a guided career discovery experience rather than a generic job board, online course marketplace, or AI chatbot.

### Core Goals
- Help users discover suitable IT career paths through an interest-based quiz.
- Recommend the user's top three matching career paths.
- Explain each career in beginner-friendly language.
- Provide practical beginner learning roadmaps.
- Encourage users to explore careers and track their learning progress.
- Make the experience engaging through lightweight gamification.

## 2. Target Users

Primary users are students, especially beginners exploring the IT field.

Assume users may:
- Have little or no programming experience.
- Not understand the differences between IT specializations.
- Need help identifying their interests and strengths.
- Prefer clear explanations, visual guidance, and actionable learning steps.
- Use the platform on mobile phones, laptops, and desktop computers.

Avoid unnecessary technical jargon in user-facing content.

## 3. IT Career Paths

The initial version supports eight career paths:

1. **Software Development** — building websites, applications, and software systems.
2. **Mobile Development** — developing applications for mobile devices.
3. **Cybersecurity** — protecting systems, networks, applications, and data.
4. **Data and AI** — analyzing data and developing intelligent software solutions.
5. **Cloud and Networking** — managing networks, cloud infrastructure, and deployment environments.
6. **UI/UX Design** — designing usable, accessible, and visually effective digital experiences.
7. **Quality Assurance (QA)** — testing software and identifying defects.
8. **IT Support** — troubleshooting hardware, software, devices, and technical problems.

Use consistent career names, descriptions, skills, learning roadmaps, and identifiers throughout the application.

## 4. Core Features and MVP Scope

### A. Landing Page
- Explain Pathly's purpose immediately.
- Include a clear primary call-to-action: "Discover Your IT Path."
- Introduce the career discovery quiz.
- Preview the available IT career paths.
- Explain how the platform works.
- Include a concise explanation of the benefits of exploring careers early.
- Use responsive navigation and a clear footer.

Avoid fabricated user statistics, fake reviews, and unsupported claims.

### B. Career Interest Quiz
- Start with a 12-question quiz.
- Focus on interests, preferences, problem-solving approaches, and preferred work activities.
- Do not test programming knowledge or require prior technical experience.
- Use clear questions and answer choices.
- Provide progress indication and allow users to navigate the quiz comfortably.
- Keep the quiz scoring logic deterministic, transparent, and testable.
- Ensure each question and answer has a documented relationship to one or more career paths.

### C. Career Recommendations
- Show the user's top three matching career paths.
- Explain why each career matches the user's answers.
- Display a meaningful match score or ranking only when supported by the actual scoring algorithm.
- Explain that recommendations are guidance, not a definitive assessment of ability or future success.
- Let users explore career details or compare their recommendations.

**Important:** Core recommendations must use deterministic, rule-based scoring. Do not let an AI model arbitrarily choose or change the ranked results.

AI-generated explanations may be introduced later, but they must remain grounded in the actual quiz answers and computed results.

### D. Career Detail Pages
Each career detail page should explain:
- What the career involves.
- Typical responsibilities.
- Skills to develop.
- Common tools and technologies.
- Example projects.
- Possible entry-level roles.
- Beginner-friendly learning resources.
- A step-by-step learning roadmap.

Keep content realistic, actionable, and appropriate for students.

### E. Learning Roadmaps
- Organize learning into manageable stages.
- Define practical activities and small projects.
- Include clear completion criteria.
- Show progress as the user completes activities.
- Prefer free or accessible beginner resources where practical.
- Avoid promising employment or a particular salary.

### F. Authentication and Progress
Authentication is optional before taking the quiz and viewing results.

Guest users:
- Can complete the quiz and view recommendations without registering.
- Can temporarily retain quiz results and progress using browser local storage.
- Should receive a clear invitation to create an account if they want persistent progress.

Registered users:
- Can save quiz history and career recommendations.
- Can track learning roadmap completion.
- Can accumulate XP and earn badges.
- Can access their saved progress across devices.

When a guest registers, provide a safe, explicit process to transfer supported guest progress to their account. Avoid duplicating records or assigning the same progress rewards twice.

### G. Gamification
Use light, encouraging gamification.

Initial XP rules:
- Complete the career quiz: 100 XP.
- Explore a career: 20 XP.
- Complete a beginner learning activity: 30 XP.

Initial levels:
1. Curious Explorer
2. Path Finder
3. Tech Adventurer
4. Future Specialist

XP must not affect career recommendation scores.

Avoid leaderboards, excessive notifications, competitive pressure, or streak mechanics in the initial release.

## 5. Technology Stack

Use the existing project stack:

### Backend
- Laravel 12
- PHP 8.4
- Eloquent ORM
- PostgreSQL
- Laravel validation, authorization, routing, and migrations
- Pest for automated testing

### Frontend
- Inertia.js 3
- React 19
- TypeScript
- Tailwind CSS v4
- Vite

### Local Development
- Laravel Herd
- Local project URL: `http://pathly.test`
- PostgreSQL database: `pathly`
- Laravel Boost configured for Antigravity

Do not replace this stack or introduce another framework without a clear technical reason and explicit approval.

Use Laravel as the main application backend and Inertia to connect server-side routes with React pages. Keep the architecture as a maintainable layered monolith. Do not introduce microservices for the MVP.

## 6. UI and Visual Identity

Pathly should look friendly, modern, playful, polished, and appropriate for college students.

### Color Palette
- Cream background: `#FFFCF7`
- Lavender: `#E9DDFB`
- Purple: `#8B5CF6`
- Mint: `#D7F5E8`
- Butter yellow: `#FFF0AE`
- Peach: `#FFDCCB`
- Primary text: `#29243A`
- Secondary text: `#756E82`
- White: `#FFFFFF`

Use colors consistently and preserve sufficient contrast for readability and accessibility.

### Typography
- Headings: Fredoka
- Body text: Nunito

Load fonts deliberately and provide sensible fallback fonts.

### Visual Direction
- Use spacious layouts, clear hierarchy, rounded corners, and subtle shadows.
- Add small doodles, stars, sticker-like details, and technology-themed illustrations selectively.
- Use restrained hover states and small celebratory animations where useful.
- Make mobile layouts a first-class consideration.
- Use consistent spacing, button styles, form controls, and component patterns.
- Prefer meaningful icons from a consistent icon library over emoji-only interface elements.

### Avoid
- Generic AI-generated-looking interfaces.
- Excessive gradients and glassmorphism.
- Decorative floating blobs on every section.
- Repeating identical cards without a clear purpose.
- Too many badges and pill-shaped labels.
- Excessive animations or visual clutter.
- Fake analytics, fake testimonials, and fabricated statistics.
- Unnecessary dashboard sections that do not serve an actual user need.

## 7. Application Architecture and Code Organization

Follow Laravel and Inertia conventions while keeping code modular and understandable.

Suggested frontend structure as the application grows:

- `resources/js/Pages/` — page-level React components.
- `resources/js/Layouts/` — shared guest and authenticated layouts.
- `resources/js/Components/` — reusable interface components.
- `resources/js/types/` — shared TypeScript types.
- `resources/js/lib/` — shared frontend utilities.
- `app/Http/Controllers/` — request handling and page rendering.
- `app/Http/Requests/` — reusable request validation where appropriate.
- `app/Models/` — Eloquent models.
- `app/Services/` — domain operations when they warrant separation.
- `database/migrations/` — database schema changes.
- `database/seeders/` — development and test seed data.
- `tests/Feature/` and `tests/Unit/` — automated tests.

These are organizational guidelines, not a requirement to create every directory immediately.

Do not put the entire application in a single React component or controller. Split code when a module has a clear responsibility or becomes difficult to maintain.

Avoid premature abstraction and excessive numbers of tiny files.

## 8. Database and Data Integrity

- PostgreSQL is the development database.
- Use migrations for schema changes.
- Use Eloquent relationships where appropriate.
- Add database constraints and indexes for real integrity and query needs.
- Validate user input on the server.
- Do not store passwords or sensitive information in plaintext.
- Never expose database credentials or API keys to frontend code.
- Do not modify the existing database or delete data without explicit approval.
- Do not run destructive migrations against a database containing user data without first discussing the impact.

Choose integer IDs, UUIDs, or ULIDs based on a deliberate design decision rather than changing conventions without a reason.

Use a dedicated test database when testing PostgreSQL-specific behavior. Never run automated tests against the development database.

## 9. Security and Privacy

- Use Laravel's authentication and authorization mechanisms.
- Validate all server-side inputs.
- Enforce ownership and access restrictions on saved quiz results and learning progress.
- Do not trust client-submitted scores, XP totals, or completion rewards.
- Prevent duplicate reward claims and unauthorized progress changes.
- Protect API keys and AI provider credentials on the server.
- Do not expose private quiz history or account data to other users.
- Avoid logging passwords, credentials, or unnecessary personal information.
- Follow secure session, CSRF, and authentication practices.

If AI features are added, treat user input and generated output as untrusted data.

## 10. AI Development Rules

Laravel Boost is installed and configured for Antigravity.

Before implementing a task:
1. Inspect the relevant existing files.
2. Read and follow applicable Laravel Boost guidelines and skills.
3. Check installed package versions before relying on specific APIs.
4. Understand existing architecture and naming conventions.
5. Present a brief plan for significant changes.

During implementation:
- Make the smallest coherent set of changes.
- Reuse existing components and patterns when appropriate.
- Avoid unnecessary dependencies.
- Keep TypeScript types meaningful and avoid `any` unless justified.
- Keep business logic separate from UI rendering when appropriate.
- Prefer explicit, readable code over clever shortcuts.
- Never silently replace the existing architecture or package stack.
- Never overwrite unrelated user changes.

After implementation:
- Run relevant Pest tests.
- Run the TypeScript type check if configured.
- Run `npm run build` for frontend changes.
- Report the actual results of commands.
- Explain any failed checks and remaining work.
- Never claim that a test, build, or tool connection succeeded unless verified.

Do not implement unrelated features just because they appear in an audit or generated plan.

## 11. Development Workflow

Build the application incrementally in this order:

1. Verify the existing setup and project conventions.
2. Establish foundational configuration and shared UI conventions.
3. Create the responsive landing page.
4. Define the career-path data structure.
5. Implement the 12-question interest quiz.
6. Implement and test deterministic recommendation scoring.
7. Create the recommendation results page.
8. Build career detail pages and learning roadmaps.
9. Add guest progress persistence.
10. Add optional registration and account-based persistence.
11. Implement XP, badges, and progress synchronization.
12. Add optional AI-generated career explanations after the core experience works.
13. Test security, accessibility, responsive layouts, and deployment readiness.

Do not build all features at once. Complete and verify one coherent milestone before moving to the next.

## 12. Working Agreement

The agent should act as a careful engineering partner, not an autonomous code generator that makes broad assumptions.

For each significant task:
- Clarify missing requirements only when they materially affect the result.
- Inspect before editing.
- Explain trade-offs in beginner-friendly language.
- Make changes in manageable steps.
- Preserve existing working features.
- Test and report accurately.
- Ask for approval before destructive actions, significant architecture changes, new paid services, or changes that could affect stored data.

When a task is ambiguous, choose the simplest option that fits Pathly's documented goals and current architecture, and state the assumption.

**Primary objective:** Build a reliable, accessible, maintainable, and visually distinctive IT career exploration platform that helps students make informed decisions about their next learning steps.