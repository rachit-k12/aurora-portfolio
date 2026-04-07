# Aurora Portfolio

Modern, minimal portfolio website with glassmorphism and morphing aurora gradient effects.

## Features

- **Aurora Background:** Animated morphing gradients that create a dynamic, fluid background
- **Glassmorphism:** Frosted glass effect on all cards with backdrop blur
- **3D Tilt Effect:** Interactive cards that tilt based on mouse position
- **Smooth Animations:** Fade-in scroll animations and parallax effects
- **Cursor Trail:** Gradient follows cursor movement
- **Responsive Design:** Works on all screen sizes
- **Modern Stack:** Pure HTML, CSS, and vanilla JavaScript (no dependencies)

## Tech Stack

- HTML5
- CSS3 (Custom Properties, Grid, Flexbox, Animations)
- Vanilla JavaScript (ES6+)
- No frameworks, no dependencies

## Effects Used

1. **Morphing Gradients:** Three independent aurora gradients that morph shape and position
2. **Glassmorphism:** `backdrop-filter: blur()` with semi-transparent backgrounds
3. **3D Perspective Tilt:** Mouse-tracking 3D rotation on work cards
4. **Parallax Scroll:** Background elements move at different speeds
5. **Dynamic Color Shifting:** Hero name gradient cycles through hue spectrum
6. **Intersection Observer:** Cards fade in as you scroll to them

## Quick Start

1. Open `index.html` in any modern browser
2. No build process required
3. No dependencies to install

## Customization

- Edit content in `index.html`
- Modify colors in `:root` CSS variables in `style.css`
- Adjust animation speeds in `@keyframes morph`

## Browser Support

Works in all modern browsers that support:
- CSS Custom Properties
- backdrop-filter
- CSS Grid
- IntersectionObserver API

Built with love by Rachit Kumar.
