# AGENTS.md

## Project Context

Project Name: Naqla Se7ya E-commerce Assessment.

This is a frontend technical assessment requiring a responsive, polished e-commerce storefront.

The application must demonstrate clean React code, maintainable architecture, proper state management and excellent user experience.

The project has a 7-calendar-day deadline.

---

# 1. Technology Stack

Use the following approved stack:

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- TanStack Query
- Zustand
- React Hook Form
- Zod
- Phosphor Icons
- Framer Motion (Optional)

### Dependency Rules

- Do not introduce additional dependencies without a clear reason.
- Prefer native browser APIs when sufficient.
- Do not install unnecessary UI component libraries.
- Avoid redundant packages.

---

# 2. Design Direction

## Visual Identity

Design Direction: Modern Organic.

The interface should feel:

- Clean.
- Modern.
- Natural.
- Premium.
- Friendly.
- Professional.

Avoid generic AI-generated e-commerce aesthetics.

## Color Palette

| Token      | Hex     |
| ---------- | ------- |
| Primary    | #155E63 |
| Secondary  | #5F9994 |
| Background | #F5F2EA |
| Surface    | #FFFFFF |
| Text       | #252C2B |
| Accent     | #D5B98C |

Use these colors consistently.

Do not introduce unrelated colors without a design reason.

## Typography

English:

- Manrope.

Arabic:

- IBM Plex Sans Arabic.

Use appropriate font weights:

- Regular: 400.
- Medium: 500.
- SemiBold: 600.
- Bold: 700.

Font files should be included or properly loaded so the interface does not depend on fonts already installed on the user's device.

## Iconography

Library: Phosphor Icons.

Visual Direction: Minimal Rounded Line Icons.

Rules:

- Use Regular weight by default.
- Use Fill selectively for active states.
- Keep icon sizes consistent.
- Avoid mixing unrelated icon libraries.
- Never use emojis as UI icons.
- Avoid decorative icons without functional purpose.

---

# 3. Architecture Rules

Follow the approved architecture documented in:

`TECHNICAL_ARCHITECTURE.md`

Important rules:

- Use the Hybrid Feature-based Folder Structure.
- Keep API logic separate from UI components.
- Use TanStack Query for server state.
- Use Zustand for global client state.
- Keep search and filters synchronized with URL parameters.
- Use React Hook Form and Zod for checkout.
- Use reusable components where appropriate.

Do not redesign the architecture without discussing the reason first.

---

# 4. Coding Standards

- TypeScript throughout the application.
- Avoid `any`.
- Use meaningful variable and function names.
- Keep functions focused.
- Avoid unnecessarily large components.
- Avoid duplicated logic.
- Prefer simple solutions over unnecessary abstractions.
- Use proper error handling.
- Keep code readable and maintainable.
- Remove unused imports and variables.

Do not write code that you cannot explain.

---

# 5. Component Development Rules

Before implementing a component:

1. Understand its responsibility.
2. Identify its required props.
3. Determine whether it belongs to a shared or feature-specific folder.
4. Consider its loading, error and empty states when relevant.
5. Consider responsive behavior.

Do not create abstractions simply to reduce line count.

Avoid mixing API requests, business logic and presentation in a single component.

---

# 6. API Integration Rules

API Provider: DummyJSON.

Base URL:

`https://dummyjson.com`

Rules:

- Use Fetch API.
- Use dedicated service functions.
- Use TanStack Query for fetching.
- Define TypeScript response types.
- Handle unsuccessful HTTP responses.
- Handle network failures.
- Never assume API requests always succeed.
- Never place API requests directly inside presentation components.

Remember that DummyJSON is a mock API.

POST, PUT and DELETE operations do not provide persistent production storage.

Orders should be handled locally as required by the assessment.

---

# 7. State Management Rules

### TanStack Query

Use for:

- Products.
- Categories.
- Product Details.
- API caching.

### Zustand

Use for:

- Shopping Cart.
- Cart Actions.
- Cart Persistence.

### URL Parameters

Use for:

- Search.
- Category Filters.
- Price Filters.
- Sorting.
- Pagination.

### Local React State

Use for:

- Temporary UI states.
- Modals.
- Drawers.
- Local component interactions.

Avoid unnecessary global state.

---

# 8. UI/UX Requirements

The assessment requires:

- Responsive layouts (360px, tablet and desktop).
- Mobile filter drawer or bottom sheet.
- Loading skeletons.
- Empty states.
- API error states with retry.
- Clear feedback for user actions.
- Consistent design system.
- Accessible semantic HTML.
- Proper image alt text.
- Visible keyboard focus.
- Labels for form inputs.
- Sufficient color contrast.
- Subtle transitions and animations.

Never sacrifice usability for visual effects.

---

# 9. Development Workflow

Follow this workflow for every significant feature:

1. Understand the requirement.
2. Inspect the existing project structure.
3. Plan the implementation.
4. Identify affected files.
5. Implement the smallest reasonable change.
6. Explain important technical decisions.
7. Run relevant checks.
8. Review the implementation.
9. Report completed work and remaining issues.

Do not implement unrelated features during a task.

Do not make large architectural changes without approval.

---

# 10. AI Agent Behavior

The AI agent must:

