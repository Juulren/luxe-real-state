# Specification: Property Management Dashboard

## Track Overview
- **Track ID:** property_mgmt_dashboard_20260319
- **Goal:** Implement a centralized dashboard for real estate agents to manage their property listings and inquiries, maintaining the premium visual language of the LuxeEstate platform.

## User Stories
- As a real estate agent, I want to see a comprehensive summary of my active listings with high-quality visual previews.
- As a real estate agent, I want to manage multiple images for each property, designating the primary one for covers.
- As a real estate agent, I want to quickly access forms for adding or editing properties using modern UI components.
- As a real estate agent, I want to track and manage lead inquiries for my properties efficiently.

## Functional Requirements
- **Listing Summary:** 
    - Display a grid or table of active properties.
    - Show key stats: price, location, status (For Sale/Rent), beds, baths, and area.
    - **Image Handling:** Support multiple images per property. The first image in the array MUST be treated as the "Cover Image" for the dashboard and search results.
- **Listing Management:** 
    - Dedicated buttons for "Add New Property" and "Edit" existing ones.
    - Integration with Shadcn/UI for consistent, accessible controls (Dialogs, Forms, Inputs).
- **Inquiry Overview:** 
    - A dedicated section to view recent messages from potential buyers/renters.
    - Include contact info, timestamp, and link to the specific property.
- **Data Validation:** Generate a robust set of at least **25 mock properties** to test pagination, filtering, and responsive grid layouts.

## Technical Considerations
- **Frontend:** React 19 and Next.js 16 components.
- **UI Framework:** **Shadcn/UI** (initialized and themed to match LuxeEstate).
- **Styling:** Tailwind CSS v4.
- **State Management:** React Server Components (RSC) for initial data, client-side hooks for interactive filtering/sorting.

## Acceptance Criteria
- [ ] Shadcn/UI is initialized and integrated into the project.
- [ ] Dashboard is accessible to logged-in agents with a responsive layout.
- [ ] Active listings display correctly, showing the first image as the cover.
- [ ] Navigation to property management forms is functional and uses Shadcn components.
- [ ] At least 25 mock properties are available and correctly rendered.
- [ ] Recent inquiries are visible and linked to their respective properties.
