# Specification: Favorites List Screen

## Overview
Implement a dedicated "Favorites" screen within the user dashboard that allows authenticated users to view and manage property listings they have saved.

## Functional Requirements
- **Data Persistence**: Favorites must be stored in a dedicated Supabase table (`user_favorites`) linked to the user's UUID.
- **Authenticated Access**: The screen is only accessible to authenticated users.
- **Property Display**:
    - Display properties in a responsive **Grid View**.
    - Each property card should show basic info (title, price, image).
- **User Interactions**:
    - **Un-favorite**: Users can remove a property from their list directly from the favorites screen.
    - **View Details**: Clicking a property card navigates the user to the corresponding property detail page.
    - **Feedback**: Show a success notification (toast) when a property is successfully removed.
- **Empty State**: Provide a user-friendly message and a "Browse Properties" call-to-action when the favorites list is empty.

## Non-Functional Requirements
- **Performance**: Fetch only the necessary property data for the favorites list.
- **Responsive Design**: The grid must adapt seamlessly to mobile, tablet, and desktop views.

## Acceptance Criteria
- [ ] A `user_favorites` table exists in Supabase.
- [ ] Logged-in users can see a list of properties they have favorited.
- [ ] Properties removed from the screen are immediately updated in the database and UI.
- [ ] The "View Details" navigation works correctly for each favorited property.
- [ ] The layout matches the project's design language (Tailwind CSS).

## Out of Scope
- Implementation of the "Favorite" button on the search or property detail pages (this track focuses on the list screen and removal logic).
- Advanced filtering or sorting of the favorites list.
