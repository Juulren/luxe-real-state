-- Migration to add address column and seed 100 mock properties
ALTER TABLE properties ADD COLUMN IF NOT EXISTS address TEXT;

-- Seed function to generate data
DO $$
DECLARE
    i INTEGER;
    prop_id UUID;
    titles TEXT[] := ARRAY['Modern', 'Luxury', 'Minimalist', 'Classic', 'Contemporary', 'Rustic', 'Elegant', 'Urban', 'Spacious', 'Cozy'];
    types TEXT[] := ARRAY['House', 'Apartment', 'Villa', 'Penthouse', 'Studio'];
    locations TEXT[] := ARRAY['Beverly Hills, CA', 'Manhattan, NY', 'Miami Beach, FL', 'Seattle, WA', 'Austin, TX', 'Chicago, IL', 'San Francisco, CA', 'Portland, OR', 'Vancouver, BC', 'London, UK'];
    images TEXT[] := ARRAY[
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1518780664697-55e3ad937233?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=1200&auto=format&fit=crop'
    ];
BEGIN
    FOR i IN 1..100 LOOP
        INSERT INTO properties (
            title,
            description,
            price,
            beds,
            baths,
            area,
            type,
            status,
            badge,
            address,
            main_image,
            location
        ) VALUES (
            titles[1 + (i % 10)] || ' ' || types[1 + (i % 5)] || ' #' || i,
            'This stunning ' || lower(types[1 + (i % 5)]) || ' features high-end finishes and incredible views in a prime location.',
            (100000 + (random() * 5000000))::numeric,
            1 + (i % 6),
            1 + (i % 4),
            50 + (random() * 500)::numeric,
            types[1 + (i % 5)],
            CASE WHEN (i % 3) = 0 THEN 'For Rent' ELSE 'For Sale' END,
            CASE WHEN (i % 7) = 0 THEN 'Exclusive' WHEN (i % 11) = 0 THEN 'New Arrival' ELSE 'None' END,
            (100 + i) || ' ' || titles[1 + (random() * 9)::int] || ' St, ' || locations[1 + (i % 10)],
            images[1 + (i % 10)],
            ST_SetSRID(ST_MakePoint(-122.4194 + (random() * 2), 37.7749 + (random() * 2)), 4326)
        ) RETURNING id INTO prop_id;

        -- Add extra images for variety
        INSERT INTO property_images (property_id, image_url, "order")
        VALUES 
            (prop_id, images[1 + ((i + 1) % 10)], 1),
            (prop_id, images[1 + ((i + 2) % 10)], 2);
    END LOOP;
END $$;
