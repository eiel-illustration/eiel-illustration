# eiel Illustration - Website Specification

## 1. Project Overview

**Project Name:** eiel - Ilustración Emotiva  
**Project Type:** Single-page portfolio website  
**Core Functionality:** Professional portfolio for Alba, an illustrator specializing in live art for weddings and events, custom drawings, and newborn illustrations  
**Target Users:** Couples planning weddings, event organizers, families seeking personalized artwork, businesses needing branding

---

## 2. UI/UX Specification

### Layout Structure

**Page Sections (Single Page with Smooth Scroll):**
1. **Header/Navigation** - Fixed top navigation with logo and menu
2. **Hero Section** - Full viewport intro with animated text and CTA
3. **About Me** - Personal story with portrait images
4. **Services** - Three main services (Live Art, Custom Drawings, Newborn Art)
5. **Gallery** - Masonry-style image gallery
6. **Brand Work** - Logo and branding proposals section
7. **Contact** - Contact form and information
8. **Footer** - Social links and copyright

**Responsive Breakpoints:**
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Visual Design

**Color Palette:**
- Primary: `#2D3436` (Charcoal - text and headings)
- Secondary: `#DFE6E9` (Light gray - backgrounds)
- Accent 1: `#E17055` (Terracotta - warm accent, buttons)
- Accent 2: `#FDCB6E` (Warm yellow - highlights)
- Background: `#FFFAF5` (Warm white - main background)
- Soft: `#FFF5EE` (Seashell - secondary backgrounds)

**Typography:**
- Headings: 'Playfair Display', serif (elegant, artistic)
- Body: 'Nunito', sans-serif (warm, readable)
- Accent: 'Caveat', cursive (hand-drawn feel for signatures)

**Font Sizes:**
- H1: 4rem (64px) - Hero headline
- H2: 2.5rem (40px) - Section titles
- H3: 1.5rem (24px) - Subsection titles
- Body: 1rem (16px)
- Small: 0.875rem (14px)

**Spacing System:**
- Section padding: 100px vertical, 5% horizontal
- Card padding: 30px
- Element gap: 20px
- Container max-width: 1200px

**Visual Effects:**
- Soft box shadows: `0 10px 40px rgba(0,0,0,0.08)`
- Border radius: 20px for cards, 50px for buttons
- Subtle parallax on hero section
- Smooth fade-in animations on scroll
- Hover scale effects: 1.02 on cards, 1.05 on buttons

### Components

**Navigation:**
- Logo (text-based "eiel" in Caveat font)
- Menu items: Inicio, Sobre Mí, Servicios, Galería, Marca, Contacto
- Language switcher (ES/DE/EN)
- Mobile hamburger menu

**Hero Section:**
- Large headline with typing animation
- Subtitle describing Alba's mission
- CTA button "Descubre mi arte"
- Background with subtle organic shapes

**About Section:**
- Two-column layout (text + image)
- Three portrait images in artistic arrangement
- Personal story text
- Location info (Barcelona → Stuttgart)

**Services Cards:**
- Three cards in a row (responsive grid)
- Icon for each service
- Service title and description
- Price range indicator
- "Más información" button

**Gallery:**
- Masonry grid layout
- Lightbox on click
- Category filter buttons
- Lazy loading images

**Brand Section:**
- Carousel or grid of logo proposals
- Before/after style presentation
- Client testimonials

**Contact Form:**
- Name, Email, Service type dropdown
- Event date picker
- Message textarea
- Submit button with loading state

**Footer:**
- Social media icons (Instagram, Pinterest)
- Email contact
- Copyright text

---

## 3. Functionality Specification

### Core Features

**Multi-language Support:**
- Spanish (default)
- German
- English
- Language stored in localStorage
- Smooth text transition on language change

**Smooth Scrolling:**
- Anchor links with smooth scroll behavior
- Active section highlighting in navigation

**Gallery Lightbox:**
- Full-screen image view
- Navigation arrows
- Close button
- Keyboard navigation (ESC, arrows)

**Form Handling:**
- Client-side validation
- Email format validation
- Required field checks
- Success/error message display

**Animations:**
- Intersection Observer for scroll animations
- Staggered reveal for grid items
- Hero text typing effect
- Parallax on hero background

### User Interactions

- Click navigation → smooth scroll to section
- Click language flag → switch all content
- Hover on service card → subtle lift effect
- Click gallery image → open lightbox
- Submit form → show success message
- Scroll page → navigation background appears

### Edge Cases

- Images fail to load → show placeholder
- Form submitted with invalid data → show specific error
- JavaScript disabled → basic functionality works
- Very long content → proper overflow handling

---

## 4. Acceptance Criteria

### Visual Checkpoints
- [ ] Header is fixed and readable on scroll
- [ ] Hero section fills viewport with animated text
- [ ] About section shows Alba's story with three images
- [ ] Services display three distinct offerings
- [ ] Gallery shows images in masonry layout
- [ ] Brand section displays logo proposals
- [ ] Contact form is functional with validation
- [ ] Language switching changes all text
- [ ] All animations are smooth (60fps)
- [ ] Responsive on mobile, tablet, desktop

### Functional Checkpoints
- [ ] Navigation links scroll to correct sections
- [ ] Language preference persists on reload
- [ ] Gallery lightbox opens and navigates correctly
- [ ] Form validates all required fields
- [ ] Form shows appropriate error/success messages
- [ ] No console errors on page load
- [ ] All images load correctly

---

## 5. Technical Implementation

**File Structure:**
```
eiel-illustration.github.io/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styles
├── js/
│   └── main.js         # All JavaScript
├── img/                # All images (already exist)
└── SPEC.md            # This specification
```

**External Resources:**
- Google Fonts: Playfair Display, Nunito, Caveat
- Font Awesome 6 (for icons)
- No external JS frameworks required
