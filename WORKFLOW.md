# AI-Assisted Engineering Workflow Analysis

## Round 1: Vague Prompt
- **Prompt Used:** "Build a settings form component in React."
- **Analysis:** 
  - Generates basic standard UI with plain HTML input fields and simple React `useState`.
  - Lacks proper schema validation, edge-case API handling, and explicit accessibility attributes.
  - Requires multiple back-and-forth prompts to reach production-ready quality.

## Round 2: Precise Prompt
- **Prompt Used:** Included specific constraints regarding Zod schema validation, `react-hook-form`, field-level 400 error mapping, 500 global error handling, and `aria-invalid` accessibility attributes.
- **Analysis:**
  - Produces robust, production-ready React component code on the first attempt.
  - Includes robust error states, accessibility features, and clean code structure matching professional standards.

## Key Learnings
- **Precision Saves Iteration Time:** Clear constraints in initial prompts eliminate downstream bug fixes and rewrites.
- **Role & Constraints Assignment:** Explicitly defining system roles and library dependencies yields architecturally sound boilerplate code.