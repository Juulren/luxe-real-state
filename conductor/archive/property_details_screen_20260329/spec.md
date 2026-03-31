# Specification: Property Details Screen

## Overview
Implement a comprehensive "Property Details" screen that provides detailed information about a real estate listing. This screen will be publicly accessible and fetch real-time data from Supabase. It will feature interactive elements such as favoriting, sharing, and contact/scheduling forms within modal windows.

## Functional Requirements
- **Public Accessibility:** The property details must be viewable by any visitor, including those not logged in.
- **Dynamic Data Fetching:** Property information (title, price, description, images, location, features, etc.) must be retrieved dynamically from the Supabase `properties` table.
- **Image Gallery:** A responsive gallery or carousel to showcase property images (from the `images` array in the database).
- **Property Information Display:**
    - Detailed header with price, title, and location.
    - Key specifications (beds, baths, area).
    - Description and amenities.
- **Interactive Features:**
    - **Favorite/Save:** Toggle the favorite status of a property (requires authentication).
    - **Share:** Provide a mechanism to copy the property's URL or share it via common platforms.
    - **Contact Agent / Schedule Visit:** Clicking these CTA buttons should open a modal form for the user to submit their inquiry or booking request.
- **Contact/Schedule Modal:**
    - A reusable modal component.
    - Form fields for name, email, phone, and message/date.
    - Validation for required fields and proper email format.
    - Submit data to a Supabase table (e.g., `inquiries`).
    - Success/Error feedback to the user.

## Non-Functional Requirements
- **Performance:** Optimized image loading (using `next/image`).
- **SEO:** Dynamic metadata (title, description, Open Graph tags) for each property page.
- **Responsiveness:** Seamless layout adjustment across mobile, tablet, and desktop.
- **Design Consistency:** Adhere to the 'LuxeEstate' branding (Inter font, Nordic/Mosque color palette) as seen in existing project components.

## Acceptance Criteria
- [ ] A dynamic route `app/properties/[id]/page.tsx` exists and renders correctly.
- [ ] Property data is successfully fetched and displayed from Supabase.
- [ ] The "Favorite" button correctly reflects and updates the user's saved status.
- [ ] The "Share" button works as expected.
- [ ] Modal forms appear for "Contact Agent" and "Schedule Visit" and successfully submit data to the backend.
- [ ] The screen is fully responsive and matches the project's design language.

## Out of Scope
- Advanced property comparisons.
- Interactive maps (unless simple static markers are used).
- Real-time chat with agents (inquiries are form-based).
