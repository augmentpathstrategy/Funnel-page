# AugmentPath Website - Sections & Data Documentation

## Overview
This document provides a comprehensive breakdown of all sections in the AugmentPath website, including what data is used, displayed, and how each section functions.

---

## Table of Contents
1. [Navigation & Layout](#navigation--layout)
2. [Home Page Sections](#home-page-sections)
3. [Legal Pages](#legal-pages)
4. [UI Components](#ui-components)
5. [Services & Integrations](#services--integrations)
6. [Data Types](#data-types)

---

## Navigation & Layout

### Navbar (`src/components/ui/Navbar.tsx`)
**Purpose:** Fixed navigation header with scroll detection and mobile menu

**Data/Content:**
- Logo: `/Logo.png` (16x16 image)
- Brand Name: "AugmentPath Strategy" (Audiowide font)
- Navigation Links:
  - Features (#features)
  - Demo (#demo)
  - Pricing (#pricing)
  - About (#about)
- CTA Button: "Contact Us" → scrolls to #contact
- Mobile menu toggle (hamburger icon)

**Features:**
- Scroll detection (background blur on scroll)
- Smooth scroll to sections
- Mobile responsive menu
- Navigation context for page switching

---

### Footer (`src/components/ui/Footer.tsx`)
**Purpose:** Site footer with links, subscription, and company info

**Data/Content:**
- **Brand Section:**
  - Logo (SVG custom design)
  - Brand name: "AugmentPath Strategy"
  - Tagline: "The automated nervous system for high-growth agencies..."
  
- **Social Links:**
  - Twitter
  - LinkedIn
  - GitHub
  - Instagram

- **Product Links:**
  - Features
  - Pricing
  - Integrations
  - Changelog
  - API Docs

- **Company Links:**
  - About Us
  - Careers
  - Blog
  - Contact
  - Partners

- **Legal Links:**
  - Privacy Policy (navigates to privacy page)
  - Terms of Service (navigates to terms page)
  - Cookie Policy (navigates to cookies page)
  - Security
  - DPA

- **Subscription Section:**
  - Email input field
  - Subscribe button
  - System status indicator: "All systems operational" (green pulse)

- **Footer Bottom:**
  - Copyright: "© 2024 AugmentPath Inc. All rights reserved."
  - Sitemap link
  - Accessibility link

---

## Home Page Sections

### 1. Hero Section (`src/components/sections/Hero.tsx`)
**Purpose:** Main landing section with headline, CTA, and floating elements

**Data/Content:**
- **Badge:** "New: SMS Fallback 2.0" (with animated green pulse)
- **Headline:** "Never miss a lead again."
- **Subheadline:** "The automated safety net for your agency. We turn missed calls and messages into active conversations on WhatsApp, Facebook, Instagram, and SMS instantly."
- **CTA Buttons:**
  - Primary: "Start Automating" (with arrow icon)
  - Secondary: "View Live Demo"
  - Both scroll to #demo section

**Floating 3D Elements (with parallax):**
1. **Left - New Lead Card:**
   - Icon: MessageSquare (green)
   - Status: "New Lead"
   - Action: "Auto-reply sent"
   - Border: Green left border

2. **Right - Missed Call Card:**
   - Icon: PhoneMissed (red)
   - Status: "Missed Call"
   - Action: "SMS Callback triggered"
   - Border: Red left border

3. **Top Right - Calendar Card:**
   - Icon: Calendar (blue)
   - Integration: "Google Calendar"
   - Action: "Meeting Booked"
   - Border: Blue left border

4. **Bottom Left - Revenue Card:**
   - Icon: DollarSign (yellow)
   - Integration: "Stripe"
   - Action: "Payment Received"
   - Border: Yellow left border

**Visual Effects:**
- Spotlight image background
- Parallax scrolling on all floating elements
- Rotation animations
- Vertical floating animations

---

### 2. Workflow Demo Section (`src/components/sections/WorkflowDemo.tsx`)
**Purpose:** Animated step-by-step visualization of the automated workflow

**Data/Content:**
- **Section Header:**
  - Title: "From Missed Call to Booked Meeting"
  - Subtitle: "See how our automated flow captures opportunities that usually slip through the cracks."

**Workflow Steps (4 steps, auto-cycling every 3.5s):**

1. **Step 01 - Lead Calls (Missed)**
   - Icon: PhoneMissed (red)
   - Content: "Incoming Call..."
   - Subtext: "(555) 012-3456"

2. **Step 02 - Instant SMS Fallback**
   - Icon: MessageSquare (green)
   - Content: "Sorry I missed you! Were you looking for a quote?"
   - Subtext: "Auto-sent in 2s"

3. **Step 03 - Lead Responds**
   - Icon: User (blue)
   - Content: "Yes, I need pricing for a new website."
   - Subtext: "Captured instantly"

4. **Step 04 - AI Concierge**
   - Icon: Bot (purple)
   - Content: "I can help with that. What is your estimated budget?"
   - Subtext: "Conversation started"

**Visual Effects:**
- Animated beam connectors between steps
- Active step highlighting
- Glow effects
- Sparkles icon on active step
- Responsive: Vertical flow (mobile), Horizontal flow (desktop)

---

### 3. ROI Calculator Section (`src/components/sections/RoiCalculator.tsx`)
**Purpose:** Interactive calculator showing potential revenue loss

**Data/Content:**
- **Section Header:**
  - Badge: "The Cost of Silence" (red, AlertTriangle icon)
  - Title: "How much is a missed lead costing you?"
  - Description: "Industry data shows that 62% of calls to small agencies go unanswered. Without an automated safety net, you're not just missing calls—you're handing cash to your competitors."

- **Statistics Cards:**
  - **Avg. Missed Call Rate:** 62%
  - **Lead Decay Time:** 5 min

**Interactive Calculator (3 sliders):**
1. **Monthly Leads Slider:**
   - Range: 10-500
   - Step: 10
   - Default: 50

2. **Average Client Value Slider:**
   - Range: $100-$10,000
   - Step: $100
   - Default: $1,500

3. **Missed Opportunity Rate Slider:**
   - Range: 5%-80%
   - Step: 5%
   - Default: 30%
   - Labels: "Optimistic (5%)", "Average (30%)", "Crisis (80%)"

**Calculated Output:**
- **Potential Annual Revenue Lost:** Dynamically calculated
- Formula: `(leadsPerMonth × missedRate% × dealValue) × 12`
- Displayed with TrendingDown icon and red styling
- Animated on value change
- Example: With defaults = $270,000/year

**Visual Effects:**
- Glow effect around calculator card
- Animated result display
- Real-time calculation updates

---

### 4. Features Section (`src/components/sections/Features.tsx`)
**Purpose:** Grid of core product features with interactive cards

**Data/Content:**
- **Section Header:**
  - Badge: "Core Capabilities" (with blue pulse dot)
  - Title: "Built for growth-obsessed agencies."
  - Description: "Stop leaking revenue. Our suite of tools ensures every interaction is captured, tracked, and converted automatically."

**Features Grid (6 features, 3 columns):**

1. **AI-Powered Lead Qualification**
   - Icon: Zap (blue)
   - Description: "Automatically qualify and score leads based on custom criteria. Let AI handle the heavy lifting so you focus on closing deals."

2. **Missed Call Text Back**
   - Icon: Phone (green)
   - Description: "Automatically text callers back the moment you miss a call. Save 70% of leads that would otherwise go to a competitor."

3. **24/7 Availability**
   - Icon: Clock (purple)
   - Description: "Your AI agent works while you sleep. Qualify leads and book appointments around the clock."

4. **Instant Response**
   - Icon: Zap (yellow)
   - Description: "Response time matters. Engage leads within 5 seconds of their inquiry to maximize conversion rates."

5. **Universal Integration**
   - Icon: Globe (cyan)
   - Description: "Connects seamlessly with your existing CRM, Calendar, and Marketing tools."

6. **Enterprise Security**
   - Icon: ShieldCheck (red)
   - Description: "Bank-grade encryption ensures your client data is safe, secure, and compliant."

**Visual Effects:**
- Spotlight hover effect (follows mouse)
- Grid pattern overlay on hover
- Scale and color transitions
- Staggered entrance animations (0.1s delay per card)

---

### 5. Ecosystem Section (`src/components/sections/Ecosystem.tsx`)
**Purpose:** Visual diagram showing system integrations and data flow

**Data/Content:**
- **Section Header:**
  - Title: "Central Command for Your Business"
  - Description: "We sit in the middle of your stack, capturing every inbound signal and converting it into revenue automatically."

**System Architecture:**

**Inputs (Left Side - 3 cards):**
1. **Inbound Calls**
   - Icon: Phone
   - Feature: "Missed Call Text Back"

2. **Inbound Facebook**
   - Icon: Facebook
   - Feature: "Messages & Comments"

3. **Inbound WhatsApp**
   - Icon: MessageCircle
   - Feature: "Enquiries"

**Core Engine (Center):**
- **AP ENGINE**
  - Icon: Cpu (gradient blue-to-purple)
  - Display: Chip/brain design
  - Status: "Processing" (green pulse indicator)
  - Visual: Pulsing rings animation
  - Size: 200x200px (desktop), 160x160px (mobile)

**Outputs (Right Side - 3 cards):**
1. **Qualify Lead**
   - Icon: Zap (purple)
   - Feature: "AI Agent Conversation"

2. **Book Meeting**
   - Icon: Calendar (blue)
   - Integration: "Google Calendar / Zoom"

3. **Close Sale**
   - Icon: DollarSign (green)
   - Integration: "Stripe Payment"

**Visual Effects:**
- **Animated SVG Connectors:**
  - Blue dots flowing from inputs to center
  - Purple dots flowing from center to outputs
  - Multiple animation speeds (2-3.5s)
  - Curved Bézier paths
- **Responsive Layout:**
  - Desktop: Horizontal flow
  - Mobile: Vertical flow with horizontal card groups
- Hover effects on cards
- Glow effects

---

### 6. Demo Widget Section (`src/components/sections/DemoWidget.tsx`)
**Purpose:** Interactive AI chatbot demo powered by Google Gemini

**Data/Content:**
- **Section Header:**
  - Title: "Experience the Intelligence"
  - Description: "Try chatting with our AI agent below. Act as a potential client."

**Chat Widget Components:**
- **Header Bar:**
  - Mac-style dots (red, yellow, green)
  - Title: "Live Auto-Reply Demo"
  - Subtitle: "Powered by Google Gemini"
  - Reset button (with RefreshCw icon)

- **Chat Interface:**
  - Initial bot message: "Hi there! Welcome to AugmentPath. How can we help accelerate your growth today?"
  - User messages: White bubble, right-aligned, User icon
  - Bot messages: Dark bubble, left-aligned, Bot icon
  - Typing indicator: "Thinking..." with pulse animation
  - Auto-scroll to bottom

- **Input Area:**
  - Text input: "Type a message as a lead..."
  - Send button: White circular button with Send icon
  - Form submission (Enter key or button click)

**AI Configuration (from `src/services/gemini.ts`):**
- Model: `gemini-3-flash-preview`
- Temperature: 0.7
- System Instruction: Acts as "PathBot" - automated receptionist
- Personality: Concise (<50 words), professional, helpful
- Goal: Collect email/phone, schedule consultation
- Services mentioned: Strategic Consulting, AI Automation, Performance Marketing

**Visual Effects:**
- 3D tilt effect (follows mouse movement)
- Reflection gradient overlay
- Message entrance animations
- Glass morphism background
- Depth effect (preserve-3d transform)

---

### 7. Social Proof Section (`src/components/sections/SocialProof.tsx`)
**Purpose:** Display trusted company logos

**Data/Content:**
- **Header Text:** "Trusted by 500+ High-Performance Agencies"
- **Logo Placeholders (SVG):**
  1. ACME (diamond shape + text)
  2. ORBIT (circle + text)
  3. SQUARE (rectangle + text)
  4. PEAK (triangle + text)
  5. WAVE (wave path + text)

**Visual Effects:**
- Grayscale by default
- Color on hover
- Border separators (top/bottom)

---

### 8. Pricing Section (`src/components/sections/Pricing.tsx`)
**Purpose:** Pricing tiers and plan comparison

**Data/Content:**
- **Section Header:**
  - Title: "Simple pricing, ROI-positive from day one."
  - Billing Toggle: Monthly/Yearly (note: prices are the same)

**Pricing Tiers (4 plans):**

#### **Tier 1: Digital Foundation Setup**
- **Price:** $49/month
- **Setup Fee:** $997 - $1,500 one-time
- **Description:** "Build your professional web presence. Includes 14-day free trial of The Auto-Receptionist."
- **Features:**
  - High-Converting Landing Page
  - Google Business Profile Setup
  - Professional Email Setup
  - DNS Configuration
  - 14-Day Free Trial (Tier 1)
  - Static Hosting Only

#### **Tier 2: The Auto-Receptionist**
- **Price:** $197/month
- **Setup Fee:** $497
- **Description:** "Perfect for solo operators. Simple missed call text-back automation."
- **Features:**
  - Instant SMS Reply to Missed Calls
  - Basic Q&A (Hours, Service Area)
  - Booking Calendar Link
  - 500 Conversations/Month
  - Generative AI Only

#### **Tier 3: The Virtual Manager** ⭐ MOST POPULAR
- **Price:** $497/month
- **Setup Fee:** $1,500 (Brain Download consultation included)
- **Description:** "For established crews. Agentic AI with active negotiation and qualification."
- **Features:**
  - Cognitive Symbiosis with Custom Logic
  - Active Price Negotiation
  - Lead Qualification & Filtering
  - Automated Lead Reactivation
  - Unlimited Conversations
  - Full Calendar & CRM Integration
  - Memory & RAG Retriever
- **Badge:** "Most Popular" (white badge, elevated styling)

#### **Tier 4: Enterprise**
- **Price:** Custom (Starting at $1,200/mo)
- **Description:** "Custom solution for multi-location companies with dedicated support."
- **Features:**
  - Everything in Virtual Manager
  - Custom CRM Integrations
  - ServiceTitan & Custom Platforms
  - Dedicated Instance
  - Dedicated Account Manager
  - Custom AI Training
  - SLA Guarantee
- **CTA:** "Contact Sales" (instead of "Get Started")

**Visual Effects:**
- Hover lift animation (-8px)
- Popular tier has glow effect and elevated z-index
- Staggered entrance animations
- Green checkmarks for all features

---

### 9. Footer CTA Section (`src/components/sections/FooterCTA.tsx`)
**Purpose:** Final conversion section before footer

**Data/Content:**
- **Title:** "Ready to capture every opportunity?"
- **Description:** "Join the agencies that are scaling faster by automating their lead response. Setup takes less than 15 minutes."
- **CTA Buttons:**
  - Primary: "Start your 14-day free trial"
  - Secondary: "Talk to sales"
- **Fine Print:** "No credit card required. Cancel anytime."

**Visual Effects:**
- Large gradient glow background (blue/purple)
- Large button sizes (h-14, text-lg)

---

## Legal Pages

All legal pages share similar structure with full-width content areas and detailed legal text.

### Privacy Policy (`src/components/sections/PrivacyPolicy.tsx`)
**Purpose:** GDPR/CCPA compliant privacy policy

**Data/Content:**
- Full legal privacy policy text
- Sections on data collection, usage, sharing, rights
- Contact information for privacy inquiries
- Last updated date

### Terms of Service (`src/components/sections/TermsOfService.tsx`)
**Purpose:** Legal terms and conditions

**Data/Content:**
- Service agreement terms
- User responsibilities
- Limitations of liability
- Dispute resolution
- Governing law

### Cookie Policy (`src/components/sections/CookiePolicy.tsx`)
**Purpose:** Cookie usage disclosure

**Data/Content:**
- Types of cookies used
- Cookie purposes
- Cookie management instructions
- Third-party cookies information

**Navigation:**
- All accessible via Footer links
- Uses NavigationContext to switch pages
- Full Navbar and Footer included
- Separate routes: `/privacy`, `/terms`, `/cookies`

---

## UI Components

### Background (`src/components/ui/Background.tsx`)
**Purpose:** Animated gradient background layer

**Visual Effects:**
- Multiple gradient blobs
- Animated movement
- Blur effects
- Low z-index background layer

### Button (`src/components/ui/Button.tsx`)
**Variants:**
- `primary`: White background, black text
- `secondary`: Transparent with white border
- `outline`: Border style

**Sizes:**
- `sm`: Small
- `md`: Medium (default)
- `lg`: Large

### SpotlightImage (`src/components/ui/SpotlightImage.tsx`)
**Purpose:** Interactive spotlight effect in Hero

**Data/Props:**
- `radius`: Spotlight radius (default: 180)
- `blurAmount`: Blur intensity (default: 8)
- Follows mouse movement
- Uses robot.png image

### Floating3DObjects (`src/components/ui/Floating3DObjects.tsx`)
**Purpose:** Decorative 3D floating elements (if used)

---

## Services & Integrations

### Gemini AI Service (`src/services/gemini.ts`)
**Purpose:** Google Gemini API integration for chatbot

**Configuration:**
- **API Client:** `@google/genai`
- **API Key:** `process.env.API_KEY` (from .env.local)
- **Model:** `gemini-3-flash-preview`
- **Temperature:** 0.7

**Bot Personality (PathBot):**
- Role: Automated receptionist for AugmentPath
- Response length: <50 words
- Tone: Concise, professional, helpful
- Services: Strategic Consulting, AI Automation, Performance Marketing
- Goal: Collect contact info, schedule consultation
- Behavior: Acts like agency assistant, not generic AI

**Functions:**
- `getAIClient()`: Initialize and return AI client
- `generateBotReply(userMessage, history)`: Generate contextual response

---

## Data Types

### TypeScript Interfaces (`src/types.ts`)

#### **Feature**
```typescript
{
  title: string;
  description: string;
  icon: React.ReactNode;
}
```

#### **Testimonial**
```typescript
{
  quote: string;
  author: string;
  role: string;
  company: string;
}
```
*Note: Currently not actively used in the codebase*

#### **MessageRole (Enum)**
```typescript
enum MessageRole {
  USER = 'user',
  MODEL = 'model'
}
```

#### **ChatMessage**
```typescript
{
  id: string;
  role: MessageRole;
  text: string;
}
```

---

## Navigation Context

### NavigationContext (`src/App.tsx`)
**Purpose:** Global state management for page navigation

**State:**
- `currentPage`: 'home' | 'privacy' | 'terms' | 'cookies'
- `navigateTo(page)`: Function to change pages

**Usage:**
- Enables SPA-like navigation without router
- Scrolls to top on page change
- Used by Navbar and Footer links

---

## Asset Files

### Images
- `/Logo.png`: Company logo (used in Navbar)
- `/public/robot.png`: Robot image for spotlight effect
- SVG logos: Inline SVG in Footer

### Configuration Files
- `package.json`: Dependencies (React, Framer Motion, Tailwind, Gemini AI)
- `tsconfig.json`: TypeScript configuration
- `vite.config.ts`: Vite build configuration
- `tailwind.config.js`: Tailwind CSS configuration (implied)

---

## Key Technologies

### Frontend Stack
- **React 18.3.1**: UI framework
- **TypeScript 5.4.5**: Type safety
- **Vite 5.2.11**: Build tool
- **Tailwind CSS 3.4.3**: Styling
- **Framer Motion 11.15.0**: Animations

### Libraries
- **lucide-react**: Icon library
- **clsx + tailwind-merge**: Conditional styling
- **@google/genai**: AI chatbot integration

### Styling Approach
- Utility-first (Tailwind)
- Custom glass morphism effects
- Custom gradients and animations
- Responsive design (mobile-first)
- Dark theme throughout

---

## Animation Patterns

### Scroll Animations
- `framer-motion` `whileInView` triggers
- `viewport={{ once: true }}` for one-time animations
- Staggered delays for sequential reveals

### Hover Effects
- Scale transforms
- Glow effects
- Border color transitions
- Icon movements (arrows translate-x)

### Background Animations
- Continuous keyframe animations
- Pulsing elements
- Ping effects for indicators
- Parallax scrolling

---

## Responsive Breakpoints

### Tailwind Breakpoints Used
- `sm`: 640px (small)
- `md`: 768px (medium) - tablet
- `lg`: 1024px (large) - desktop
- `xl`: 1280px (extra large)

### Layout Changes
- **Mobile:** Vertical stacks, compact cards
- **Tablet:** 2-column grids
- **Desktop:** 3-4 column grids, horizontal flows

---

## Color Palette

### Brand Colors
- **Primary Gradient:** Blue (#60A5FA) to Purple (#A78BFA)
- **Background:** Black (#050505, #0F0F11)
- **Surface:** White with opacity (white/5, white/10)
- **Text:** White (primary), Gray (secondary)

### Status Colors
- **Success/Active:** Green (#22C55E, #10B981)
- **Error/Alert:** Red (#EF4444)
- **Warning:** Yellow (#EAB308)
- **Info:** Blue (#3B82F6)

---

## Performance Optimizations

- Lazy loading with dynamic imports (potential)
- Smooth scrolling behavior
- GPU-accelerated transforms
- Viewport-based animation triggers
- Optimized re-renders with React context

---

## API Integration Points

### Current Integrations
1. **Google Gemini AI**: Chat demo functionality
2. **Environment Variables**: API keys via `.env.local`

### Mentioned/Future Integrations
- Google Calendar
- Zoom
- Stripe
- CRM systems
- ServiceTitan
- WhatsApp
- Facebook Messenger
- Instagram DM
- SMS/Phone systems

---

## Call-to-Action Hierarchy

### Primary CTAs
1. Hero: "Start Automating" / "View Live Demo"
2. Pricing: "Get Started" buttons on each tier
3. Footer CTA: "Start your 14-day free trial"

### Secondary CTAs
1. Navbar: "Contact Us"
2. Footer CTA: "Talk to sales"
3. Footer: Email subscription

---

## Content Strategy

### Value Propositions
1. **Never miss a lead** - Main headline
2. **ROI-positive from day one** - Pricing promise
3. **70% lead recovery** - Missed call feature
4. **24/7 automation** - Always-on benefit
5. **5-second response time** - Speed advantage

### Social Proof Elements
- "Trusted by 500+ High-Performance Agencies"
- "62% of calls go unanswered" (industry stat)
- "5 min lead decay time" (urgency stat)
- Company logo placeholders

### Urgency Triggers
- "New: SMS Fallback 2.0" badge
- "14-day free trial" offers
- "Setup takes less than 15 minutes"
- "No credit card required"

---

## Accessibility Features

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus states on buttons and links
- Alt text on images
- Sufficient color contrast
- Responsive text sizing

---

## SEO Considerations

- Semantic section structure (hero, features, pricing)
- Descriptive headings hierarchy
- Meta content in index.html
- Internal linking structure
- Footer sitemap link

---

## File Structure Summary

```
src/
├── App.tsx                          # Main app component, navigation context
├── main.tsx                         # React entry point
├── types.ts                         # TypeScript interfaces
│
├── components/
│   ├── sections/
│   │   ├── Hero.tsx                 # Landing hero section
│   │   ├── WorkflowDemo.tsx         # Animated workflow steps
│   │   ├── RoiCalculator.tsx        # Interactive ROI calculator
│   │   ├── Features.tsx             # Feature grid (6 items)
│   │   ├── Ecosystem.tsx            # System integration diagram
│   │   ├── DemoWidget.tsx           # AI chat demo
│   │   ├── SocialProof.tsx          # Company logos
│   │   ├── Pricing.tsx              # 4 pricing tiers
│   │   ├── FooterCTA.tsx            # Final conversion section
│   │   ├── PrivacyPolicy.tsx        # Privacy policy page
│   │   ├── TermsOfService.tsx       # Terms page
│   │   └── CookiePolicy.tsx         # Cookie policy page
│   │
│   └── ui/
│       ├── Navbar.tsx               # Navigation header
│       ├── Footer.tsx               # Site footer
│       ├── Button.tsx               # Reusable button component
│       ├── Background.tsx           # Animated background
│       ├── SpotlightImage.tsx       # Interactive spotlight effect
│       └── Floating3DObjects.tsx    # 3D decorative elements
│
├── services/
│   └── gemini.ts                    # Google Gemini AI integration
│
└── lib/
    └── utils.ts                     # Utility functions (cn, generateId)
```

---

## Environment Variables Required

```env
API_KEY=<your_google_gemini_api_key>
```

---

## Development Commands

```bash
npm install          # Install dependencies
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

---

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ JavaScript support required
- CSS Grid and Flexbox support required
- Framer Motion animation support

---

## Future Enhancement Opportunities

Based on code structure, potential additions could include:
- Testimonials section (type defined but not implemented)
- Blog integration
- Case studies section
- More detailed analytics dashboard
- Real CRM integrations
- Payment processing
- Actual booking system integration

---

**Last Updated:** January 16, 2026  
**Version:** 0.1.0  
**Project:** AugmentPath Strategy Website
