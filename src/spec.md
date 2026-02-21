# Maxview Consult Uganda - IT Tech Consulting Website

## Current State
- Empty project, no existing codebase

## Requested Changes (Diff)

### Add
- **Multi-page responsive website** with the following pages:
  - Home (with hero slider, vendor logo slider, customer testimonials, service highlights)
  - About Us
  - Services (showcasing IT Consulting, ISO Training, QSE, Oil & Gas Software, Cyber Security)
  - Projects
  - Gallery (tabbed image gallery with 5 categories)
  - Contact Us (with contact form, Google Maps integration)

- **Brand Identity**:
  - Primary color: #CC0099 (magenta)
  - Secondary colors: #FFFFFF (white) and #000000 (black)
  - Maxview Consult Uganda logo at the top above the main navigation

- **Home Page Features**:
  - Dynamic image slider with 3+ images and editable text overlays
  - Vendor partner logo slider featuring: HPE, Cisco, VMware, Sophos, Fortinet, Motadata, Dell, Lenovo, Ruijie, Fanvil, Yeaster, Zycoo, Microsoft
  - Customer showcase section highlighting: Windle International Uganda, Human Resources Managers Association Uganda, Technology Associates
  - Service highlights with icons/images

- **Gallery Page**:
  - 5 tabbed categories: QSE, ISO Training, IT Consulting, Cyber Security, Oil & Gas
  - Up to 6 unique images per tab

- **Contact Page**:
  - Contact form with fields: Name, Phone Number, Email, Country, Subject, Message
  - Google Maps embed with pin location for Maxview Consult Uganda
  - Contact information display

- **Global Features**:
  - Language translator (multi-language support)
  - Online chat support widget
  - SEO meta tags and content optimization
  - Responsive design for all devices

- **Footer**:
  - 3-line about us section
  - Short menu list
  - Contact information (address, phone, email, website)

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan

1. **Backend Setup**:
   - Contact form submission API endpoint
   - Data storage for contact inquiries

2. **Asset Generation**:
   - Maxview Consult Uganda logo (magenta and black theme)
   - Hero slider images (3 images: IT consulting, technology solutions, business consulting themes)
   - Vendor partner logos (13 logos)
   - Service category images (5 services)
   - Gallery images (30 images total: 6 per category × 5 categories)
   - Service icons/illustrations

3. **Frontend Implementation**:
   - React routing for multi-page navigation
   - Responsive layout with Tailwind CSS using brand colors
   - Header with logo and navigation menu
   - Home page:
     - Hero slider component with text overlays
     - Services section with cards
     - Vendor logo slider (auto-rotating carousel)
     - Customer showcase section
   - About Us page with company information
   - Services page with detailed service descriptions
   - Projects page showcasing work
   - Gallery page with tabbed interface
   - Contact page:
     - Form component with validation
     - Google Maps iframe integration
     - Contact details display
   - Footer component
   - Language translator integration (Google Translate widget or similar)
   - Live chat widget (Tawk.to or similar)
   - SEO meta tags in HTML head

4. **Styling**:
   - Custom Tailwind configuration with brand colors
   - Responsive breakpoints for mobile, tablet, desktop
   - Animations and transitions for sliders and interactions

5. **SEO Optimization**:
   - Meta descriptions, keywords, Open Graph tags
   - Semantic HTML structure
   - Alt text for all images

## UX Notes
- Clean, professional design suitable for B2B IT consulting
- Easy navigation with clear CTAs
- Mobile-first responsive approach
- Fast loading times with optimized images
- Accessible color contrast (magenta #CC0099 with white/black)
- Intuitive tabbed gallery interface
- Prominent contact options on every page
- Trust signals via customer logos and testimonials
- Multi-language support for international reach
