# JobBoard Pro - Technical Specification

## Project Overview
- **Project Name**: JobBoard Pro
- **Type**: Premium Job Listing Platform (SaaS)
- **Core Functionality**: Full-featured job board with advanced filtering, company profiles, and employer dashboard
- **Target Users**: Job seekers, employers, recruiters
- **Tech Stack**: Next.js 14 (App Router), TypeScript, CSS Modules, No UI libraries
- **Deployment**: Vercel-ready

---

## UI/UX Specification

### Design Philosophy
- **Aesthetic**: Modern SaaS with subtle sophistication
- **Inspiration**: Linear, Remote OK, WeWork, AngelList
- **Theme**: Professional yet approachable, trust-building

### Color Palette
```css
:root {
  /* Primary */
  --color-primary: #0F172A;
  --color-primary-light: #1E293B;
  --color-accent: #6366F1;
  --color-accent-hover: #4F46E5;
  --color-accent-light: #EEF2FF;
  
  /* Neutrals */
  --color-bg: #FAFBFC;
  --color-bg-alt: #FFFFFF;
  --color-bg-subtle: #F1F5F9;
  --color-border: #E2E8F0;
  --color-border-light: #F1F5F9;
  
  /* Text */
  --color-text: #0F172A;
  --color-text-secondary: #64748B;
  --color-text-muted: #94A3B8;
  
  /* Semantic */
  --color-success: #10B981;
  --color-warning: #F59E0B;
  --color-error: #EF4444;
  --color-info: #3B82F6;
  
  /* Tags */
  --color-remote: #10B981;
  --color-onsite: #3B82F6;
  --color-hybrid: #8B5CF6;
}
```

### Typography
```css
/* Font Stack */
--font-sans: 'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-mono: 'Geist Mono', 'SF Mono', monospace;

/* Scale */
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.25rem;    /* 20px */
--text-2xl: 1.5rem;    /* 24px */
--text-3xl: 1.875rem;  /* 30px */
--text-4xl: 2.25rem;   /* 36px */
--text-5xl: 3rem;      /* 48px */

/* Weights */
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

### Spacing System
```css
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
```

### Border Radius
```css
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-xl: 16px;
--radius-full: 9999px;
```

### Shadows
```css
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
--shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
```

### Responsive Breakpoints
```css
--breakpoint-sm: 640px;
--breakpoint-md: 768px;
--breakpoint-lg: 1024px;
--breakpoint-xl: 1280px;
```

---

## Page Specifications

### 1. Landing Page (/)
**Layout**:
- Sticky header with navigation
- Hero section with search CTA
- Featured companies carousel
- Top job categories
- Testimonials/trust section
- Footer with links

**Components**:
- Navbar
- HeroSection
- CategoryGrid
- CompanyCarousel
- CTASection
- Footer

### 2. Jobs Listing (/jobs)
**Layout**:
- Search bar (sticky below nav)
- Filter sidebar (left, collapsible on mobile)
- Job cards grid (right)
- Pagination

**Filters**:
- Location (dropdown with cities)
- Remote (Remote/On-site/Hybrid toggle)
- Salary Range (slider: $0 - $300k+)
- Job Type (Full-time/Part-time/Contract/Internship)
- Experience Level (Entry/Mid/Senior/Lead)
- Date Posted (24h/7d/30d/All)

**Sort Options**:
- Newest first
- Highest salary
- Most relevant

**Features**:
- Real-time filtering (debounced)
- Save job to favorites (localStorage)
- Job card shows: title, company, location, salary, tags, posted date
- Skeleton loading states
- Empty state with suggestions

### 3. Job Detail (/jobs/[slug])
**Layout**:
- Job header (title, company info, meta)
- Two-column: Main content (left), Sidebar (right)
- Similar jobs at bottom

**Sections**:
- JobHeader: Title, company logo, location, salary, type, posted date
- JobDescription: Full job description with formatting
- Requirements: Bulleted list
- Benefits: Icon + text list
- CompanyCard: Mini company profile sidebar
- ApplyButton: Opens modal

**Apply Modal**:
- Form fields: Name, Email, Phone, Resume upload (UI only), Cover letter
- Success state animation
- Form validation UI

### 4. Companies Page (/companies)
**Layout**:
- Search bar
- Company cards grid
- Filters: Industry, Size, Location

**Company Card**:
- Logo
- Name
- Industry
- Size (employees)
- Open positions count
- Location

### 5. Company Detail (/companies/[slug])
**Layout**:
- Company header with logo, name, bio
- Stats row (open jobs, employees, founded)
- About section
- Open positions list
- Benefits/perks

### 6. Employer Dashboard (/dashboard)
**Layout**:
- Sidebar navigation
- Main content area with cards
- Header with user info

**Sections**:
- StatsCards: Total applications, Active jobs, Views, Saves
- PostedJobsTable: Job title, applicants, views, status, actions
- RecentApplications: List with candidate info
- ActivityChart: Mock visualization

### 7. Style Guide (/style-guide)
**Layout**:
- Component showcase
- Color palette display
- Typography samples
- Spacing examples

---

## Component Library

### UI Components (/components/ui)
1. **Button**: Primary, Secondary, Ghost, Danger variants; sizes sm/md/lg
2. **Card**: Default, Elevated, Interactive variants
3. **Input**: Text, Search, with icons support
4. **Select**: Dropdown with custom styling
5. **Modal**: With overlay, close button, animations
6. **Badge**: Status colors, sizes
7. **Table**: Striped, bordered variants
8. **Tabs**: Horizontal tabs with active indicator
9. **Skeleton**: Pulse animation for loading states

### Block Components (/components/blocks)
1. **JobList**: Grid/List of job cards
2. **JobCard**: Individual job card
3. **CompanyGrid**: Grid of company cards
4. **CompanyCard**: Individual company card
5. **DashboardCards**: Stats cards for dashboard
6. **FilterPanel**: Complete filter sidebar
7. **SearchBar**: Search with icon and clear button

---

## Data Structures

### Job Interface
```typescript
interface Job {
  id: string;
  slug: string;
  title: string;
  company: Company;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'internship';
  remote: 'remote' | 'onsite' | 'hybrid';
  salary: { min: number; max: number; currency: string };
  experience: 'entry' | 'mid' | 'senior' | 'lead';
  description: string;
  requirements: string[];
  benefits: string[];
  postedAt: string;
  views: number;
  applications: number;
}
```

### Company Interface
```typescript
interface Company {
  id: string;
  slug: string;
  name: string;
  logo: string;
  industry: string;
  size: string;
  location: string;
  description: string;
  founded: number;
  website: string;
  benefits: string[];
  openPositions: number;
}
```

---

## Functionality Specification

### Filter Logic (/lib/filterLogic.ts)
- Multi-criteria filtering with AND logic
- Debounced search (300ms)
- URL query params sync for shareable filters
- Filter reset functionality

### Storage (/lib/storage.ts)
- Save/remove jobs from favorites (localStorage)
- Get saved jobs list
- Check if job is saved

### Accessibility
- ARIA labels on all interactive elements
- Keyboard navigation support
- Focus management in modals
- Screen reader announcements for filter changes

---

## File Structure
```
/app
  /layout.tsx
  /page.tsx (Landing)
  /jobs
    /page.tsx
    /[slug]/page.tsx
  /companies
    /page.tsx
    /[slug]/page.tsx
  /dashboard/page.tsx
  /style-guide/page.tsx
