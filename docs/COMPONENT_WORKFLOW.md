# 🛠 Component Creation Workflow

This guide provides a standardized process for adding new components to the library. Following these steps ensures your component is correctly styled, compiled, and registered across the dashboard, viewer, and page builder.

---

## 🏗 High-Level Overview

1.  **Structure**: Create `components/[name].html`.
2.  **Style**: Create `assets/scss/components/_[name].scss`.
3.  **Bridge**: Import SCSS into `assets/scss/app.scss`.
4.  **Register**: Add component metadata to `index.html`, `viewer.html`, and `builder.html`.
5.  **Build**: Run `npm run sass:build`.

---

## 📝 Step-by-Step Instructions

### 1. Create the HTML Fragment
Create a new file in `components/` or in a category subfolder (e.g., `components/Banners/my-hero.html` or `components/my-hero.html`).
*   **Rule**: Use semantic HTML.
*   **Rule**: Wrap everything in a unique section/div class (e.g., `<section class="my_hero_section">`).
*   **Rule**: Use local paths for images (e.g., `assets/img/...`).
*   **Note**: Organizing by category folders (Banners, Brand, Sections, etc.) is recommended for better organization.

### 2. Create the SCSS Styles
Create a new file in `assets/scss/components/` or in a matching category subfolder (e.g., `assets/scss/components/Banners/_my-hero.scss` or `assets/scss/components/_my-hero.scss`).
*   **Rule**: Start with `@use "../../variables" as *;` (for nested) or `@use "../variables" as *;` (for root) to access design tokens ($primary, $secondary, etc).
*   **Rule**: Nest all styles under your unique container class to prevent global leaks.

```scss
@use "../../variables" as *; // Use "../variables" if in root components folder

.my_hero_section {
    padding: 60px 0;
    background: $bg-light;
    // Your styles here
}
```

### 3. Import Styles into the Main Bundle
Open `assets/scss/app.scss` and add your component:
```scss
// ... existing imports
@use "components/my-hero";
```

### 4. Register for Dashboard & Builder
To make the component visible in the UI, update the following files:

#### A. Dashboard (`index.html`)
Add your component to the `components` array. Use the full path if nested:
```javascript
// For nested component:
{ 
    id: 'Banners/my-hero', 
    name: 'My New Hero', 
    category: 'Banners', 
    desc: 'High-impact hero section with primary CTA.' 
}

// For root-level component:
{ 
    id: 'my-hero', 
    name: 'My New Hero', 
    category: 'Banners', 
    desc: 'High-impact hero section with primary CTA.' 
}
```

#### B. Page Builder (`builder.html`)
Add your component to the `components` array with matching path:
```javascript
// For nested:
{ 
    id: 'Banners/my-hero', 
    name: 'My New Hero', 
    category: 'Banners', 
    icon: 'M' 
}

// For root-level:
{ 
    id: 'my-hero', 
    name: 'My New Hero', 
    category: 'Banners', 
    icon: 'M' 
}
```

#### C. Component Viewer (`viewer.html`)
Add design details to the `componentData` object to populate the "Details" tab:
```javascript
'my-hero': {
    fonts: [{ family: 'Outfit', size: '48px', weight: '700' }],
    colors: [{ name: 'Primary', hex: '#346EF1' }],
    images: [{ name: 'Main Banner', dim: '1920x800px', sugg: 'High Res' }],
    notes: 'Best used as the first section on a landing page.'
}
```

### 5. Compile and Verify
Run the build command:
```bash
npm run sass:build
```
Then open `index.html` to see your new component in action.

---

## 🤖 AI Agent Implementation Guide (Shortcuts)

If you are an AI agent, you can follow this "Turbo" flow to implement a new component quickly:

1.  **Write Files**:
    *   `write_to_file` -> `components/[name].html`
    *   `write_to_file` -> `assets/scss/components/_[name].scss`
2.  **Update Configs**:
    *   `replace_file_content` -> `assets/scss/app.scss` (Add `@use`)
    *   `replace_file_content` -> `index.html` (Add to `components` array)
    *   `replace_file_content` -> `builder.html` (Add to `components` array)
    *   `replace_file_content` -> `viewer.html` (Add to `componentData`)
3.  **Build**:
    *   `run_command` -> `npm run sass:build`

---

## 📏 Best Practices & Constraints

-   **Classes**: Use `camelCase` or `snake_case` for classes, but be consistent. 
-   **Z-Index**: Always use `$variables` for common values if defined.
-   **Responsiveness**: Use Bootstrap classes (`col-md-6`, `d-none d-lg-block`) for layout whenever possible to reduce custom SCSS.
-   **Fonts**: The project uses `Outfit` (Sans) and `Playfair Display` (Serif). Stick to these for a premium look.
-   **Images**: If no image is available, use a placeholder or ask the user to generate one using `generate_image`.

---
*Last Updated: February 2026*
