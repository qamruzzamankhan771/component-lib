# Component Collection Library

This library is a collection of extracted components from the NeoGreens project. It is designed for UI/UX teams to quickly prototype and developers to reuse styles without breaking layouts.

## Structure
- `index.html`: Dashboard to view all available components.
- `viewer.html`: Individual component viewer with responsiveness checks and code snippets.
- `components/`: Pure HTML snippets for each component.
- `assets/scss/`: Structured SCSS files.
    - `_variables.scss`: **Global variables for colors, fonts, and sizes.**
    - `_base.scss`: Base resets and typography.
    - `components/`: Component-specific styles.

## 🛠 Developer Workflow
For a detailed guide on how to add new components to this library, please refer to the **[Component Creation Workflow](docs/COMPONENT_WORKFLOW.md)**.

## How to Run & Build
The project now includes a `package.json` for easy management.

### 1. View Local Dashboard
Run the following to start a local development server with live-reloading:
```bash
npm run dev
```
Or simply open `index.html` in any browser.

### 2. Recompile SCSS (No Warnings)
We have updated the code to use modern Sass `@use` instead of `@import`. To recompile:
```bash
npm run sass:build
```

### 3. Watch for Changes
To automatically recompile every time you change a variable or style:
```bash
npm run sass:watch
```

## How to Customize
1. Open `assets/scss/_variables.scss`.
2. Change the values (e.g., `$primary-color`, `$font-size-base`).
3. The changes will reflect automatically if you are running `npm run sass:watch`.

## Ready components
1. **Header**: Navigation bar with cart and mobile menu.
2. **Hero**: Main banner section.
3. **Buttons**: Animated and static button styles.
4. **Features**: USP icon list.
5. **Testimonials**: Slider-based feedback section.
6. **Product**: Product details, images, and add-to-cart form.
7. **Footer**: Bottom site navigation.

## Usage
Simply pick the HTML snippet from the `components/` folder and ensure `assets/css/app.css` is linked in your project.
