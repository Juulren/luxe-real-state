# Refinement & Measurement Task Plan

## Background & Motivation
An analysis of the codebase relative to the product requirements (`prd/resources`) and previous historical tracks (`conductor/archive`) identified several safe refinement opportunities. These focus on Component Reusability, Architecture & Next.js Best Practices, and Code Cleanup, while preserving all existing product features.

## Scope & Impact
1. **Component Reusability (UI):** Consolidate repetitive deletion dialogs (`delete-user-dialog.tsx`, `delete-property-dialog.tsx`) into a single, reusable `ConfirmDialog` component.
2. **Code Cleanup (Structure):** Reorganize the fragmented filter components (`location-filter.tsx`, `price-range-filter.tsx`, `property-type-filter.tsx`, `specs-filter.tsx`) into a dedicated `components/filters/` directory.
3. **Architecture (Security & Next.js Best Practices):** Refactor `lib/user-actions.ts` to utilize Next.js Server Actions (`"use server"`) and `createServerSupabaseClient()` from `lib/supabase.ts`, rather than relying on the standard client-side browser client.

## Proposed Solution & Implementation Steps

### Phase 1: Reusability - Generic ConfirmDialog
- Create `components/ui/confirm-dialog.tsx` that accepts title, description, variant, and confirmation callbacks.
- Update `components/delete-user-dialog.tsx` to wrap `ConfirmDialog`.
- Update `components/delete-property-dialog.tsx` to wrap `ConfirmDialog`.
- Verify the behavior of user and property deletions.

### Phase 2: Structural Cleanup - Filters
- Create `components/filters/` directory.
- Move `location-filter.tsx`, `price-range-filter.tsx`, `property-type-filter.tsx`, and `specs-filter.tsx` into the new directory.
- Update all import paths across the application (e.g., in `app/properties/page.tsx` or `components/property-filters.tsx`).

### Phase 3: Architectural Refinement - Server Actions
- Add `"use server"` directive to `lib/user-actions.ts`.
- Replace instances of `getSupabaseClient()` with `createServerSupabaseClient()` inside `lib/user-actions.ts`.
- Ensure components importing from `lib/user-actions.ts` correctly handle async Server Actions. Note: Existing components calling these functions may need to wrap them in `useTransition` if they expect client-side loading states. If they already `await` the functions, they should work natively.

## Verification
- Run `npm run lint` to ensure no import errors exist.
- Run `npm run build` to confirm bundle sizes are unaffected or reduced.
- Run the test suite `npm run test` to verify the modified dialogs and server actions don't break existing tests.