/components
  /ui
    /Button.tsx
    /Button.module.css
    /Card.tsx
    /Card.module.css
    /Input.tsx
    /Input.module.css
    /Select.tsx
    /Select.module.css
    /Modal.tsx
    /Modal.module.css
    /Badge.tsx
    /Badge.module.css
    /Table.tsx
    /Table.module.css
    /Tabs.tsx
    /Tabs.module.css
    /Skeleton.tsx
    /Skeleton.module.css
  /blocks
    /Navbar.tsx
    /Navbar.module.css
    /Footer.tsx
    /Footer.module.css
    /JobCard.tsx
    /JobCard.module.css
    /JobList.tsx
    /JobList.module.css
    /CompanyCard.tsx
    /CompanyCard.module.css
    /CompanyGrid.tsx
    /FilterPanel.tsx
    /FilterPanel.module.css
    /SearchBar.tsx
    /SearchBar.module.css
    /ApplyModal.tsx
    /ApplyModal.module.css
    /DashboardCards.tsx
/lib
  /filterLogic.ts
  /storage.ts
  /types.ts
/data
  /jobs.ts
  /companies.ts
/styles
  /globals.css
  /variables.css
/public
  /images (logos)
/README.md
```

---

## Acceptance Criteria

### Visual
- [ ] Clean, modern SaaS aesthetic achieved
- [ ] Consistent spacing and typography throughout
- [ ] Responsive design works on mobile/tablet/desktop
- [ ] Smooth animations and transitions
- [ ] Professional color scheme applied

### Functionality
- [ ] All filters work correctly and combine properly
- [ ] Search is responsive with debounce
- [ ] Save job persists to localStorage
- [ ] Apply modal opens/closes smoothly
- [ ] Dashboard displays mock data correctly

### Accessibility
- [ ] All interactive elements keyboard accessible
- [ ] Proper ARIA labels present
- [ ] Focus management in modals works
- [ ] Color contrast meets WCAG AA

### Technical
- [ ] Next.js App Router structure correct
- [ ] TypeScript strict mode enabled
- [ ] CSS Modules properly scoped
- [ ] No console errors
- [ ] Vercel deployment ready

---

## Build Order

1. **Phase 1: Foundation**
   - Setup Next.js project
   - Create CSS variables
   - Build global styles
   - Create layout component

2. **Phase 2: Core UI Components**
   - Button, Card, Input, Badge
   - Modal, Select, Tabs
   - Table, Skeleton

3. **Phase 3: Jobs Features**
   - Job data and types
   - Job listing page with filters
   - Job card component
   - Search functionality

4. **Phase 4: Job Detail**
   - Job detail page
   - Apply modal
   - Similar jobs section

5. **Phase 5: Companies**
   - Companies listing
   - Company detail page

6. **Phase 6: Dashboard**
   - Dashboard layout
   - Stats cards
   - Tables and mock data

7. **Phase 7: Landing & Style Guide**
   - Landing page
   - Style guide page

8. **Phase 8: Polish**
   - Animations refinement
   - Edge cases
   - README documentation

