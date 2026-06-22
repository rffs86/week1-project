# Prompts Log

## Prompt 1

**Date:** 2026-06-23

**Prompt:**

> Build a complete Next.js 14 app with TypeScript for my Week 1 internship assignment. I need:
>
> 1. 3 pages: Home, About, and Contact - each with real content
> 2. A shared navbar layout linking all 3 pages
> 3. A Contact form with client-side validation for name, email, and message fields - show error messages if fields are empty or email is invalid
> 4. ESLint and Prettier already configured (they came with the setup)
> 5. 3 unit tests using Jest and React Testing Library for the Contact form component
> 6. A prompts.md file in the root logging this prompt and its result
>
> Do everything step by step. Create all files needed. Make it clean and working.

**Result:**

All deliverables implemented successfully. Here is what was built:

### Files created / modified

| File | Purpose |
|---|---|
| `components/Navbar.tsx` | Shared client-side navbar with active-link highlighting via `usePathname` |
| `components/ContactForm.tsx` | `"use client"` form with name/email/message validation and success state |
| `app/layout.tsx` | Root layout — wraps every page with `<Navbar>` and a footer |
| `app/page.tsx` | Home page with hero section and feature cards |
| `app/about/page.tsx` | About page with skills list and project tech-stack table |
| `app/contact/page.tsx` | Contact page — renders `<ContactForm>` |
| `__tests__/ContactForm.test.tsx` | 3 Jest + RTL unit tests for the contact form |
| `jest.config.ts` | Jest configuration using `next/jest.js` transform |
| `jest.setup.ts` | Imports `@testing-library/jest-dom` matchers |
| `.prettierrc` | Prettier configuration (semi, singleQuote, tabWidth, etc.) |
| `package.json` | Added `test` and `format` scripts; added dev dependencies |

### Test results

```
Test Suites: 1 passed, 1 total
Tests:       3 passed, 3 total
```

### Test coverage

1. **Empty submission** — shows required-field errors for all three fields
2. **Invalid email** — shows format error when email does not match pattern
3. **Valid submission** — shows success message with the submitted name and email
