# Implementation Plan: Add/Edit Property Form

## Phase 1: Foundations & Scaffolding [checkpoint: 2912abb]
- [x] Task: Create new page and layout for property form. (bcc6a8e)
    - [x] Setup `app/dashboard/properties/add/page.tsx` and `app/dashboard/properties/add/layout.tsx`.
    - [x] Define the overall page structure with the sticky header and mobile navigation.
    - [x] **TDD:** Write tests to verify the page renders with the correct header and sections.
- [x] Task: Implement Base UI Components (shadcn/ui).
    - [x] Install/Ensure necessary shadcn components are available (Input, Select, Textarea, Checkbox, Button, Card, Label).
    - [x] Create specialized sub-components for the form sections (e.g., `BasicInfoSection`, `DescriptionSection`, etc.).
    - [x] **TDD:** Verify base components render correctly with expected props.
- [x] Task: Conductor - User Manual Verification 'Foundations & Scaffolding' (Protocol in workflow.md) (2912abb)

## Phase 2: Core Form Sections (Basic Info, Description, Details) [checkpoint: 40270f8]
- [x] Task: Implement Basic Information Section.
    - [x] Add Title, Price, Status, and Property Type inputs.
    - [x] **TDD:** Write tests for input state changes and formatting (e.g., price prefix).
- [x] Task: Implement Description Section with Rich Text.
    - [x] Add multi-line textarea with character counter.
    - [x] Add rich text formatting buttons (Bold, Italic, Bullets).
    - [x] **TDD:** Verify character counter updates and formatting buttons trigger expected state changes.
- [x] Task: Implement Details Section (Numeric & Counter controls).
    - [x] Add Area and Year Built inputs.
    - [x] Implement +/- counter controls for Bedrooms, Bathrooms, and Parking.
    - [x] Add Amenities checkbox list.
    - [x] **TDD:** Verify counter buttons increment/decrement values and checkboxes toggle state.
- [x] Task: Conductor - User Manual Verification 'Core Form Sections' (Protocol in workflow.md) (40270f8)

## Phase: Review Fixes
- [x] Task: Apply review suggestions (4f8b4fa)

## Phase 3: Interactive Components (Gallery & Location) [checkpoint: c0b9648]
- [x] Task: Implement Gallery Section with Mock Upload. (80493f7)
    - [x] Create the drag-and-drop upload area.
    - [x] Implement mock upload logic with progress bar simulation.
    - [x] Create image preview cards with Delete/Edit/Main tag functionality.
    - [x] **TDD:** Verify images can be "uploaded" (added to state) and deleted.
- [x] Task: Implement Location Section with Interactive Map. (d5e8f40)
    - [x] Add Address input field.
    - [x] Integrate a basic map component (e.g., Leaflet) that shows a location marker.
    - [x] **TDD:** Verify map component renders and responds to coordinate/address state changes.
- [x] Task: Conductor - User Manual Verification 'Interactive Components' (Protocol in workflow.md) (c0b9648)

## Phase 4: Form Actions & Validation [checkpoint: 0ab7c74]
- [x] Task: Implement Form Validation Logic. (7aba5c4)
    - [x] Add validation to ensure mandatory fields (Title, Price, Address, Main Image) are present.
    - [x] Implement error messaging for empty mandatory fields.
    - [x] **TDD:** Write tests to confirm form submission is blocked and errors are shown for missing mandatory data.
- [x] Task: Implement Save Actions (Draft & Submit). (7aba5c4)
    - [x] Add logic for "Save Draft" to persist state locally (e.g., localStorage or just console log for now).
    - [x] Add logic for "Save Property" to "submit" the form data.
    - [x] **TDD:** Verify the final form data object contains all the inputs from all sections.
- [x] Task: Conductor - User Manual Verification 'Form Actions & Validation' (Protocol in workflow.md) (0ab7c74)
