---

### 📄 File 3: `3_DESIGN_SYSTEM.md`
```markdown
# DESIGN SYSTEM TOKENS & VISUAL INTERACTION SPECIFICATION
**Aesthetic Core:** Swiss-Modernism / Neo-Minimalism (Asymmetric typography scaling, zero image bloat, 1px lines, grid focus)

---

## 1. Tailwind UI Design Tokens

Extend your `tailwind.config.js` file using these exact hex variables to govern system styling:

```javascript
theme: {
  extend: {
    fontFamily: {
      sans: ['var(--font-geist-sans)', 'Inter', 'sans-serif'],
      mono: ['var(--font-geist-mono)', 'monospace'],
    },
    colors: {
      canvas: {
        primary: '#FFFFFF',      // Pure Stark White background layers
        secondary: '#F4F4F5',    // Off-white surface structures & boundaries
      },
      ink: {
        primary: '#09090B',      // Carbon Black high-contrast readable copy
        secondary: '#71717A',    // Subdued gray for denominators (e.g., / 1552)
      },
      accent: {
        interactive: '#2563EB',  // Electric Cobalt Blue for CTAs, active mic inputs
        prediction: '#EA580C',   // Deep Orange reserved strictly for high-yield hooks
      }
    }
  }
}