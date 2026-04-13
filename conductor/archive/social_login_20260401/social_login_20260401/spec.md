# Specification: Social Login and Registration

## Overview
Implement social authentication using Supabase to allow users to sign in and register with Google, GitHub, LinkedIn, and Facebook. New social users will be guided through a lightweight onboarding flow to complete their profile and select their user role.

## Functional Requirements
- **Social Auth Integration:** Configure and implement Supabase Auth for Google, GitHub, LinkedIn, and Facebook.
- **Unified UI Components:** Create reusable 'Social Login' buttons with consistent styling.
- **Onboarding Flow:** Detect if a social user is new and redirect them to a `Completion Form` page (`/auth/complete-profile`).
- **Profile Completion:** 
  - Allow users to select their role (`Agent` or `Client`).
  - Capture any additional required information (e.g., phone, display name).
- **UI Placement:**
  - Update `Auth Modals` to include social buttons.
  - Create a new `Login Page` (`/auth/login`) with a prominent social section.
  - Add social login triggers to the `SiteHeader`.

## Non-Functional Requirements
- **Security:** Ensure social auth tokens are handled securely via Supabase.
- **Performance:** Onboarding redirect should be seamless with minimal latency.
- **UX:** Provide clear feedback (loading states, error messages) during the OAuth flow.

## Acceptance Criteria
- [ ] Users can successfully log in with Google, GitHub, LinkedIn, and Facebook.
- [ ] New social users are correctly identified and sent to the onboarding page.
- [ ] Onboarding form persists the chosen role and profile details to the database.
- [ ] Returning social users are logged in and redirected to their respective dashboards.
- [ ] Social login buttons are responsive and follow the 'Luxe' design aesthetic.

## Out of Scope
- Implementation of email/password auth (assumed to be separate or existing).
- Support for social providers not listed above.
