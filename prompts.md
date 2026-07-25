# Prompts Log

## Prompt 2

**Date:** 2026-07-25

**Prompt:**

> Update this Next.js app to connect to the FastAPI backend running at http://localhost:8000. I need:
>
> 1. A Login page at /login with email and password fields that posts to POST /auth/login and stores the JWT token in localStorage
> 2. Update the Contact form to submit data to POST /tasks/ on the backend using the stored JWT token, with loading and error states
> 3. A logout button in the navbar that clears the token
> 4. If user is not logged in and tries to submit the contact form, redirect them to /login
> 5. Add fetch with error handling throughout
> 6. Update prompts.md with this prompt
> 7. Commit everything with a meaningful message
>
> Make sure CORS is already configured on the backend for localhost:3000.

**Result:**

All deliverables implemented. CORS was already configured on the backend (`week2-backend`) for `http://localhost:3000`.

### Files created / modified

| File                             | Purpose                                                                                                                        |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `lib/auth.ts`                    | `getToken` / `setToken` / `removeToken` over `localStorage`                                                                    |
| `app/login/page.tsx`             | Login route at `/login`                                                                                                        |
| `components/LoginForm.tsx`       | Email + password form; POSTs `application/x-www-form-urlencoded` to `POST /auth/login`; stores JWT on success                  |
| `app/contact/page.tsx`           | Converted to client component; redirects to `/login` on mount if no token                                                      |
| `components/ContactForm.tsx`     | Async submit to `POST /tasks/` with `Authorization: Bearer` header; loading + error states; redirects on missing/expired token |
| `components/Navbar.tsx`          | Reads token on every route change; shows **Log out** button when logged in, **Sign in** link otherwise                         |
| `__tests__/ContactForm.test.tsx` | Expanded from 3 → 8 tests; added auth redirect, API success/error, 401, loading-state, and network-failure cases               |

### Auth flow

1. Visit `/contact` → page redirects to `/login` if no token
2. `/login` → POST form-encoded to `/auth/login` → store `access_token` in `localStorage`
3. Back on `/contact` → submit posts JSON to `/tasks/` with `Authorization: Bearer <token>`
4. `401` from backend → redirect to `/login`; non-2xx → show inline error
5. Navbar **Log out** → clears token, redirects to `/login`

### Test results

```
Tests: 8 passed, 8 total
```

---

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

| File                             | Purpose                                                                   |
| -------------------------------- | ------------------------------------------------------------------------- |
| `components/Navbar.tsx`          | Shared client-side navbar with active-link highlighting via `usePathname` |
| `components/ContactForm.tsx`     | `"use client"` form with name/email/message validation and success state  |
| `app/layout.tsx`                 | Root layout — wraps every page with `<Navbar>` and a footer               |
| `app/page.tsx`                   | Home page with hero section and feature cards                             |
| `app/about/page.tsx`             | About page with skills list and project tech-stack table                  |
| `app/contact/page.tsx`           | Contact page — renders `<ContactForm>`                                    |
| `__tests__/ContactForm.test.tsx` | 3 Jest + RTL unit tests for the contact form                              |
| `jest.config.ts`                 | Jest configuration using `next/jest.js` transform                         |
| `jest.setup.ts`                  | Imports `@testing-library/jest-dom` matchers                              |
| `.prettierrc`                    | Prettier configuration (semi, singleQuote, tabWidth, etc.)                |
| `package.json`                   | Added `test` and `format` scripts; added dev dependencies                 |

### Test results

```
Test Suites: 1 passed, 1 total
Tests:       3 passed, 3 total
```

### Test coverage

1. **Empty submission** — shows required-field errors for all three fields
2. **Invalid email** — shows format error when email does not match pattern
3. **Valid submission** — shows success message with the submitted name and email
