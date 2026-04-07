# Implementation Plan: User Profile Screen

## Phase 1: Foundation & Profile Header
- [x] Task: Set up User Profile page route and initial shell. [72c9463]
    - [x] Create `/profile` page component.
    - [x] Add basic navigation links to the header if not present.
- [x] Task: Profile Data Integration. [30cfaeb]
    - [x] Write tests for fetching user data from Supabase `profiles` table.
    - [x] Implement `getProfile` server action or hook.
- [x] Task: Build Profile Header UI. [6b06874]
    - [x] Write tests for header layout and data display.
    - [x] Build responsive header component using Shadcn/UI.
- [ ] Task: Conductor - User Manual Verification 'Phase 1: Foundation & Profile Header' (Protocol in workflow.md)

## Phase 2: Saved Properties Management
- [ ] Task: Saved Properties Grid.
    - [ ] Write unit tests for property grid with pagination.
    - [ ] Implement `SavedPropertiesGrid` component.
- [ ] Task: Favorites Logic Integration.
    - [ ] Write tests for removing properties from favorites.
    - [ ] Implement "Remove from Favorites" functionality.
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Saved Properties Management' (Protocol in workflow.md)

## Phase 3: Visits & Preferences
- [ ] Task: Scheduled Visits List.
    - [ ] Write unit tests for visit list display.
    - [ ] Implement `ScheduledVisitsList` component.
- [ ] Task: Visit Management Actions.
    - [ ] Write tests for rescheduling logic.
    - [ ] Implement reschedule action.
- [ ] Task: Account Preferences Form.
    - [ ] Write unit tests for preferences form validation and submission.
    - [ ] Implement `AccountPreferences` component.
- [ ] Task: Conductor - User Manual Verification 'Phase 3: Visits & Preferences' (Protocol in workflow.md)

## Phase 4: Profile Interactions & Refinement
- [ ] Task: Edit Profile Functionality.
    - [ ] Write tests for updating profile name and location.
    - [ ] Implement edit profile form and server action.
- [ ] Task: Avatar Upload System.
    - [ ] Write tests for avatar file upload and storage update.
    - [ ] Implement `AvatarUpload` component and Supabase Storage integration.
- [ ] Task: Final Polishing & Responsive Audit.
    - [ ] Verify mobile layout across all tabs.
    - [ ] Finalize UI transitions and success/error feedback.
- [ ] Task: Conductor - User Manual Verification 'Phase 4: Profile Interactions & Refinement' (Protocol in workflow.md)

## Phase: Review Fixes
- [x] Task: Apply review suggestions [66dc99e]
