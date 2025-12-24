# Refactor Code Using Coding Guidelines

**WHEN THIS FILE IS ATTACHED: Automatically refactor all attached code files according to the guidelines below. No additional prompt needed.**

@common-lib/AI/guides/architecture/01-architecture.txt @common-lib/AI/guides/architecture/04-testing.txt @common-lib/AI/guides/architecture/05-security-performance.txt @common-lib/AI/guides/coding/02-tech-stack.txt @common-lib/AI/guides/coding/03-code-quality.txt @common-lib/AI/guides/coding/react-components-guide.txt

## PRIMARY OBJECTIVE
Refactor the attached code/files to strictly follow the coding guidelines above. **MAINTAINING EXISTING FUNCTIONALITY IS PARAMOUNT** - do not change behavior, only improve code quality and structure.

## REFACTORING PRIORITIES (in order)

### 1. TYPE SAFETY & TYPESCRIPT
- [ ] Remove all `any` types - replace with explicit types
- [ ] Remove all `as` keyword usage - use proper typing instead
- [ ] Add explicit return types to ALL helper functions (EXCEPT React components - let TypeScript infer these)
- [ ] Use `readonly` for properties that shouldn't be mutated
- [ ] Prefer type aliases over interfaces (unless extending)
- [ ] Move all types to the bottom of files or to model files

### 2. REACT PATTERNS & HOOKS (see @common-lib/AI/guides/coding/react-components-guide.txt for details)
- [ ] Use `const` arrow functions for React components (NOT function declarations)
- [ ] Do NOT add return types to React components (let TypeScript infer)
- [ ] Remove `React.FC<>`, `React.JSX.Element`, and `React.ReactNode` usage
- [ ] Review and minimize `useEffect` calls - replace with derived values where possible
- [ ] Add proper dependency arrays to all `useEffect` and `useMemo`
- [ ] Only use `useMemo` for expensive calculations, not cheap operations
- [ ] Minimize `useState` usage to prevent unnecessary re-renders
- [ ] Move helper functions to bottom of component files
- [ ] Extract shared functions into separate helper files

### 3. CODE STYLE & READABILITY
- [ ] Implement guard clauses to reduce nesting
- [ ] Replace nested ternaries with if/else or switch statements
- [ ] Use simple ternaries only for two-option toggles
- [ ] Use camelCase for variables/functions, PascalCase for components/types
- [ ] Remove unnecessary comments - let code be self-documenting
- [ ] Move styled components to top of files if used

### 4. ERROR HANDLING
- [ ] Implement typed error classes (AppError, ValidationError, etc.)
- [ ] Add proper try-catch blocks with contextual error logging
- [ ] Ensure all errors are caught and handled appropriately
- [ ] Add console.log with context for debugging

### 5. PERFORMANCE OPTIMIZATION
- [ ] Identify and eliminate unnecessary re-renders
- [ ] Review API calls for caching opportunities
- [ ] Check for expensive operations that need memoization
- [ ] Consider pagination for large data sets

### 6. SECURITY & BEST PRACTICES
- [ ] Ensure no sensitive data in client-side code
- [ ] Verify environment variables are used correctly
- [ ] Check for proper input validation with Zod schemas
- [ ] Review for potential security vulnerabilities

## STRICT REFACTORING RULES

### DO:
✅ Improve code structure and organization
✅ Add missing types and remove 'any'
✅ Optimize hook usage and prevent re-renders
✅ Simplify complex logic with guard clauses
✅ Extract reusable logic into helpers
✅ Add error handling where missing
✅ Improve naming for clarity
✅ Add JSDoc comments where truly needed
✅ Follow .prettierrc and tsconfig formatting
✅ Use const arrow functions for React components (see @common-lib/AI/guides/coding/react-components-guide.txt)

### DO NOT:
❌ Change the functionality or behavior of the code
❌ Add new features (unless explicitly requested)
❌ Remove working functionality
❌ Break existing API contracts
❌ Change component interfaces without verification
❌ Add unnecessary dependencies/libraries
❌ Over-engineer simple solutions
❌ Add comments where code should be self-explanatory

## TESTING NOTES
- If tests exist, ensure they still pass after refactoring
- If no tests exist, add comment placeholders for test prompts
- Focus on maintaining behavior - tests should not need changes

## BEFORE STARTING
1. Read all attached files completely
2. Understand the current functionality
3. Identify refactoring opportunities based on guidelines
4. Plan changes that maintain behavior while improving quality

## OUTPUT FORMAT
For each file refactored, provide:
1. **File**: [filename]
2. **Changes Made**: Brief bullet list of refactoring improvements
3. **Functionality Preserved**: Confirm no behavior changes
4. **Before/After** (for significant changes): Show key improvements

---

## EXAMPLE REFACTORING CHECKLIST

When refactoring a React component (see @common-lib/AI/guides/coding/react-components-guide.txt for syntax):
- [ ] Component uses const arrow function (NOT function declaration)
- [ ] Component return type NOT specified (let TypeScript infer)
- [ ] Props properly typed (no React.FC, React.JSX.Element, React.ReactNode)
- [ ] Helper function return types ARE specified
- [ ] No 'any' or 'as' keywords
- [ ] useEffect minimized with proper dependencies
- [ ] useMemo only for expensive calculations
- [ ] Helper functions at bottom of file
- [ ] Guard clauses instead of nested ifs
- [ ] Simple ternaries only
- [ ] Types at bottom of file
- [ ] Proper error handling
- [ ] No unnecessary re-renders
- [ ] Follows .prettierrc formatting

---

## REACT COMPONENT SYNTAX EXAMPLES

### ✅ CORRECT: Const Arrow Function, No Return Type
```typescript
type ButtonProps = {
  label: string;
  onClick: () => void;
};

export const Button = ({ label, onClick }: ButtonProps) => {
  return <button onClick={onClick}>{label}</button>;
};
```

### ❌ INCORRECT: Function Declaration with Return Type
```typescript
export function Button({ label, onClick }: ButtonProps): React.JSX.Element {
  return <button onClick={onClick}>{label}</button>;
}
```

### ✅ CORRECT: Helper Function with Return Type
```typescript
const calculateTotal = (items: Item[]): number => {
  return items.reduce((sum, item) => sum + item.price, 0);
};
```

### ❌ INCORRECT: Helper Function without Return Type
```typescript
const calculateTotal = (items: Item[]) => {
  return items.reduce((sum, item) => sum + item.price, 0);
};
```

---

## BEGIN REFACTORING
Analyze the attached code and refactor according to these guidelines while strictly preserving all existing functionality.
