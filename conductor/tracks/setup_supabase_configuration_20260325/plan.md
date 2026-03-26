# Implementation Plan: Supabase Configuration and Property Schema

## Phase 1: Supabase Project Setup

- [x] Task: Initialize Supabase project locally. 3a3c203
- [x] Task: Link the local project to the remote Supabase project using credentials from `.env.local`. f05e24b
- [x] Task: Verify the connection by running `supabase status`. f05e24b
- [x] Task: Conductor - User Manual Verification 'Phase 1: Supabase Project Setup' (Protocol in workflow.md) f05e24b

## Phase 2: Database Schema Implementation

- [x] Task: Create a new migration file for the initial schema. c45d3c8
- [ ] Task: Write Failing Tests (Red Phase)
    - [ ] Write a test that fails because the `properties` table does not exist.
- [ ] Task: Implement to Pass Tests (Green Phase)
    - [ ] Add the SQL script to the migration file to create the `properties` table as defined in `spec.md`.
    - [ ] Add the SQL script to create the `property_images` table.
    - [ ] Add the SQL script to create the `amenities` table.
    - [ ] Add the SQL script to create the `property_amenities` table.
- [ ] Task: Apply the migration to the local database using `supabase db push`.
- [ ] Task: Verify the tables are created correctly in the local Supabase Studio.
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Database Schema Implementation' (Protocol in workflow.md)

## Phase 3: Geolocation and Slug Generation

- [ ] Task: Write Failing Tests (Red Phase)
    - [ ] Write a test that fails because the `postgis` extension is not enabled.
- [ ] Task: Implement to Pass Tests (Green Phase)
    - [ ] Create a new migration to enable the `postgis` extension.
- [ ] Task: Write Failing Tests (Red Phase)
    - [ ] Write a test that inserts a new property and fails because the `slug` is not automatically generated.
- [ ] Task: Implement to Pass Tests (Green Phase)
    - [ ] Create a migration with a SQL function and trigger to auto-generate the `slug` from the `title`.
- [ ] Task: Apply the migrations.
- [ ] Task: Verify the `postgis` extension is active and the `slug` is generated on insert/update.
- [ ] Task: Conductor - User Manual Verification 'Phase 3: Geolocation and Slug Generation' (Protocol in workflow.md)

## Phase 4: Next.js Integration

- [ ] Task: Write Failing Tests (Red Phase)
    - [ ] Write an integration test in the Next.js app that fails to connect to the Supabase instance.
- [ ] Task: Implement to Pass Tests (Green Phase)
    - [ ] Install the Supabase client library for Next.js (`@supabase/ssr`).
    - [ ] Configure the Supabase client in the Next.js application using the variables from `.env.local`.
- [ ] Task: Refactor (Optional but Recommended)
    - [ ] Ensure the Supabase client is initialized in a clean and reusable way.
- [ ] Task: Run the integration test to confirm the connection is successful.
- [ ] Task: Conductor - User Manual Verification 'Phase 4: Next.js Integration' (Protocol in workflow.md)
