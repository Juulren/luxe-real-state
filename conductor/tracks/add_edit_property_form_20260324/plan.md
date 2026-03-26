# Implementation Plan: Add/Edit Property Form

## Phase 1: Foundations & Scaffolding
- [x] Task: Create new page and layout for property form. (bcc6a8e)
    - [ ] Setup `app/dashboard/properties/add/page.tsx` and `app/dashboard/properties/add/layout.tsx`.
    - [ ] Define the overall page structure with the sticky header and mobile navigation.
    - [ ] **TDD:** Write tests to verify the page renders with the correct header and sections.
- [~] Task: Implement Base UI Components (shadcn/ui).
    - [ ] Install/Ensure necessary shadcn components are available (Input, Select, Textarea, Checkbox, Button, Card, Label).
    - [ ] Create specialized sub-components for the form sections (e.g., `BasicInfoSection`, `DescriptionSection`, etc.).
    - [ ] **TDD:** Verify base components render correctly with expected props.
- [ ] Task: Conductor - User Manual Verification 'Foundations & Scaffolding' (Protocol in workflow.md)

## Phase 2: Core Form Sections (Basic Info, Description, Details)
- [ ] Task: Implement Basic Information Section.
    - [ ] Add Title, Price, Status, and Property Type inputs.
    - [ ] **TDD:** Write tests for input state changes and formatting (e.g., price prefix).
- [ ] Task: Implement Description Section with Rich Text.
    - [ ] Add multi-line textarea with character counter.
    - [ ] Add rich text formatting buttons (Bold, Italic, Bullets).
    - [ ] **TDD:** Verify character counter updates and formatting buttons trigger expected state changes.
- [ ] Task: Implement Details Section (Numeric & Counter controls).
    - [ ] Add Area and Year Built inputs.
    - [ ] Implement +/- counter controls for Bedrooms, Bathrooms, and Parking.
    - [ ] Add Amenities checkbox list.
    - [ ] **TDD:** Verify counter buttons increment/decrement values and checkboxes toggle state.
- [ ] Task: Conductor - User Manual Verification 'Core Form Sections' (Protocol in workflow.md)

## Phase 3: Interactive Components (Gallery & Location)
- [ ] Task: Implement Gallery Section with Mock Upload.
    - [ ] Create the drag-and-drop upload area.
    - [ ] Implement mock upload logic with progress bar simulation.
    - [ ] Create image preview cards with Delete/Edit/Main tag functionality.
    - [ ] **TDD:** Verify images can be "uploaded" (added to state) and deleted.
- [ ] Task: Implement Location Section with Interactive Map.
    - [ ] Add Address input field.
    - [ ] Integrate a basic map component (e.g., Leaflet) that shows a location marker.
    - [ ] **TDD:** Verify map component renders and responds to coordinate/address state changes.
- [ ] Task: Conductor - User Manual Verification 'Interactive Components' (Protocol in workflow.md)

## Phase 4: Form Actions & Validation
- [ ] Task: Implement Form Validation Logic.
    - [ ] Add validation to ensure mandatory fields (Title, Price, Address, Main Image) are present.
    - [ ] Implement error messaging for empty mandatory fields.
    - [ ] **TDD:** Write tests to confirm form submission is blocked and errors are shown for missing mandatory data.
- [ ] Task: Implement Save Actions (Draft & Submit).
    - [ ] Add logic for "Save Draft" to persist state locally (e.g., localStorage or just console log for now).
    - [ ] Add logic for "Save Property" to "submit" the form data.
    - [ ] **TDD:** Verify the final form data object contains all the inputs from all sections.
- [ ] Task: Conductor - User Manual Verification 'Form Actions & Validation' (Protocol in workflow.md)
