---
description: How to create a new UI component that matches the medical design system
---

# Creating a "Medical Grade" UI Component

Follow this guide to ensure all components look professional and trustworthy.

## 1. Component Structure
1.  Create `src/components/<ComponentName>.jsx`.
2.  Use functional components with named exports.

```jsx
import React from 'react';
import PropTypes from 'prop-types';

export function MedicalCard({ title, children }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h3 className="text-lg font-semibold text-slate-800 mb-4">{title}</h3>
      {children}
    </div>
  );
}

MedicalCard.propTypes = {
  title: PropTypes.string.isRequired,
  children: PropTypes.node,
};
```

## 2. Styling Guidelines (Tailwind)
*   **Colors:** Use `slate` for text/borders and `blue-600` for primary actions. Avoid harsh blacks (`#000`).
*   **Spacing:** Use multiples of 4 (`p-4`, `m-6`).
*   **Shadows:** Use `shadow-sm` or `shadow-md`. Avoid large, flashy shadows.
*   **Borders:** Subtle borders (`border-slate-200`) help define structure.

## 3. Accessibility (a11y)
*   **Inputs:** Always link labels to inputs via `htmlFor` + `id`.
*   **Contrast:** Ensure text is legible against the background.
*   **Focus:** Do not remove outline focus rings unless replacing them with custom ones.

## 4. Example: Input Field
```jsx
export function MedicalInput({ label, id, ...props }) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">
        {label}
      </label>
      <input
        id={id}
        className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
        {...props}
      />
    </div>
  );
}
```
