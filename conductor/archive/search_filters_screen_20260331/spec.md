# Specification: Search Filters Screen

## Overview
Implement a comprehensive, real-time search filters system accessible across the Home Page, Search Results Page, and Agent Dashboard. This feature will allow users (both public and agents) to narrow down property listings based on location, price, property type, and specs (beds/baths).

## Functional Requirements
- **Real-time Filtering:** Results must update immediately as filters are adjusted.
- **Filter Parameters:**
  - **Location:** Search by city, neighborhood, or address.
  - **Price Range:** Minimum and maximum price selection.
  - **Beds & Baths:** Minimum number of bedrooms and bathrooms.
  - **Property Type:** Filter by type (House, Apartment, Condo, etc.).
- **UI Components:**
  - **Filters Modal:** A reusable modal component (using Shadcn/UI Dialog) containing the filter controls.
  - **Filter Triggers:** Prominent "Filter" buttons on the Home Page hero section, Search Results sidebar/header, and Agent Dashboard listings.
- **Data Integration:**
  - Update Supabase queries to support complex filtering parameters.
  - Ensure compatibility with both public (client) and internal (agent) data-fetching hooks.

## Non-Functional Requirements
- **Performance:** Filtering logic should be optimized to avoid UI lag during real-time updates (consider debouncing for location/text input).
- **Accessibility:** Modal and form controls must follow ARIA standards.
- **Responsiveness:** Modal layout must adapt to mobile viewports.

## Acceptance Criteria
- [ ] Users can open the Filters Modal from all defined entry points.
- [ ] Changing a filter immediately updates the listing display (with appropriate loading states).
- [ ] Users can clear all filters with a single action.
- [ ] Filter state is persisted (e.g., via URL search params) so that the results page can be shared/bookmarked.

## Out of Scope
- Advanced map-based filtering (e.g., drawing on map).
- User-saved search alerts (separate feature).
