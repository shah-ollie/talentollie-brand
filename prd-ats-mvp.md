# Product Requirements Document: ATS MVP

## Introduction/Overview

This document outlines the requirements for building a bare-bones Applicant Tracking System (ATS) for a single organization. The system will be built using Next.js with an existing SaaS UI/Chakra UI theme, leveraging Supabase (via MCP) for backend and database management. The project emphasizes using existing theme components and design patterns to maintain consistency and accelerate development.

## Goals

1. Create a functional ATS that enables efficient job requisition and application management
2. Leverage the existing SaaS UI theme components to maintain design consistency
3. Implement role-based access control for different user types
4. Provide innovative KPI dashboards for HR analytics
5. Enable public job postings with a seamless application process
6. Build with future n8n integration capabilities in mind
7. Deliver sprint-based, testable features that connect logically

## User Stories

1. **As an Admin**, I want to manage system settings and user accounts so that I can control access and configure the system
2. **As a Hiring Manager**, I want to create job requisitions and track their status so that I can fill open positions in my department
3. **As an HR Manager**, I want to review and approve job requests and see all hiring activity so that I can manage the recruitment process
4. **As an HR Manager**, I want to view KPI dashboards so that I can track hiring metrics and improve our recruitment process
5. **As a Job Seeker**, I want to view open positions and submit applications so that I can apply for jobs at the company
6. **As a System User**, I want to receive email notifications about important events so that I stay informed about the hiring process

## Functional Requirements

### FR1: Theme Analysis & Component Mapping (Sprint 1)
1. The system must analyze and document all existing SaaS UI/Chakra UI components
2. The system must identify reusable components for ATS features
3. The system must document the theme's design language (colors, spacing, typography)
4. The system must create a component mapping document showing:
   - Which ATS features can use existing components
   - Which features need new components
   - Design patterns to follow for new components

### FR2: Authentication System (Sprint 2)
1. The system must provide login functionality using existing auth components
2. The system must implement password reset via email
3. The system must include pre-seeded test accounts:
   - Admin: admin@company.com / Admin123!
   - HR Manager: hr@company.com / HRManager123!
   - Hiring Manager: hiring@company.com / Hiring123!
4. The system must enforce role-based access control:
   - Hiring Managers: View/edit only their own job requests
   - HR Managers: View all requests, approve/reject, create jobs
   - Admin: System configuration, user management, SMTP settings

### FR3: Navigation & Layout (Sprint 3)
1. The system must implement a main navigation structure accessible after login
2. The system must include navigation items for:
   - Dashboard (KPIs)
   - Job Requests
   - Applications (for HR/Admin)
   - Settings (for Admin)
   - Careers Page Preview
3. The system must use the theme's existing navigation components

### FR4: Job Request Management (Sprint 4)
1. The system must allow Hiring Managers and HR Managers to create job requests
2. The system must include fields: job title, department, type, location, salary range, description
3. The system must support saving drafts
4. The system must implement approval workflow: Create → Review → Approve → Publish
5. The system must show request status using theme's visual language
6. The system must restrict Hiring Managers to viewing only their own requests

### FR5: KPI Dashboard (Sprint 5)
1. The system must display HR analytics using theme's chart/card components
2. The system must show metrics for: 7 days, 30 days, 90 days, and custom range
3. The system must display:
   - Time-to-hire metrics
   - Applications per job
   - Conversion rates
   - Application sources heat map
   - Department hiring velocity
   - Candidate pipeline health

### FR6: Public Careers Page (Sprint 6)
1. The system must provide a public careers page using theme's layout
2. The system must display active job listings
3. The system must generate unique URLs for each job
4. The system must be SEO-optimized using SSR

### FR7: Application System (Sprint 7)
1. The system must provide application forms for each job
2. The system must collect: Name, Email, Phone, Resume upload, Cover letter (optional), LinkedIn URL (optional)
3. The system must support file uploads: PDF/DOC/DOCX, max 5MB
4. The system must work without requiring candidate accounts

### FR8: Email Notifications (Sprint 8)
1. The system must send automated emails for:
   - Job request created → HR Manager
   - Request approved/rejected → Hiring Manager
   - Application received → HR & Hiring Manager
   - Application acknowledgment → Candidate
2. The system must use fixed email templates (not customizable in MVP)
3. The system must support SMTP configuration

### FR9: Admin Settings (Sprint 9)
1. The system must provide admin panel using theme's form components
2. The system must allow SMTP configuration
3. The system must allow user management
4. The system must store webhook configurations for future n8n integration

## Non-Goals (Out of Scope)

1. Multiple organization support (single org only)
2. Customizable email templates
3. Candidate user accounts and application tracking
4. Interview scheduling
5. Background check integration
6. Custom design system (must use existing theme)
7. Mobile app
8. API documentation
9. Automated testing

## Design Considerations

### Design Decision Tree
For every UI element:
1. Check if SaaS UI/Chakra UI theme has this component/page
2. IF YES → Use it, customize content only
3. IF NO → Create new component following:
   - Theme's color palette
   - Theme's spacing system
   - Theme's typography
   - Theme's component patterns
   - Theme's animation styles
   - Theme's shadow/border styles
4. NEVER create custom design language

### Key Theme Components to Utilize
- Authentication pages (login/signup)
- Dashboard layouts and cards
- Forms and form validation
- Tables and data grids
- Navigation and sidebars
- Modals and dialogs
- Status badges and indicators
- Charts and analytics components

## Technical Considerations

### Architecture
- Next.js 14+ with App Router
- Supabase for all backend operations (via MCP)
- Chakra UI / SaaS UI for components
- SSR for public pages (SEO)
- Client-side rendering for authenticated pages

### Database Design
- Normalized schema supporting future n8n webhooks
- Tables: users, roles, job_requests, applications, email_logs, settings
- Webhook metadata storage for event types and URLs

### Security
- Role-based access control at API level
- Secure file upload handling
- SMTP credentials encryption
- Session management via Supabase Auth

## Success Metrics

1. **Time-to-hire**: Track average days from job posting to hire
2. **Application conversion**: Measure application-to-hire ratio
3. **Source effectiveness**: Identify best candidate sources
4. **Department velocity**: Compare hiring speed across departments
5. **Pipeline health**: Monitor candidate drop-off rates
6. **User adoption**: Track system usage by role

## Open Questions

1. Should we implement any bulk actions (e.g., bulk approve requests)?
2. Are there specific departments that should be pre-configured?
3. Should job templates be included in the MVP?
4. What should be the default job expiration period?
5. Should we track view counts for job postings?

## Sprint Testing Structure

Each sprint must end with a complete testing checkpoint:

### Testing Checkpoint Format
```
✅ SPRINT TESTING CHECKPOINT:
- Start from: [login page or main screen]
- Navigate through: [step 1 → step 2 → step 3]
- Feature to test: [specific functionality]
- Expected flow: [what should happen]
- Visual confirmation: [what you should see]
```

### Sprint Delivery Order
1. **Sprint 1**: Theme analysis + Component documentation
2. **Sprint 2**: Authentication + Role setup
3. **Sprint 3**: Navigation shell + Layout
4. **Sprint 4**: Job request creation + Management
5. **Sprint 5**: KPI Dashboard
6. **Sprint 6**: Public careers page
7. **Sprint 7**: Application system
8. **Sprint 8**: Email notifications
9. **Sprint 9**: Admin settings + Final integration

Each sprint builds upon the previous, creating a connected, testable application where new features are immediately accessible through the UI. 