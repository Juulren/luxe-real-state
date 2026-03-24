# Specification: Add/Edit Property Form

## Overview
Implement a comprehensive "Add New Property" form using Next.js 16 and React 19, following the provided UI design. The form will be a single-page scrollable interface divided into logical sections: Basic Information, Description, Gallery, Location, and Details.

## Functional Requirements

### 1. Form Structure & Layout
- A single-page scrollable form with a sticky header.
- Sections:
    - **Basic Information:** Title, Price, Status, Property Type.
    - **Description:** Rich text description field.
    - **Gallery:** Image upload and management (Main image + additional images).
    - **Location:** Address input and interactive map preview.
    - **Details:** Area, Year Built, Bedrooms, Bathrooms, Parking, and Amenities checkboxes.

### 2. Basic Information
- **Title:** Text input (Mandatory).
- **Price:** Numeric input with currency prefix (Mandatory).
- **Status:** Select dropdown (For Sale, For Rent, Sold).
- **Property Type:** Select dropdown (Apartment, House, Villa, Commercial).

### 3. Description
- Multi-line textarea for property description.
- Rich text formatting options (Bold, Italic, Bulleted List).
- Character counter (0 / 2000 characters).

### 4. Gallery
- Click-to-upload or drag-and-drop image area.
- Supported formats: JPG, PNG, WEBP.
- Mock upload logic with progress simulation.
- Ability to delete and edit uploaded images.
- Clearly mark the "Main" image.

### 5. Location
- **Address:** Text input (Mandatory).
- **Interactive Map Preview:** A map component (e.g., Leaflet or Google Maps) that updates based on the address.

### 6. Details
- **Area (m²):** Numeric input.
- **Year Built:** Numeric input (YYYY).
- **Bedrooms/Bathrooms/Parking:** Counter-style controls (+/-).
- **Amenities:** Checkbox list (Swimming Pool, Garden, Air Conditioning, Smart Home).

### 7. Actions
- **Save Draft:** Locally save the current form state.
- **Save Property (Submit):** Validate mandatory fields and "submit" the form (log the data for now).
- **Sticky Navigation (Mobile):** Fixed bottom bar on mobile with Cancel and Save buttons.

## Non-Functional Requirements
- **Responsive Design:** Mobile-first approach using Tailwind CSS.
- **Accessibility:** Semantic HTML and ARIA labels for all form controls.
- **Modern UI:** Consistent with the "Estates." design language.

## Acceptance Criteria
- [ ] The form matches the provided design resource (`screen.png`).
- [ ] Form data is correctly managed using native React State/FormData.
- [ ] Mandatory fields (Price, Address, Main Gallery Image) prevent submission if empty.
- [ ] The map component updates when an address is provided (or shows a default view).
- [ ] The "Mock Upload" simulates the upload process for the gallery.
- [ ] The form is fully responsive and looks good on mobile devices.

## Out of Scope
- Backend integration (API endpoints for saving properties).
- Real-time address validation/geocoding (simple interactive map component for now).
- Advanced image cropping/editing.
