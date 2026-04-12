# Implementation Plan: Project Refinement and Cross-Tab Sync

## Phase 1: Foundation & Design System Refinement

- [x] **Task 1.1:** Update `app/globals.css` with the complete refined palette and brand tokens.
- [ ] **Task 1.2:** Enhance the current UI library (`components/ui/`) if necessary for premium look.
- [x] **Task 1.3:** Setup the `BroadcastChannel` mechanism for cross-tab state synchronization (e.g., in a new `hooks/use-tab-sync.ts`). (daaafe7)

## Phase 2: Home Screen (Discover) Refinement

- [~] **Task 2.1:** Redesign the `SiteHeader` to match the navigation layout in `home_discover_screen`.
- [ ] **Task 2.2:** Update `app/page.tsx` and the `HeroSearch` component with the sanctuary styling.
- [ ] **Task 2.3:** Refine `PropertyGrid` and `PropertyCard` components to match the grid layout (including large featured cards).
- [ ] **Task 2.4:** Implement functional category filtering (All, House, Apartment, Villa, Penthouse) on the Home page.
- [ ] **Task 2.5:** Add the "Filters" button and connect it to the existing `FiltersModal`.

## Phase 3: Schedule Visit Screen Implementation

- [ ] **Task 3.1:** Create a new page `app/properties/[id]/schedule/page.tsx`.
- [ ] **Task 3.2:** Build an interactive calendar component (using a library like `react-day-picker` or from scratch).
- [ ] **Task 3.3:** Implement a time slot selector with mock availability data.
- [ ] **Task 3.4:** Create the visit confirmation form and integrate with Supabase (using `inquiries` table or equivalent).
- [ ] **Task 3.5:** Update `PropertyActions` on the property details page to link to the new schedule screen.

## Phase 4: Cross-Tab State Synchronization

- [ ] **Task 4.1:** Integrate `useTabSync` into `FavoriteButton` so favoriting/unfavoriting is synced across tabs.
- [ ] **Task 4.2:** Ensure auth state changes (login/logout) trigger a refresh or sync across all open tabs.
- [ ] **Task 4.3:** Verify the favorites list in the dashboard/saved homes also updates in real-time.

## Phase 5: Final Screen Refinements (Polishing)

- [ ] **Task 5.1:** Refine the `FiltersModal` UI based on `search_filters_screen`.
- [ ] **Task 5.2:** Polish the `Property Details` page (`app/properties/[id]/page.tsx`) for maximum design fidelity.
- [ ] **Task 5.3:** Final refinement of the `Agent Dashboard` and `User Profile` screens.
- [ ] **Task 5.4:** Comprehensive end-to-end testing and performance optimization.

## Verification Strategy

- **Design Review:** Side-by-side comparison of each screen with its `prd/resources/` design.
- **Cross-Tab Test:** Open the app in two tabs (A and B). Favorite a property in A, observe B. Log out from B, observe A.
- **Workflow Validation:** Schedule a visit for a property and verify it appears in the agent dashboard's inquiry/visit list.
- **Responsiveness Check:** Test all new and refined screens on multiple viewport sizes.
