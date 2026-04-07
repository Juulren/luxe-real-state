# Specification: User Profile Screen

## Overview
Implement a comprehensive User Profile screen for LuxeEstate, allowing users to manage their profile information, view saved properties, track scheduled visits, and configure account preferences. This screen will serve as the central hub for potential buyers and renters.

## Functional Requirements
- **Profile Header:**
    - Display user's full name, location, and member since date.
    - Display user's avatar with an edit button for uploading a new profile picture.
    - Show summary statistics: Saved Properties count, Scheduled Visits count, and (optionally) Properties Sold count.
- **Tabbed Navigation:**
    - **Saved Properties:** A paginated grid of properties the user has added to their favorites. Each card should show property details (price, name, location, specs) and an option to remove from favorites.
    - **Scheduled Visits:** A list of upcoming property tours, including property image, tour date/time, and agent name. Functional "Reschedule" and "Get Directions" buttons.
    - **Account Preferences:** Form fields to manage email address and notification settings (e.g., "New Property Alerts" toggle).
- **Data Integration:**
    - Fetch user profile data from the Supabase `profiles` table.
    - Synchronize "Saved Properties" with the existing favorites management system.
    - Implement visit management logic (rescheduling/cancelling) using a visits table.

## Non-Functional Requirements
- **Performance:** Ensure fast loading of property grids using pagination.
- **UX/UI:** Adhere to the 'Luxe' branding (nordic colors, bold aesthetic) as defined in the product mockup and guidelines. Use Shadcn/UI components where applicable.
- **Accessibility:** Ensure all interactive elements (buttons, inputs, tabs) are keyboard accessible and have proper ARIA labels.

## Acceptance Criteria
- User can view and edit their profile information (name, location, avatar).
- User can see a paginated list of their saved properties.
- User can view their scheduled visits and initiate a "Reschedule" action.
- User can toggle notification preferences.
- The UI is responsive and matches the provided premium mockup.

## Out of Scope
- Full calendar integration for scheduled visits (just basic rescheduling flow).
- Real-time chat with agents from the profile screen (deferred to later track).
