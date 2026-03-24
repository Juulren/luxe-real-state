# Specification: Setup Supabase Configuration

## Overview
This track focuses on the initial configuration and integration of Supabase into the Luxe Real Estate application. It leverages existing environment variables in `.env.local` to establish a connection using the Next.js framework pattern and links the Supabase MCP for migration management. The track also includes defining the core database schema for properties and profiles to support high-quality listings with multiple images, geolocation, and amenities.

## Functional Requirements
- **Supabase Integration:**
  - Establish a secure connection to Supabase using `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from `.env.local`.
  - Link the Supabase MCP using the project information available in `.env.local`.
- **Database Schema (Supabase/PostgreSQL):**
  - **Profiles Table:** Create a table to store agent/user profiles with Row Level Security (RLS) policies.
  - **Properties Table:** Create a comprehensive table for property listings including:
    - Basic info: Title, description, price, type, status.
    - **Multiple Images:** Support for at least 5 images per property (e.g., as a JSONB array or related table).
    - **Geolocation:** Store latitude and longitude for mapping.
    - **Amenities:** List of features (e.g., Pool, Gym, Parking).
    - **Slug:** A unique, URL-friendly string for SEO-optimized navigation.
  - **RLS Policies:** Initialize basic security policies for read/write access.
- **Resource Documentation:**
  - Create `prd/features/resources/home_discover_screen/SCREEN.PNG` (placeholder/structure).
  - Create `prd/resources/property_details_screen` (placeholder/structure) to document the data requirements for the property details view.

## Non-Functional Requirements
- **Type Safety:** Generate and integrate TypeScript definitions for the Supabase database schema.
- **SEO Optimization:** Ensure the `slug` field is correctly utilized for property detail routes.
- **Performance:** Optimize the property schema for efficient querying of multiple images and amenities.

## Acceptance Criteria
- [ ] Supabase client is successfully initialized and exported in `lib/supabase.ts`.
- [ ] Supabase MCP is linked and ready for migrations.
- [ ] Database schema (profiles, properties) is defined and applied via migrations.
- [ ] Property schema includes fields for slug, geolocation, amenities, and >= 5 images.
- [ ] RLS policies are active and correctly restrict/allow access.
- [ ] Resource files for Home Discover and Property Details screens are created in the `prd/` directory.

## Out of Scope
- Frontend UI implementation for the property listing screens (this track focuses on configuration and data structure).
- Real-time subscription setup (unless required for basic property status updates).
