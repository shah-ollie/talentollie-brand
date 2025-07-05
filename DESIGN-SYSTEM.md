# TalentOllie Design System
## Complete Design Language Document for Application Implementation

This document provides an exhaustive design system that can be used to replicate the exact look and feel of the TalentOllie brand across any application. Every value, class, and specification is included to ensure pixel-perfect implementation.

---

## Table of Contents
1. [Logo Design System](#1-logo-design-system)
2. [Color System](#2-color-system)
3. [Light Mode vs Dark Mode](#3-light-mode-vs-dark-mode)
4. [Typography](#4-typography)
5. [Spacing & Layout](#5-spacing--layout)
6. [Components](#6-components)
7. [Forms & Inputs](#7-forms--inputs)
8. [Effects & Animations](#8-effects--animations)
9. [Implementation Examples](#9-implementation-examples)

---

## 1. Logo Design System

### Logo Structure
The TalentOllie logo consists of two main elements:
1. **Icon**: A circular gradient border with a diamond shape inside
2. **Text**: "TalentOllie" text with gradient fill

### Logo Specifications

#### Dimensions
```css
/* Display Sizes (actual files should be 2x for retina) */
--logo-width: 180px;      /* Can be adjusted based on context */
--logo-height: 60px;      /* Maintain aspect ratio */
--logo-icon-size: 40px;   /* Circular icon diameter */
```

#### Logo SVG Template
```svg
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="60" viewBox="0 0 180 60">
  <defs>
    <!-- Logo Icon Gradient -->
    <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#8b5cf6;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#ec4899;stop-opacity:1" />
    </linearGradient>
    
    <!-- Text Gradient (matches button gradient) -->
    <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#e748b1;stop-opacity:1" />
      <stop offset="33%" style="stop-color:#b947d9;stop-opacity:1" />
      <stop offset="67%" style="stop-color:#7752e7;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#4567ed;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Circular logo with gradient border -->
  <circle cx="30" cy="30" r="25" fill="none" stroke="url(#logoGradient)" stroke-width="3"/>
  
  <!-- Diamond shape inside circle -->
  <path d="M30 12 L48 30 L30 48 L12 30 Z" fill="url(#logoGradient)"/>
  
  <!-- Company name with gradient text -->
  <text x="65" y="38" 
        font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" 
        font-size="24" 
        font-weight="600" 
        fill="url(#textGradient)">
    TalentOllie
  </text>
</svg>
```

#### Logo Creation Guidelines

1. **Icon Proportions**:
   - Circle radius: 25px (on a 60px height canvas)
   - Stroke width: 3px
   - Diamond vertices: 18px from center
   - Icon positioned at x=30, y=30

2. **Text Positioning**:
   - Start x position: 65px (leaving 35px gap from icon)
   - Vertical alignment: y=38px (slightly below center for optical balance)
   - Font size: 24px
   - Font weight: 600 (semibold)

3. **Color Variations**:
   - **Light Mode**: Gradient text as shown above
   - **Dark Mode**: Same gradient (it adapts well to both backgrounds)

4. **File Formats**:
   - SVG for scalability
   - PNG at 2x resolution for retina displays (360x120 for 180x60 display)
   - Favicon: 32x32px PNG with just the icon element

#### Implementation Example
```jsx
// React Component
const Logo = ({ width = 180, height = 60, className = "" }) => (
  <svg 
    width={width} 
    height={height} 
    viewBox="0 0 180 60" 
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* SVG content from template above */}
  </svg>
);

// Next.js Image Component
<Image
  src="/assets/images/logo.png"
  alt="TalentOllie Logo"
  width={180}
  height={60}
  className="logo"
/>
```

#### Logo Usage Rules
1. **Minimum Size**: Never display smaller than 120px width
2. **Clear Space**: Maintain clear space equal to the icon height (40px) around the logo
3. **Backgrounds**: Works on both light and dark backgrounds
4. **Modifications**: Do not stretch, rotate, or alter colors

---

## 2. Color System

### Primary Colors
```css
/* Core Brand Colors */
--color-primary-1: #4567ed;    /* Primary Blue */
--color-primary-2: #7752e7;    /* Purple */
--color-primary-3: #b947d9;    /* Magenta */
--color-primary-4: #e748b1;    /* Pink */

/* Primary Variants */
--color-primary-1-a: #375ae3;  /* Darker Blue */

/* Primary Light Tints */
--color-primary-light-1: #e3effe;
--color-primary-light-1-a: #bcd1f1;
--color-primary-light-2: #e7defe;
--color-primary-light-3: #f7defe;
--color-primary-light-4: #ffe1f5;
```

### Neutral Colors
```css
/* Dark Colors */
--color-dark-1: #2f3749;
--color-dark-2: #384053;
--color-dark-3: #414a5e;
--color-dark-3a: #4e5a76;
--color-dark-4: #555960;

/* Gray Colors */
--color-gray-1: #6f7780;
--color-gray-2: #747f8c;
--color-gray-3: #8a95a2;

/* Light Gray Colors */
--color-gray-light-1: #f5f7fa;
--color-gray-light-2: #f7f9fc;
--color-gray-light-3: #cad0d7;
--color-gray-light-4: #d5d7d8;
--color-gray-light-5: #cccdcf;
--color-gray-light-6: #bbbdbf;

/* Backgrounds */
--color-white: #ffffff;
--color-black: #000000;
--color-secondary-1: #fbe3a1;
```

### Gradients
```css
/* Primary Gradient (Button/CTA) */
--gradient-primary-1: linear-gradient(
  90deg,
  #e748b1 0%,    /* Pink */
  #b947d9 33%,   /* Magenta */
  #7752e7 67%,   /* Purple */
  #4567ed 100%   /* Blue */
);

/* Alternative Primary Gradients */
--gradient-primary-1-a: linear-gradient(
  90deg,
  #ff68cc 0%,
  #dc5fff 33%,
  #a080ff 67%,
  #7f99ff 100%
);

--gradient-primary-1-b: linear-gradient(
  45deg,
  #e748b1 0%,
  #b947d9 33%,
  #7752e7 67%,
  #4567ed 100%
);

--gradient-primary-1-c: linear-gradient(
  0deg,
  #e748b1 0%,
  #b947d9 33%,
  #7752e7 67%,
  #4567ed 100%
);

/* Gray Gradients */
--gradient-gray-light-1: linear-gradient(0deg, #f5f5f5 0%, #ffffff 100%);
--gradient-gray-light-2: linear-gradient(0deg, #ffffff 0%, #f5f5f5 100%);

/* Alpha Gradients */
--gradient-dark-alpha-1: linear-gradient(
  90deg,
  rgba(47, 55, 73, 0) 0%,
  rgba(47, 55, 73, 0.7) 100%
);

--gradient-dark-alpha-2: linear-gradient(
  90deg,
  rgba(47, 55, 73, 0.7) 0%,
  rgba(47, 55, 73, 0) 100%
);
```

---

## 3. Light Mode vs Dark Mode

### Theme Philosophy
TalentOllie uses a sophisticated dual-theme system that maintains brand consistency while optimizing readability and reducing eye strain in different lighting conditions.

### Light Mode (Default)

#### Characteristics
- **Background**: Clean whites and subtle grays
- **Text**: Dark grays for optimal contrast
- **Accents**: Vibrant gradient colors that pop against light backgrounds
- **Shadows**: Subtle, multi-layered for depth

#### Color Palette
```css
/* Light Mode Base Colors */
:root {
  /* Backgrounds */
  --bg-primary: #ffffff;
  --bg-secondary: #f7f9fc;
  --bg-tertiary: #f5f7fa;
  
  /* Text Colors */
  --text-primary: #2f3749;    /* Main headings */
  --text-secondary: #555960;  /* Body text */
  --text-tertiary: #6f7780;   /* Muted text */
  
  /* Borders & Dividers */
  --border-primary: #e5e5e5;
  --border-secondary: #d5d7d8;
  
  /* Component Backgrounds */
  --card-bg: #ffffff;
  --input-bg: #ffffff;
  --nav-bg: rgba(255, 255, 255, 0.95);
}
```

### Dark Mode

#### Characteristics
- **Background**: Rich, deep blacks and grays
- **Text**: High-contrast whites with opacity variations
- **Accents**: Adjusted gradient colors for dark backgrounds
- **Shadows**: Minimal, using lighter colors for elevation

#### Color Palette
```css
/* Dark Mode Color Overrides */
.dark-mode {
  /* Adjusted Primary Colors (more vibrant for dark backgrounds) */
  --color-primary-1: #7f99ff;  /* Lighter blue */
  --color-primary-2: #a080ff;  /* Lighter purple */
  --color-primary-3: #dc5fff;  /* Lighter magenta */
  --color-primary-4: #ff68cc;  /* Lighter pink */
  
  /* Dark Backgrounds */
  --bg-primary: #0a0a0a;      /* Main background */
  --bg-secondary: #141414;    /* Secondary background */
  --bg-tertiary: #1a1a1a;     /* Tertiary background */
  
  /* Text Colors (using opacity for hierarchy) */
  --text-primary: rgba(255, 255, 255, 1);      /* Headings */
  --text-secondary: rgba(255, 255, 255, 0.9);  /* Body text */
  --text-tertiary: rgba(255, 255, 255, 0.7);   /* Muted text */
  
  /* Borders & Dividers */
  --border-primary: rgba(255, 255, 255, 0.1);
  --border-secondary: rgba(255, 255, 255, 0.05);
  
  /* Component Backgrounds */
  --card-bg: #141414;
  --input-bg: #1a1a1a;
  --nav-bg: rgba(16, 24, 40, 0.95);
}
```

### Theme Implementation

#### CSS Variables Approach
```css
/* Base setup */
:root {
  /* Define light mode as default */
}

/* Dark mode override */
[data-theme="dark"],
.dark-mode {
  /* Override variables */
}

/* Component that adapts to theme */
.card {
  background: var(--card-bg);
  color: var(--text-secondary);
  border: 1px solid var(--border-primary);
}
```

#### React Implementation
```jsx
// Theme Context
const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
});

// Theme Provider Component
const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  
  useEffect(() => {
    // Check user preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    setTheme(savedTheme || (prefersDark ? 'dark' : 'light'));
  }, []);
  
  useEffect(() => {
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', theme);
    document.body.classList.toggle('dark-mode', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Theme Toggle Component
const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  
  return (
    <button 
      onClick={toggleTheme}
      className="theme-toggle"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
};
```

### Component-Specific Adjustments

#### Navigation
```css
/* Light Mode */
.nav {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.05);
}

/* Dark Mode */
.dark-mode .nav {
  background: rgba(16, 24, 40, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.5);
}
```

#### Buttons
```css
/* Gradient button stays the same but shadow adjusts */
.btn-gradient {
  background-image: var(--gradient-primary-1);
  box-shadow: 0 4px 15px rgba(69, 103, 237, 0.25);
}

.dark-mode .btn-gradient {
  /* Slightly adjusted gradient for better visibility */
  background-image: linear-gradient(
    90deg,
    #ff68cc 0%,
    #dc5fff 33%,
    #a080ff 67%,
    #7f99ff 100%
  );
  box-shadow: 0 4px 15px rgba(127, 153, 255, 0.3);
}
```

#### Forms
```css
/* Light Mode */
.input {
  background: #ffffff;
  border: 1px solid rgba(52, 61, 85, 0.183);
  color: var(--text-primary);
}

/* Dark Mode */
.dark-mode .input {
  background: var(--bg-tertiary);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #ffffff;
}

.dark-mode .input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}
```

### Best Practices

1. **Contrast Ratios**:
   - Light mode: Minimum 4.5:1 for normal text, 3:1 for large text
   - Dark mode: Maintain same ratios with inverted colors

2. **Color Adjustments**:
   - Increase saturation by 10-20% in dark mode
   - Reduce opacity instead of using gray colors in dark mode

3. **Transitions**:
   ```css
   /* Smooth theme transitions */
   * {
     transition: background-color 0.3s ease, 
                 color 0.3s ease,
                 border-color 0.3s ease;
   }
   ```

4. **Images & Media**:
   ```css
   /* Slightly dim images in dark mode */
   .dark-mode img:not(.no-dim) {
     opacity: 0.9;
   }
   
   /* Invert icons if needed */
   .dark-mode .icon-invert {
     filter: invert(1);
   }
   ```

5. **Testing**:
   - Test with both themes at different times of day
   - Ensure no information is lost when switching themes
   - Verify gradient visibility on both backgrounds

---

## 4. Typography

### Font Families
```css
/* Import Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');

/* Font Stack */
--font-primary: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
--font-system: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

### Font Sizes & Line Heights
```css
/* Base Typography */
--font-size-base: 17px;
--line-height-base: 1.75;

/* Headings */
--font-size-h1: 68px;
--font-size-h2: 56px;
--font-size-h3: 42px;
--font-size-h4: 34px;
--font-size-h5: 24px;
--font-size-h6: 20px;

/* Special Sizes */
--font-size-hero: 68px;
--font-size-section-title: 56px;
--font-size-section-subtitle: 34px;
--font-size-section-caption: 14px;
--font-size-body-large: 19px;
--font-size-body: 17px;
--font-size-small: 14px;

/* Line Heights */
--line-height-heading: 1.25;
--line-height-heading-small: 1.3;
--line-height-body: 1.75;
--line-height-body-large: 1.736;
```

### Font Weights
```css
--font-weight-light: 300;
--font-weight-normal: 400;
--font-weight-medium: 500;
--font-weight-semibold: 600;
--font-weight-bold: 700;
--font-weight-extrabold: 800;
```

### Letter Spacing
```css
--letter-spacing-tight: -0.037em;
--letter-spacing-normal: normal;
--letter-spacing-wide: 0.1em;

/* Specific Elements */
--letter-spacing-heading: -0.02em;
--letter-spacing-caption: 0.03em;
```

---

## 5. Spacing & Layout

### Spacing Scale
```css
/* Base Unit: 8px */
--spacing-1: 8px;
--spacing-2: 16px;
--spacing-3: 24px;
--spacing-4: 32px;
--spacing-5: 40px;
--spacing-6: 48px;
--spacing-7: 56px;
--spacing-8: 64px;
--spacing-9: 80px;
--spacing-10: 96px;
--spacing-11: 112px;
--spacing-12: 128px;
--spacing-13: 140px;

/* Section Spacing */
--section-padding-y: 140px;
--section-padding-y-mobile: 120px;
--section-padding-y-small: 80px;
--section-padding-y-small-mobile: 60px;

/* Container */
--container-max-width: 1350px;
--container-padding-x: 15px;
--full-wrapper-margin-x: 30px;
```

### Border Radius
```css
--radius-none: 0;
--radius-sm: 4px;
--radius-default: 5px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-xl: 16px;
--radius-2xl: 24px;
--radius-3xl: 30px;
--radius-full: 9999px;

/* Component Specific */
--radius-button: 30px;
--radius-input: 30px;
--radius-card: 5px;
```

---

## 6. Components

### Buttons
```css
/* Button Base */
.btn {
  font-family: var(--font-primary);
  font-weight: 500;
  text-transform: none;
  letter-spacing: normal;
  border: none;
  cursor: pointer;
  display: inline-block;
  position: relative;
  transition: all 0.27s cubic-bezier(0, 0, 0.58, 1);
  overflow: hidden;
}

/* Button Sizes */
.btn-small {
  padding: 11px 22px;
  font-size: 16px;
  line-height: 1.2;
}

.btn-medium {
  padding: 16px 40px;
  font-size: 16px;
  line-height: 1.2;
}

.btn-large {
  padding: 21px 50px;
  font-size: 18px;
  line-height: 1;
}

/* Button Styles */
.btn-gradient {
  background-image: var(--gradient-primary-1);
  color: #ffffff;
  border-radius: var(--radius-button);
  box-shadow: 0 4px 15px 0 rgba(69, 103, 237, 0.25);
}

.btn-gradient:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px 0 rgba(69, 103, 237, 0.35);
}

.btn-border-gradient {
  background: transparent;
  color: var(--color-primary-1);
  border: 1px solid var(--color-primary-light-1-a);
  border-radius: var(--radius-button);
}

.btn-border-gradient:hover {
  background: var(--gradient-primary-1);
  color: #ffffff;
  border-color: transparent;
}

/* Button Animation */
.btn[data-btn-animate="y"] {
  overflow: hidden;
}

.btn-animate-y {
  display: block;
  position: relative;
  transition: transform 0.3s cubic-bezier(0, 0, 0.58, 1);
}

.btn:hover .btn-animate-y {
  transform: translateY(-100%);
}

.btn-animate-y-1,
.btn-animate-y-2 {
  display: block;
}

.btn-animate-y-2 {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
}
```

### Cards
```css
.card {
  background: #ffffff;
  border-radius: var(--radius-card);
  padding: 40px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  transition: all 0.3s cubic-bezier(0, 0, 0.58, 1);
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.12);
}

.card-gradient-border {
  position: relative;
  background: #ffffff;
  border-radius: var(--radius-card);
}

.card-gradient-border::before {
  content: '';
  position: absolute;
  inset: -2px;
  border-radius: var(--radius-card);
  background: var(--gradient-primary-1);
  z-index: -1;
}
```

### Navigation
```css
.nav-height {
  --menu-bar-height: 85px;
  --menu-bar-height-scrolled: 65px;
}

.nav-background {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.05);
}

.nav-scrolled {
  background: rgba(255, 255, 255, 0.98);
  box-shadow: 0 2px 30px rgba(0, 0, 0, 0.08);
}
```

---

## 7. Forms & Inputs

### Input Styles
```css
/* Input Base */
.input {
  width: 100%;
  font-family: var(--font-primary);
  font-size: 16px;
  font-weight: 400;
  background: transparent;
  border: 1px solid rgba(52, 61, 85, 0.183);
  transition: all 0.27s cubic-bezier(0, 0, 0.58, 1);
}

/* Input Sizes */
.input-md {
  height: 56px;
  padding: 0 24px;
}

.input-lg {
  height: 62px;
  padding: 0 28px;
}

/* Gradient Input Wrapper */
.input-grad-wrap {
  position: relative;
  display: block;
}

.input-grad-wrap::before {
  content: '';
  position: absolute;
  inset: -1px;
  border-radius: var(--radius-input);
  background: var(--gradient-primary-1);
  opacity: 0;
  transition: opacity 0.27s cubic-bezier(0, 0, 0.58, 1);
  pointer-events: none;
}

.input-grad {
  position: relative;
  background: #ffffff;
  border: 1px solid rgba(52, 61, 85, 0.183);
  border-radius: var(--radius-input);
  z-index: 1;
}

.input-grad:hover {
  border-color: rgba(52, 61, 85, 0.38);
}

.input-grad:focus {
  outline: none;
  border-color: transparent;
}

.input-grad-wrap:focus-within::before {
  opacity: 1;
}

/* Textarea */
textarea.input {
  min-height: 100px;
  padding: 16px 24px;
  resize: vertical;
}

/* Form Labels */
.form-group {
  margin-bottom: 24px;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-dark-3);
  margin-bottom: 8px;
}

/* Form Tips */
.form-tip {
  font-size: 14px;
  color: var(--color-gray-2);
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.form-tip i {
  flex-shrink: 0;
  margin-top: 2px;
  color: var(--color-primary-1);
}
```

### Select Dropdowns
```css
.select-wrap {
  position: relative;
}

.select-wrap::after {
  content: '▾';
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  color: var(--color-gray-2);
}

.select {
  appearance: none;
  -webkit-appearance: none;
  padding-right: 40px;
}
```

### Checkboxes & Radio Buttons
```css
.checkbox-wrap,
.radio-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
}

.checkbox-input,
.radio-input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
}

.checkbox-custom,
.radio-custom {
  width: 20px;
  height: 20px;
  border: 2px solid var(--color-gray-light-4);
  border-radius: 4px;
  margin-right: 12px;
  transition: all 0.2s ease;
  position: relative;
}

.radio-custom {
  border-radius: 50%;
}

.checkbox-input:checked + .checkbox-custom,
.radio-input:checked + .radio-custom {
  background: var(--gradient-primary-1);
  border-color: transparent;
}

.checkbox-custom::after {
  content: '✓';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-size: 14px;
  opacity: 0;
}

.checkbox-input:checked + .checkbox-custom::after {
  opacity: 1;
}
```

---

## 8. Effects & Animations

### Transitions
```css
/* Transition Timing Functions */
--transition-default: all 0.27s cubic-bezier(0, 0, 0.58, 1);
--ease-default: cubic-bezier(0, 0, 0.58, 1);
--ease-out-long: cubic-bezier(0, 0.5, 0, 1);
--ease-out-medium: cubic-bezier(0, 0.57, 0.55, 1);
--ease-out-short: cubic-bezier(0.15, 0.7, 0.78, 1);
--ease-elastic-1: cubic-bezier(0.68, -0.55, 0.27, 1.55);
--ease-elastic-2: cubic-bezier(0.68, -3, 0.27, 5);
```

### Shadows
```css
/* Shadow System */
--shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.06);
--shadow-md: 0 4px 15px rgba(0, 0, 0, 0.08);
--shadow-lg: 0 10px 30px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 20px 50px rgba(0, 0, 0, 0.12);
--shadow-2xl: 0 25px 60px rgba(0, 0, 0, 0.15);

/* Colored Shadows */
--shadow-primary: 0 4px 15px rgba(69, 103, 237, 0.25);
--shadow-primary-hover: 0 8px 25px rgba(69, 103, 237, 0.35);

/* Component Shadows */
--shadow-button: 0 4px 15px 0 rgba(69, 103, 237, 0.25);
--shadow-button-hover: 0 8px 25px 0 rgba(69, 103, 237, 0.35);
--shadow-card: 0 10px 30px rgba(0, 0, 0, 0.08);
--shadow-card-hover: 0 20px 50px rgba(0, 0, 0, 0.12);
```

### Hover Effects
```css
/* Link Hover Animation */
.link-hover-anim {
  position: relative;
  display: inline-block;
  overflow: hidden;
}

.link-strong {
  display: block;
  transition: transform 0.3s var(--ease-default);
}

.link-strong-unhovered {
  transform: translateY(0);
}

.link-strong-hovered {
  position: absolute;
  top: 100%;
  left: 0;
}

.link-hover-anim:hover .link-strong-unhovered {
  transform: translateY(-100%);
}

.link-hover-anim:hover .link-strong-hovered {
  transform: translateY(-100%);
}

/* Gradient Text */
.gradient-text {
  background: var(--gradient-primary-1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-fill-color: transparent;
}
```

### Animations
```css
/* Fade In */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Scale In */
@keyframes scaleIn {
  from {
    transform: scale(0.9);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

/* Slide Up */
@keyframes slideUp {
  from {
    transform: translateY(30px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

/* Float */
@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

/* Pulse */
@keyframes pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(69, 103, 237, 0.4);
  }
  70% {
    box-shadow: 0 0 0 20px rgba(69, 103, 237, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(69, 103, 237, 0);
  }
}
```

---

## 9. Implementation Examples

### Login Page Example
```jsx
// Login Page Component
const LoginPage = () => {
  return (
    <div className="min-h-screen bg-gradient-gray-light-1 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-primary-1 flex items-center justify-center">
              <div className="w-6 h-6 bg-white transform rotate-45"></div>
            </div>
            <h1 className="text-2xl font-semibold gradient-text">TalentOllie</h1>
          </div>
          <p className="text-gray-2">Welcome back! Please login to your account.</p>
        </div>

        {/* Login Card */}
        <div className="card">
          <form className="space-y-6">
            {/* Email Input */}
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <div className="input-grad-wrap round">
                <input
                  type="email"
                  id="email"
                  className="input-md input-grad round"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-grad-wrap round">
                <input
                  type="password"
                  id="password"
                  className="input-md input-grad round"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between">
              <label className="checkbox-wrap">
                <input type="checkbox" className="checkbox-input" />
                <span className="checkbox-custom"></span>
                <span className="text-sm">Remember me</span>
              </label>
              <a href="#" className="text-sm link-hover-anim gradient-text">
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-medium btn-gradient w-full"
              data-btn-animate="y"
            >
              <span className="btn-animate-y">
                <span className="btn-animate-y-1">Sign In</span>
                <span className="btn-animate-y-2">Sign In</span>
              </span>
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-light-3"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-3 bg-white text-gray-2">Or continue with</span>
            </div>
          </div>

          {/* Social Login */}
          <div className="space-y-3">
            <button className="btn btn-medium btn-border-gradient w-full">
              Continue with Google
            </button>
            <button className="btn btn-medium btn-border-gradient w-full">
              Continue with Microsoft
            </button>
          </div>
        </div>

        {/* Sign Up Link */}
        <p className="text-center mt-6 text-gray-2">
          Don't have an account?{' '}
          <a href="#" className="link-hover-anim gradient-text font-medium">
            Sign up for free
          </a>
        </p>
      </div>
    </div>
  );
};
```

### Dashboard Tab Navigation Example
```jsx
// Tab Navigation Component
const TabNavigation = ({ tabs, activeTab, onTabChange }) => {
  return (
    <div className="border-b border-gray-light-3">
      <nav className="flex space-x-8" aria-label="Tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              py-4 px-1 border-b-2 font-medium text-sm transition-all
              ${activeTab === tab.id
                ? 'border-primary-1 text-primary-1'
                : 'border-transparent text-gray-2 hover:text-gray-1 hover:border-gray-light-4'
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
};
```

### Metric Card Example
```jsx
// Metric Card Component
const MetricCard = ({ title, value, change, trend }) => {
  const isPositive = trend === 'up';
  
  return (
    <div className="card hover:shadow-card-hover transition-all">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-2 mb-1">{title}</p>
          <h3 className="text-3xl font-semibold">{value}</h3>
          <div className={`flex items-center mt-2 text-sm ${
            isPositive ? 'text-green-500' : 'text-red-500'
          }`}>
            <span className="mr-1">{isPositive ? '↑' : '↓'}</span>
            <span>{change}%</span>
            <span className="text-gray-2 ml-2">vs last month</span>
          </div>
        </div>
        <div className="w-12 h-12 rounded-lg bg-gradient-primary-1 opacity-10"></div>
      </div>
    </div>
  );
};
```

### Implementation Notes

1. **CSS-in-JS**: For React/Next.js applications, you can convert these CSS variables to JavaScript objects:
```js
const colors = {
  primary: {
    1: '#4567ed',
    2: '#7752e7',
    3: '#b947d9',
    4: '#e748b1',
  },
  // ... rest of colors
};
```

2. **Tailwind CSS**: If using Tailwind, extend your config:
```js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          1: '#4567ed',
          2: '#7752e7',
          3: '#b947d9',
          4: '#e748b1',
        },
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(90deg, #e748b1 0%, #b947d9 33%, #7752e7 67%, #4567ed 100%)',
      },
    },
  },
};
```

3. **Component Library**: Create a component library with these base styles:
```jsx
// Button.jsx
export const Button = ({ variant, size, children, ...props }) => {
  const baseClasses = 'font-medium transition-all duration-270 ease-custom rounded-button';
  const variants = {
    gradient: 'bg-gradient-primary text-white shadow-button hover:shadow-button-hover hover:-translate-y-0.5',
    border: 'border border-primary-light-1-a text-primary-1 hover:bg-gradient-primary hover:text-white',
  };
  const sizes = {
    small: 'px-5.5 py-2.75 text-base',
    medium: 'px-10 py-4 text-base',
    large: 'px-12.5 py-5.25 text-lg',
  };
  
  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]}`}
      {...props}
    >
      {children}
    </button>
  );
};
```

4. **Responsive Design**: Add responsive utilities:
```css
/* Mobile First Breakpoints */
@media (min-width: 640px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
@media (min-width: 1536px) { /* 2xl */ }
```

5. **Accessibility**: Always include:
- Focus states with visible outlines
- Proper color contrast ratios
- ARIA labels where needed
- Keyboard navigation support

This design system document provides everything needed to replicate the TalentOllie brand experience across any application. Use it as a single source of truth for all design decisions.

---

## 10. Technical Stack & Dependencies

### Package Dependencies

To recreate the TalentOllie UI, you'll need the following packages:

#### Core Framework
```json
{
  "next": "15.1.6",
  "react": "19.0.0",
  "react-dom": "19.0.0"
}
```

#### UI Components & Libraries
```json
{
  "@popperjs/core": "2.11.8",        // Tooltip positioning
  "bootstrap": "^5.1.3",             // CSS framework foundation
  "swiper": "^11.2.2",               // Modern touch slider
  "tippy.js": "^6.3.7",              // Tooltip library
  "react-photoswipe-gallery": "^3.0.1", // Image gallery
  "photoswipe": "^5.4.4"             // Gallery lightbox
}
```

#### Animation & Effects
```json
{
  "jarallax": "^2.2.1",              // Parallax scrolling
  "rellax": "^1.12.1",               // Lightweight parallax
  "wowjs": "^1.1.3",                 // Scroll animations
  "react-type-animation": "^3.2.0"   // Typewriter effects
}
```

#### Layout & Masonry
```json
{
  "isotope-layout": "^3.0.6",        // Masonry grid layouts
  "imagesloaded": "^5.0.0"           // Image loading detection
}
```

### CSS Dependencies

The project uses a comprehensive CSS architecture:

#### 1. Base Framework
- **Bootstrap 5.1.3**: Provides grid system, utilities, and component foundations
- Custom CSS variables system for theming

#### 2. Icon Libraries
- **Custom Icons** (`mi-*` prefix): Modern line icons
- **Icomoon** (`icon-*` prefix): Additional icon set
- **Font Awesome Brands**: Social media icons

#### 3. Component CSS Files
```css
/* Required CSS imports in order */
@import 'bootstrap.min.css';
@import 'style.css';              /* Main custom styles */
@import 'magnific-popup.css';     /* Lightbox styles */
@import 'owl.carousel.css';       /* Carousel styles */
@import 'splitting.css';          /* Text animations */
@import 'YTPlayer.css';           /* Video player */
@import 'vertical-rhythm.min.css'; /* Spacing system */
```

#### 4. Theme Files
Multiple theme variations are available:
- `demo-gradient.css` - Main gradient theme
- `demo-main.css` - Classic theme
- `demo-bold.css` - Bold typography theme
- `demo-modern.css` - Modern minimal theme
- And more...

#### 5. Dark Mode Support
- `talentolie-dark-mode.css` - Dark mode overrides
- CSS variable-based theming system

### Font Dependencies

Google Fonts configuration:
```html
<!-- Primary Font -->
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet">

<!-- Supporting Fonts -->
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Installation Guide

#### 1. Create Next.js Project
```bash
npx create-next-app@latest my-app
cd my-app
```

#### 2. Install Dependencies
```bash
npm install @popperjs/core@2.11.8 bootstrap@5.1.3 imagesloaded@5.0.0 isotope-layout@3.0.6 jarallax@2.2.1 photoswipe@5.4.4 react-photoswipe-gallery@3.0.1 react-type-animation@3.2.0 rellax@1.12.1 swiper@11.2.2 tippy.js@6.3.7 wowjs@1.1.3
```

#### 3. CSS Setup
Create a `styles` directory in your project and add:
- Copy all CSS files from the template
- Ensure proper import order in your global CSS file
- Set up CSS variables in `:root`

#### 4. Font Setup
Add to your `app/layout.js`:
```jsx
import { Plus_Jakarta_Sans, DM_Sans, Inter } from 'next/font/google'

const plusJakarta = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-primary'
})

const dmSans = DM_Sans({ 
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-secondary'
})
```

### File Structure

```
/public
  /assets
    /css
      - bootstrap.min.css
      - style.css
      - style-responsive.css
      - talentolie-dark-mode.css
      - [theme files]
      - [plugin css files]
    /images
      - [logos]
      - [backgrounds]
      - [ui elements]
    /webfonts
      - icons.woff
      - icomoon/
      - font-awesome-brands/
/components
  /common
  /headers
  /footers
  /home
/styles
  - globals.css
  - [custom overrides]
```

### Implementation Tips

1. **CSS Variable Usage**
   - All colors should reference CSS variables
   - Use variables for spacing, fonts, and shadows
   - This enables easy theming and dark mode

2. **Component Architecture**
   - Create reusable components for buttons, cards, inputs
   - Use CSS modules or styled-components for component styles
   - Maintain consistent naming conventions

3. **Animation Performance**
   - Use CSS transforms for animations
   - Leverage GPU acceleration with `will-change`
   - Implement intersection observer for scroll animations

4. **Responsive Design**
   - Mobile-first approach
   - Use Bootstrap's grid system as foundation
   - Custom breakpoints: 576px, 768px, 992px, 1200px, 1400px

5. **Dark Mode Implementation**
   - Use CSS variables that can be overridden
   - Add `.dark-mode` class to body
   - Store preference in localStorage

### Browser Support

The design system is optimized for:
- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile Safari iOS 12+
- Chrome Android

### Performance Optimization

1. **CSS Loading**
   - Critical CSS inline
   - Lazy load theme variations
   - Minify all CSS files

2. **Font Loading**
   - Use `font-display: swap`
   - Preload primary fonts
   - Subset fonts to used characters

3. **Image Optimization**
   - Use Next.js Image component
   - Implement lazy loading
   - Serve WebP format with fallbacks

This comprehensive technical documentation provides all the necessary information to recreate the TalentOllie UI system in any project.