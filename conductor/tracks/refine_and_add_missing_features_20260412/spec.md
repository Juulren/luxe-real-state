# Specification: Refine Project and Add Missing Features

## Goal
The goal of this track is to refine the existing application to perfectly match the provided design images in `prd/resources/` and ensure all features are fully functional and synchronized across multiple browser tabs.

## Core Features to Refine/Add

### 1. Home / Discover Screen
- **Design:** Update `app/page.tsx` and related components (`HeroSearch`, `PropertyGrid`, `PropertyCard`) to match the layout and styling of `prd/resources/home_discover_screen/`.
- **Styling:** Use the refined palette: `nordic-dark`, `mosque`, `clear-day`, and the bright `primary` (#06f9d0).
- **Functionality:** 
  - Ensure categories (House, Apartment, etc.) filter the property grid correctly.
  - Add a functional "Filters" button that opens the `FiltersModal`.
  - Implement "Load more" functionality for the property grid.

### 2. Schedule Visit Screen
- **New Page:** Implement a dedicated screen for scheduling visits at `app/properties/[id]/schedule/page.tsx`.
- **Design:** Match `prd/resources/schedule_visit_screen/`.
- **Components:**
  - Interactive calendar for selecting a date.
  - Time slot selector with availability indicators.
  - Message box for the agent.
- **Data Persistence:** Save scheduled visits to the `inquiries` (or a new `scheduled_visits`) table in Supabase.

### 3. Cross-Tab Synchronization
- **Requirement:** User actions in one tab must be reflected in other open tabs without a manual refresh.
- **Scope:**
  - **Favorites:** Favoriting/Unfavoriting a property should update the heart icon and favorites list across all tabs.
  - **Auth State:** Logging in or out should synchronize the user profile and navigation state.
- **Implementation:** Use `BroadcastChannel` or `localStorage` event listeners to notify other tabs of state changes.

### 4. Property Details Screen Refinement
- **Design:** Ensure the layout matches `prd/resources/property_details_screen/`.
- **Action:** Update the "Schedule a Visit" button to link to the new scheduling page instead of opening a simple modal.

### 5. Other Refinements
- **Search Filters:** Ensure the `FiltersModal` matches the design in `prd/resources/search_filters_screen/`.
- **Dashboard:** Refine the agent dashboard to match `prd/resources/property_management_dashboard/`.
- **User Profile:** Ensure `app/profile/page.tsx` matches `prd/resources/user_profile_screen/`.

## Technical Constraints
- **Framework:** Next.js 16 (App Router).
- **Styling:** Tailwind CSS (v4) with custom theme in `globals.css`.
- **Database:** Supabase for all data persistence.
- **State Management:** Use standard React hooks and potentially `BroadcastChannel` for tab sync.
- **Responsiveness:** All screens must be fully responsive (mobile, tablet, desktop).

## Acceptance Criteria
- All screens match the provided `prd/resources/` designs with high fidelity.
- Favoriting a property in tab A immediately shows it as favorited in tab B.
- Scheduling a visit works from end-to-end and is recorded in the database.
- Filtering properties on the Home screen works smoothly.
- The application feels premium, fast, and cohesive.
