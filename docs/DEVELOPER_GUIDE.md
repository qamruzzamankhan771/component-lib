# Component Collections - Developer Documentation

Welcome to the **Component Library** developer guide. This document provides an end-to-end overview of how to manage, expand, and utilize this library effectively.

## 🚀 Project Overview
This project is a modular, SCSS-powered component library designed for high-end web applications. It uses a **standalone compilation** approach, where each component has its own isolated CSS while sharing a global design system of variables.

---

## 📂 Project Structure

- `assets/scss/`: The core styling engine.
  - `_variables.scss`: Global design tokens (colors, typography, breakpoints).
  - `components/`: Individual component styles (e.g., `_header.scss`).
- `assets/css/components/`: Compiled standalone CSS files used by the viewer.
- `components/`: HTML snippets for each component.
- `index.html`: The main dashboard (Gallery).
- `viewer.html`: The component-level inspection and preview tool.
- `scripts/compile-components.js`: The engine that compiles SCSS into scoped CSS.

---

## 🛠 Development Workflow

### 1. Creating a New Component
For the most up-to-date and detailed step-by-step process, see the **[Component Creation Workflow](./COMPONENT_WORKFLOW.md)**.

Basic steps:
1.  **HTML**: Create a file in `components/[name].html`. Use semantic HTML5.
2.  **SCSS**: Create a file in `assets/scss/components/_[name].scss`.
    - Start with `@use "../variables" as *;` to access theme tokens.
    - Scope your styles to a unique container class.
3.  **Register**: 
    - Add the component to the `components` array in `index.html`.
    - Add the component to the `components` array in `builder.html`.
    - Add `@use "components/[name]";` to `assets/scss/app.scss`.
4.  **Metadata**: Add details (typography, colors) to the `componentData` object in `viewer.html` to populate the **Details** tab.

### 2. Running the Build
The project uses `sass` and a custom node script to handle compilation.

- `npm run sass:build`: Compiles the main bundle AND all individual component styles.
- `npm run dev`: Starts a live-reload server (BrowserSync) to see changes instantly.

---

## 🎨 Design System & Customization

### Variables
Modify `assets/scss/_variables.scss` to change the global theme.
- **Primary Color**: Used for buttons and active states.
- **Secondary Color**: Used for headers and primary backgrounds.
- **Breakpoints**: 
  - `xs`: 0
  - `sm`: 576px
  - `md`: 768px
  - `lg`: 992px
  - `xl`: 1200px

### Component Previews
On the dashboard (`index.html`), you can customize any component's preview image by hovering over the card and clicking the **Camera Icon**. Changes are saved locally to your browser.

---

## 📱 Responsiveness & Testing
The **Component Viewer** (`viewer.html`) allows you to test components in 3 modes:
- **Desktop**: Full width.
- **Tablet**: 768px width.
- **Mobile**: 375px width.

**Pro Tip**: Always check the "Details" tab for suggested image dimensions before integrating a component into a live project.

---

## 📝 Best Practices
1.  **Isolation**: Never write global styles in component SCSS files. Always scope using a parent class.
2.  **Z-Index**: Keep z-indices documented. Use increments of 100 for layers.
3.  **Typography**: Use the `Outfit` font for body text and `Playfair Display` for elegant headings.

---

*Last Updated: January 2026*
