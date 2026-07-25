# Claude AI Collaboration Strategy

## Effective Prompting Patterns
1. **Context & Role Definition:** Always define the persona (e.g., Senior Front-End Engineer).
2. **Explicit Technology Stack:** Specify exact libraries (e.g., React, Tailwind CSS, Zod, React Hook Form).
3. **Structured Constraints:** Enumerate requirements like form validation rules, API error scenarios, and accessibility standards.

## Code Quality Verification Checklist
- [x] Schema-based input validation (Zod)
- [x] Accessible form elements (`aria-invalid`, `aria-describedby`)
- [x] Comprehensive error state management (400 field errors & 500 server alerts)
- [x] Clean, executable code output without unnecessary conversational filler