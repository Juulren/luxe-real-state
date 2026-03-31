# Specification: Property Management Dashboard

## Overview
Implement a comprehensive "Property Management Dashboard" for real estate agents. This screen will be the central hub for managing property listings, viewing summary statistics, and initiating CRUD actions (Add, Edit, Delete). It will fetch live data from the Supabase backend.

## Functional Requirements
- **Routing:** Accessible at the path `/agent/dashboard`.
- **Dynamic Data Fetching:** 
    - Retrieve summary statistics (Total, Active, Pending) from Supabase.
    - Fetch the list of properties with details (Title, Location, Beds, Baths, Area, Price, Status).
- **Stats Overview Section:**
    - Total Listings: Count of all properties owned by the agent.
    - Active Properties: Count of properties with 'Active' status.
    - Pending Sale: Count of properties with 'Pending' status.
- **Actions Header:**
    - "Filter" button: Opens a UI (modal or dropdown) to filter the listing.
    - "Add New Property" button: Navigates to the Add/Edit property form.
- **Property List Component:**
    - Display properties in a structured list/table format.
    - Each item shows: Thumbnail, Title, Address, Beds/Baths/Area, Price, and Status badge.
    - Status badges should be color-coded (e.g., Active: Green, Pending: Orange, Sold: Gray).
- **CRUD Operations:**
    - **Edit:** Navigation to the property edit screen.
    - **Delete:** Triggers a confirmation dialog before performing a permanent deletion from Supabase.
- **Pagination:** Implement pagination to handle larger sets of properties.

## Non-Functional Requirements
- **Responsiveness:** Full support for mobile, tablet, and desktop viewports.
- **Performance:** Optimized data fetching and image rendering (using Next.js `Image`).
- **Design Consistency:** Match the project's design system (Inter font, Nordic/Mosque color palette).
- **Security:** Ensure agents can only manage their own properties (if multi-agent support is implemented later).

## Acceptance Criteria
- [ ] The dashboard renders at `/agent/dashboard`.
- [ ] Statistics reflect actual data from the database.
- [ ] Property list displays correct information and handles loading/empty states.
- [ ] Pagination controls work as expected.
- [ ] "Add New Property" correctly redirects to the form.
- [ ] Deletion works after confirmation and updates the UI immediately.

## Out of Scope
- Advanced analytics/charts beyond summary counts.
- Tenant management features.
- Financial reporting.
