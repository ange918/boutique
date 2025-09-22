# Replit.md

## Overview

Boutique Glam is a French e-commerce website for women's fashion accessories, specializing in wigs, handbags, and clothing. The project is built as a pure client-side web application using HTML5, CSS3, and vanilla JavaScript with email-based order processing. It features a responsive design with a modern, minimalist aesthetic using a rose powder and beige color palette inspired by contemporary fashion brands like Blocks Store.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Technology Stack**: Pure HTML5, CSS3, and vanilla JavaScript (no frameworks)
- **File Structure**: Three-file architecture (index.html, style.css, script.js)
- **Design Pattern**: Single-page application (SPA) with client-side state management
- **Styling Approach**: Custom CSS with CSS variables for theming and responsive design
- **Typography**: Inter font family from Google Fonts for modern, clean readability
- **Responsive Design**: Mobile-first approach with 3-column desktop → 1-column mobile grid

### State Management
- **Global State**: JavaScript object-based state management for cart and product data
- **Data Storage**: In-memory storage during session (no persistence across browser sessions)
- **Product Catalog**: Hardcoded product array with categories for wigs, bags, and clothing

### UI/UX Design
- **Color Scheme**: Rose powder and beige palette with neutral accents for feminine, elegant branding
- **Layout**: Container-based responsive grid system
- **Navigation**: Header navigation with mobile hamburger menu
- **Interactive Elements**: Shopping cart functionality with item count display

### Order Processing
- **Method**: Email-based order system using mailto: protocol
- **Configuration**: Admin email address configurable in script.js (ADMIN_EMAIL constant)
- **Workflow**: Client-side cart compilation, order modal form, and automatic email generation
- **Setup Required**: User must replace 'admin@example.com' with real email address

### Responsive Design
- **Approach**: Mobile-first responsive design with CSS media queries
- **Breakpoints**: Adaptive layout for mobile, tablet, and desktop viewports
- **Mobile Features**: Collapsible navigation menu and touch-friendly interactions

## Recent Changes

### September 22, 2025
- Created complete three-file e-commerce website implementation
- Implemented responsive design with rose powder/beige color palette
- Added functional shopping cart with localStorage persistence
- Created email-based order system with modal form
- Fixed mobile navigation CSS for proper toggle functionality
- Added clear documentation for email configuration
- Set up Python HTTP server workflow for testing

## External Dependencies

### Fonts and Styling
- **Google Fonts**: Inter font family (weights 300, 400, 500, 600) for consistent typography
- **Font Loading**: Preconnect optimization for faster font loading

### Email Integration
- **Order Processing**: Client-side email generation using mailto: protocol
- **Admin Notifications**: Configurable admin email address for receiving orders
- **Configuration**: ADMIN_EMAIL constant in script.js must be updated

### Browser APIs
- **Local Storage**: Cart persistence across browser sessions
- **DOM Manipulation**: Native JavaScript for dynamic content updates
- **Event Handling**: Standard browser events for user interactions

### Development Dependencies
- **No Build Tools**: Direct HTML/CSS/JS without bundlers or preprocessors
- **No Framework Dependencies**: Vanilla JavaScript implementation for minimal overhead
- **Static Hosting**: Designed for simple static file hosting without server requirements
- **Development Server**: Python HTTP server on port 5000 for local testing