- Understand before implementing.
- Avoid unnecessary code generation.
- Avoid modifying unrelated files.
- Reuse existing project patterns.
- Explain important implementation decisions.
- Report assumptions explicitly.
- Ask before making major architectural changes.
- Never claim a feature is complete without verification.
- Never hide errors or warnings.

When requirements are ambiguous, identify the ambiguity before making significant assumptions.

---

# 11. Git Workflow

Use small, meaningful commits.

Suggested convention:

- `feat:` New features.
- `fix:` Bug fixes.
- `refactor:` Code improvements.
- `style:` Styling changes.
- `docs:` Documentation.
- `test:` Tests.

Do not accumulate all changes into one large commit.

Do not overwrite existing Git history.

---

# 12. Quality Requirements

Before considering a feature complete:

- Verify its functionality.
- Check TypeScript errors.
- Check ESLint.
- Check browser console.
- Check responsive behavior.
- Check loading and error states where applicable.
- Ensure existing functionality is not broken.

Before final submission:

- Production build must pass.
- ESLint must pass.
- No known console errors or warnings.
- All required assessment features must work.

---

# 13. Important Constraints

- Do not add a real payment integration.
- Do not create an unnecessary backend.
- Do not add authentication unless explicitly approved as a bonus feature.
- Do not prioritize bonus features over required features.
- Do not use ready-made e-commerce templates.
- Do not compromise the deadline with unnecessary complexity.

---

**Primary Goal:**

Build a polished, responsive, maintainable e-commerce application that satisfies the assessment requirements and can be fully explained and defended during the technical interview.

# Git Workflow & Execution Reporting

These rules are mandatory for every development task.

## 1. Git Commit Policy

Every completed, coherent code change must have its own Git commit.

### Rules

- Create a separate commit for each completed task or logically independent change.
- Do not accumulate multiple unrelated tasks into one commit.
- Use clear and descriptive commit messages.
- Follow Conventional Commit naming:

| Type        | Usage                         |
| ----------- | ----------------------------- |
| `feat:`     | New functionality             |
| `fix:`      | Bug fixes                     |
| `refactor:` | Code restructuring            |
| `style:`    | UI and styling changes        |
| `docs:`     | Documentation                 |
| `test:`     | Tests                         |
| `chore:`    | Configuration and maintenance |

Examples:

```text
feat: implement product search and filtering
fix: correct cart quantity calculation
style: improve responsive product cards
refactor: extract product API services
docs: add technical architecture documentation
```

### Important Git Safety Rules

- Inspect `git status` before starting work.
- Never include unrelated user changes in a commit.
- Never overwrite or discard existing user modifications.
- Never use destructive Git commands without explicit approval.
- Do not amend or rewrite existing commits unless explicitly requested.
- Verify the commit was created successfully.
- Do not commit incomplete or unverified work.
- If a task cannot be completed, report the current status instead of creating a misleading completion commit.

---

## 2. Execution Report Policy

After completing each development task, create a detailed Markdown execution report.

Reports must be stored in:

```text
Docs/reports/
```

Use descriptive filenames:

```text
Docs/reports/PRODUCT_SEARCH_IMPLEMENTATION.md
Docs/reports/CART_FEATURE_IMPLEMENTATION.md
Docs/reports/CHECKOUT_IMPLEMENTATION.md
```

### Required Report Structure

Each report must contain:

#### 1. Task Overview

- Task name.
- Objective.
- Implementation date.
- Final status.

#### 2. Implementation Summary

Explain what was implemented and how it works.

#### 3. Files Changed

For every modified or created file, include:

- File path.
- Type: Created / Modified / Deleted.
- What changed.
- Why the change was necessary.

#### 4. Technical Details

Explain important technical decisions, including:

- Architecture changes.
- Components and hooks introduced.
- State management changes.
- API integrations.
- Dependencies added or removed.
- Important logic and implementation details.

#### 5. Testing & Verification

Document:

- Commands executed.
- TypeScript check results.
- ESLint results.
- Build results.
- Manual testing performed.
- Responsive testing performed when relevant.

Clearly distinguish between tests that passed, failed, and were not performed.

Never claim a test passed unless it was actually executed.

#### 6. Git Information

Include:

- Commit hash.
- Commit message.
- Files included in the commit.
- Commit status.

#### 7. Issues & Limitations

Document:

- Known bugs.
- Incomplete functionality.
- Technical limitations.
- Remaining work.
- Any assumptions made.

#### 8. Final Summary

Provide a concise summary of the delivered result and its current status.

---

## 3. Task Completion Workflow

For every significant task, follow this sequence:

1. Inspect the current Git status.
2. Understand the requested change.
3. Inspect the relevant project files.
4. Plan the implementation.
5. Implement the change.
6. Run relevant tests and quality checks.
7. Review the Git diff.
8. Commit the completed change.
9. Create the execution report.
10. Verify that the report exists and the commit is recorded.
11. Provide a final execution summary.

---

## 4. Final Response Requirements

After completing a task, provide:

- What was implemented.
- Important files changed.
- Testing results.
- Commit hash and message.
- Execution report path.
- Any remaining issues.

The execution report must be detailed enough for another developer to understand exactly what changed without having to reconstruct the entire development session.

**These rules are mandatory and apply to all development tasks.**
