# LifeDrop

![LifeDrop Banner](./public/banner.png)

A modern blood donation and medical fundraising platform that connects patients, donors, and admins with seamless emergency blood requests, smart donor matching, verified medical campaigns, and secure online payments via bKash and SSLCommerz.

## Table of Contents
- [About the Project](#about-the-project)
- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [User Journey](#user-journey)
- [Tech Stack](#tech-stack)
- [Dependencies](#dependencies)
- [Installation & Setup](#installation--setup)
- [API Integration](#api-integration)
- [Contributions](#contributions)
- [How to Contribute](#how-to-contribute)
- [License](#license)
- [Contact](#contact)

---

## About the Project

**LifeDrop** is a full-stack emergency blood donation and medical crowdfunding application designed to bridge the gap between patients in urgent need and verified blood donors or generous contributors.

The platform allows users to submit emergency blood requests, discover matching donors by blood group and district, launch or support verified medical fundraising campaigns, complete secure online donations via **bKash** and **SSLCommerz**, and manage activities through dedicated role-based dashboards.

The system includes three different user roles:
- **Patient** — Create and manage emergency blood requests, find matching donors, launch medical fundraising campaigns, and track donations.
- **Donor** — Manage donor availability, respond to urgent blood requests, track donation history, and contribute to medical campaigns.
- **Admin** — Oversee platform operations, verify medical campaigns, manage blood requests, monitor payment transactions, and manage user accounts.

---

## Project Overview

LifeDrop provides a reliable, life-saving digital ecosystem with a modern responsive UI/UX, defensive error handling, and scalable backend integration.

### Main Objectives:
- Provide a fast, accessible platform for emergency blood requests and donor discovery.
- Enable smart donor matching based on blood group, district, and exact location.
- Facilitate transparent, verified medical fundraising campaigns with real-time progress tracking.
- Integrate secure multi-gateway online payments (**bKash** & **SSLCommerz**) with detailed transaction receipts.
- Provide dedicated role-based dashboards with resilient loading skeletons and error boundaries.

### Core Workflow:
```text
Register / Login
        ↓
Explore Campaigns / Blood Requests
        ↓
Submit Emergency Request or Launch Campaign
        ↓
Match Donors / Admin Verification
        ↓
Donate via bKash or SSLCommerz
        ↓
Payment Success & Receipt Generation
        ↓
Life Saved & Impact Tracked
```

---

## Key Features

### Public Features
- Responsive campaign and blood request grids optimized with Next.js Image.
- Display campaign target amounts, collected funds, patient details, blood groups, and urgency status.
- Advanced search and filtering system:
  - Blood group filtering (`A+`, `A-`, `B+`, `B-`, `AB+`, `AB-`, `O+`, `O-`)
  - District and location filtering
  - Urgency and availability filtering
- Campaign details view including:
  - Patient medical summary & verification status
  - Live fundraising progress bar
  - Interactive donation modal
- Resilient loading states using `shadcn/ui` skeleton components.
- Defensive error handling with custom Next.js Error Boundaries and offline server detection.

### Patient Features
- User authentication & profile management:
  - Registration & Login
  - Form validation with Zod & React Hook Form
  - Role-based route protection
- Emergency blood request system:
  - Create and manage blood requests via interactive forms
  - Smart donor matching tool (`exactDistrict` & `exactLocation` filters)
  - Track request status (`Pending`, `Approved`, `Completed`, `Cancelled`)
- Medical fundraising & payments:
  - Launch fundraising campaigns for medical treatments
  - Donate securely using **bKash** or **SSLCommerz**
  - View detailed transaction receipts (`TrxID`, `Bank Tran ID`, `Card Type`)
- Patient dashboard:
  - My Blood Requests management list
  - My Campaigns overview
  - Payment & donation history table

### Donor Features
- Donor dashboard:
  - Donation eligibility and availability status toggle
  - Incoming blood donation requests overview
- Blood request response system:
  - View emergency requests matching donor blood group and area
  - Accept or decline donation requests
  - Real-time toast notifications for status updates
- Campaign contributions:
  - Support verified medical campaigns via bKash or SSLCommerz

### Admin Features
- Admin dashboard:
  - Total users, active donors, blood requests, and funds raised overview
- Campaign & Request moderation:
  - Review and verify medical fundraising campaigns
  - Monitor and manage platform-wide emergency blood requests
- Payment & Audit management:
  - Inspect full payment gateway audit logs (bKash & SSLCommerz responses)
- User management:
  - View all registered users
  - Manage user roles and account status (Activate / Suspend)

---

## User Journey

### Patient Journey
```text
Register / Login
        ↓
Dashboard Overview
        ↓
Create Blood Request / Fundraising Campaign
        ↓
Find Matching Donors / Wait for Campaign Approval
        ↓
Receive Donor Responses & Online Donations
        ↓
Track Progress & Transaction Receipts
```

### Donor & Contributor Journey
```text
Register / Login
        ↓
Set Blood Group & Availability
        ↓
Browse Urgent Requests or Verified Campaigns
        ↓
Respond to Blood Request OR Click Donate Now
        ↓
Select Gateway (bKash / SSLCommerz) & Pay
        ↓
Payment Success & Digital Receipt
```

---

## Tech Stack

- **Frontend:** Next.js · React · TypeScript · Tailwind CSS · shadcn/ui · Lucide Icons
- **State Management & Data Fetching:** TanStack Query · ofetch
- **Form & Validation:** React Hook Form · Zod
- **Backend:** Node.js · Express.js · TypeScript
- **Database:** PostgreSQL · Prisma ORM
- **Authentication:** JWT · HTTP-only Cookies
- **Payment Gateways:** bKash Tokenized Checkout · SSLCommerz
- **Tools:** Git · GitHub · VS Code · Postman

---

## Dependencies

Major frontend dependencies:
```json
{
  "next": "^15.x",
  "react": "^19.x",
  "typescript": "^5.x",
  "tailwindcss": "^4.x",
  "@tanstack/react-query": "^5.x",
  "react-hook-form": "^7.x",
  "zod": "^3.x",
  "ofetch": "^1.x",
  "lucide-react": "^0.x"
}
```

---

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm, yarn, or pnpm
- Running instance of the LifeDrop Backend API

---

## API Integration

The frontend communicates with backend REST APIs via a centralized `ofetch` client (`apiClient`) with automatic cookie credentials and structured error interceptors for:
- **Authentication:** `/auth/login`, `/auth/register`, `/auth/me`
- **Blood Requests:** `/blood-requests`, `/blood-requests/my-requests`, `/blood-requests/matching-donors`
- **Fundraising Campaigns:** `/campaigns`, `/campaigns/my-campaigns`
- **Payments:** `/payments/bkash/create`, `/payments/sslcommerz/init`, `/payments/history`
- **Admin Operations:** `/admin/users`, `/admin/campaigns`, `/admin/blood-requests`

Detailed API mapping is available in `src/api/` and `src/hooks/`.

---

## Contributions

Contributions, issue reports, and feature requests are welcome to help make **LifeDrop** even more impactful for communities in need.

---

## How to Contribute

1. Fork the repository.
2. Create a new feature branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes (`git commit -m 'Add some amazing feature'`).
4. Push to the branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.

---

## Contact

- **Project Maintainer:** LifeDrop
- **GitHub:** [github.com/your-username/life-drop-frontend](https://github.com/rafi-ahmmed/LifeDrop-frontend)
- **Email:** rafi.ahmmed920@gmail.com