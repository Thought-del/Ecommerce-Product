# 👟 E-commerce Product Page - Fall Limited Edition Sneakers

![Desktop preview](design/desktop-preview.jpg)
![Mobile preview](design/mobile-design.jpg)

An interactive product page featuring an image gallery, shopping cart, responsive design, and **dark theme support**.  
This project was built to practice **JavaScript logic**, **modular architecture**, and **user interactions**.

[🔗 Live Demo](https://thought-del.github.io/Ecommerce-Product/) | [📄 Frontend Mentor Challenge](https://www.frontendmentor.io/challenges/ecommerce-product-page-UPsZ9MJp6)

---

## ✨ Features

- ✅ **Interactive gallery** — switch photos via thumbnails and arrow buttons
- ✅ **Lightbox** — full-screen image viewing with navigation
- ✅ **Shopping cart** — add/remove items, calculate total
- ✅ **Product counter** — increase/decrease quantity before adding
- ✅ **Mobile menu** — hamburger with overlay, close on outside click
- ✅ **Keyboard navigation** — Escape, left/right arrows
- ✅ **Accessibility** — ARIA attributes, focus management
- ✅ **Responsive design** — mobile-first approach with desktop layout
- ✅ **Dark theme** — automatic, based on `prefers-color-scheme`
- ✅ **Cart persistence** — localStorage (optional)
- ✅ **Modular JavaScript** — clean architecture with separation of concerns

---

## 🛠 Technologies

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic markup, ARIA |
| **CSS3** | Flexbox, Grid, variables, `clamp()`, media queries for themes |
| **JavaScript (ES6)** | Modules, events, localStorage |
| **Google Fonts** | Kumbh Sans (400, 700) |

---

## 🧩 Project Structure

```
ecommerce-product-page/
├── index.html
├── css/
│   ├── main.css              # Main stylesheet
│   ├── variables.css         # Colors, fonts, spacing
│   ├── reset.css             # CSS reset
│   ├── typography.css        # Fonts, headings
│   ├── layout.css            # Grid, containers
│   ├── components/
│   │   ├── content.css       # Product card
│   │   ├── menu.css          # Mobile menu
│   │   ├── cart.css          # Shopping cart
│   │   └── lightbox.css      # Lightbox modal
│   ├── themes/
│   │   ├── light.css          # Light theme (default)
│   │   └── dark.css           # Dark theme (via @media)
│   └── responsive/
│       └── desktop.css        # Desktop styles
├── js/
│   ├── main.js               # Initialization
│   ├── constants.js          # Selectors
│   ├── menu.js               # Menu logic
│   ├── gallery.js            # Gallery and thumbnails
│   ├── lightbox.js           # Lightbox
│   ├── buttons.js            # Counter and buttons
│   └── cart.js               # Cart and localStorage
├── assets/
│   └── images/               # Product images, icons
└── README.md
```

---

## 🎨 Color Schemes

### Light Theme (default)
```css
--color-primary-orange: hsl(26, 100%, 55%);
--color-primary-pale-orange: hsl(25, 100%, 94%);
--color-text-very-dark-blue: hsl(220, 13%, 13%);
--color-text-dark-grayish-blue: hsl(219, 9%, 45%);
--color-text-grayish-blue: hsl(220, 14%, 75%);
--color-text-light-grayish-blue: hsl(223, 64%, 98%);
```

### Dark Theme (automatic)
```css
/* Activates with prefers-color-scheme: dark */
--bg-body: hsl(0, 0%, 8%);
--bg-card: hsl(0, 0%, 12%);
--text-primary: hsl(0, 0%, 95%);
--text-secondary: hsl(0, 0%, 75%);
--border-light: hsl(0, 0%, 25%);
--img-brightness: 0.9;
```

---

## 🧠 JavaScript Architecture

### Modules:
- **`menu.js`** — open/close mobile menu, outside click, Escape key
- **`gallery.js`** — switch main image, thumbnails, arrows
- **`lightbox.js`** — full-screen mode, sync with gallery
- **`buttons.js`** — product counter, add to cart
- **`cart.js`** — display cart, remove items, localStorage
- **`constants.js`** — single source of truth for all selectors

### Key Functions:

```javascript
// Gallery
toggleThumbnails()      // switch via thumbnails
nextImage() / prevImage() // arrows and keyboard

// Lightbox
showLightbox() / hideLightbox()
nextLightboxImage() / prevLightboxImage()

// Cart
addToCart()              // add product
productCounter()         // increment/decrement
saveCartToLocalStorage() // persist cart
loadCartFromLocalStorage() // restore cart
```

---

## 📱 Responsive Design

| Device | Width | Layout |
|--------|-------|--------|
| Mobile | < 64em | Full-width gallery, counter below price |
| Desktop | ≥ 64em | Two columns, thumbnails below image, lightbox |

Dark theme automatically adapts to system preferences.

---

## ⌨️ Keyboard Navigation

| Key | Action |
|-----|--------|
| `Escape` | Close menu / lightbox |
| `→` | Next image (gallery/lightbox) |
| `←` | Previous image |
| `Tab` | Navigate through interactive elements |

---

## 💾 LocalStorage

Cart data persists across page reloads:

```javascript
// Save
localStorage.setItem('cartCount', count);
localStorage.setItem('cartTotal', total);

// Load
const savedCount = localStorage.getItem('cartCount');
const savedTotal = localStorage.getItem('cartTotal');
```

---

## 🌙 Dark Theme

Implemented using the `@media (prefers-color-scheme: dark)` media query.  
No manual toggle needed — it automatically matches the user's system preferences.

```css
@media (prefers-color-scheme: dark) {
    :root {
        /* dark theme variables */
    }
}
```

---

## 🧪 Testing

- [x] Chrome, Firefox, Safari
- [x] Mobile devices (Android, iOS)
- [x] Keyboard navigation
- [x] Screen readers (NVDA, VoiceOver)
- [x] Light and dark themes
- [x] Various screen resolutions
- [x] Cart persistence after reload

---

## 💬 Contact

- GitHub: [@Thought-del](https://github.com/Thought-del)
- Frontend Mentor: [@Thought-del](https://www.frontendmentor.io/profile/Thought-del)

---

**⭐ If you like this project — please give it a star!**