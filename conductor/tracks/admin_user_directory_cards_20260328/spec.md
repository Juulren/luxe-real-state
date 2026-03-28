# Specification: Admin User Directory Cards

## Overview
This track aims to implement a comprehensive user directory within the luxe_real_estate application, specifically tailored for **Admins** and **Agents**. The directory will present user information in a clear, actionable **List View**.

## Functional Requirements
- **Directory Layout**: Implement a responsive **List View** for user cards.
- **User Actions**: Provide the following actions on each user card:
    - **Edit User**: Modify user details or permissions.
    - **Delete User**: Remove a user from the system.
    - **View Profile**: Access the user's full profile and activity history.
- **Data Fetching**: Fetch user data directly from the **Supabase Backend**.

## Target Audience
- **Admins**: For system-wide user management.
- **Agents**: To manage their assigned clients and leads.

## Acceptance Criteria
- [ ] A list of users is correctly displayed in a list format.
- [ ] Each user card contains buttons or links for "Edit," "Delete," and "View Profile."
- [ ] The directory successfully retrieves and displays data from the Supabase database.
- [ ] The layout is responsive and works well on both desktop and tablet devices.

## Out of Scope
- Advanced filtering and sorting mechanisms (e.g., search by complex criteria).
- Detailed user activity logs (initially, only "View Profile" is required).
- Bulk actions on multiple users.
