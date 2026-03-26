# Specification: Supabase Configuration and Property Schema

## 1. Overview

This document outlines the requirements for configuring Supabase as the backend for the Luxe Real Estate application. This includes setting up the database connection, defining the schema for property listings, and enabling necessary PostgreSQL extensions.

## 2. Functional Requirements

### 2.1. Supabase Connection

- The application MUST connect to the Supabase backend using the credentials provided in the `.env.local` file.
- The connection MUST be established using the recommended "App Framework" method for Next.js.

### 2.2. Supabase CLI Integration

- The Supabase CLI MUST be linked to the project to manage database migrations.
- The linking MUST use the project information stored in the `.env.local` file.

### 2.3. Database Schema

The following tables MUST be created in the Supabase database:

#### 2.3.1. `properties` Table

This table will store the core information for each property listing.

| Column Name | Data Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | Primary Key, Default: `gen_random_uuid()` | Unique identifier for the property. |
| `title` | `text` | Not Null | The title of the property listing. |
| `description` | `text` | | A detailed description of the property. |
| `price` | `numeric` | Not Null, Check: `price > 0` | The listing price of the property. |
| `location` | `geometry(Point, 4326)` | | The geographic coordinates (latitude, longitude) of the property. |
| `slug` | `text` | Not Null, Unique | A URL-friendly slug generated from the title. |
| `created_at` | `timestamptz` | Not Null, Default: `now()` | Timestamp of when the record was created. |
| `updated_at` | `timestamptz` | Not Null, Default: `now()` | Timestamp of when the record was last updated. |

#### 2.3.2. `property_images` Table

This table will store multiple images for each property.

| Column Name | Data Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | Primary Key, Default: `gen_random_uuid()` | Unique identifier for the image. |
| `property_id` | `uuid` | Not Null, Foreign Key to `properties.id` | The property this image is associated with. |
| `image_url` | `text` | Not Null | The URL of the stored image. |
| `order` | `integer` | Not Null, Default: 0 | The display order of the image. |
| `created_at` | `timestamptz` | Not Null, Default: `now()` | Timestamp of when the record was created. |

#### 2.3.3. `amenities` Table

This table will be a master list of all possible amenities.

| Column Name | Data Type | Constraints | Description |
|---|---|---|---|
| `id` | `uuid` | Primary Key, Default: `gen_random_uuid()` | Unique identifier for the amenity. |
| `name` | `text` | Not Null, Unique | The name of the amenity (e.g., "Swimming Pool"). |
| `created_at` | `timestamptz` | Not Null, Default: `now()` | Timestamp of when the record was created. |

#### 2.3.4. `property_amenities` Table

This is a linking table to associate multiple amenities with a property.

| Column Name | Data Type | Constraints | Description |
|---|---|---|---|
| `property_id` | `uuid` | Primary Key, Foreign Key to `properties.id` | The property. |
| `amenity_id` | `uuid` | Primary Key, Foreign Key to `amenities.id` | The amenity. |

### 2.4. Slug Generation
- A database function and trigger MUST be created to automatically generate the `slug` from the `title` column whenever a new property is inserted or its title is updated.

## 3. Non-Functional Requirements

### 3.1. Geolocation
- The `postgis` PostgreSQL extension MUST be enabled in the Supabase project to support the `geometry` data type for the `location` column.

### 3.2. Image Storage
- Each property should have the capability to store at least 5 images. The UI and backend should enforce this where applicable.

## 4. Acceptance Criteria

- The Next.js application successfully connects to the Supabase database on startup.
- The Supabase CLI is successfully linked to the project, allowing `supabase db push` and `supabase db pull` commands to work.
- The `properties`, `property_images`, `amenities`, and `property_amenities` tables are created in the database.
- The `postgis` extension is enabled.
- A new property inserted into the `properties` table automatically gets a URL-friendly `slug`.
- Updating a property's `title` also updates its `slug`.

## 5. Out of Scope

- Implementation of the UI for uploading property images.
- Seeding the database with initial data.
- User interface for managing properties and amenities.
