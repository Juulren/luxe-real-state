-- Seed 20 mock users into auth.users and public.profiles
DO $$
DECLARE
    i INTEGER;
    new_user_id UUID;
    names TEXT[] := ARRAY['Emma Thompson', 'Liam Neeson', 'Olivia Wilde', 'Noah Centineo', 'Ava DuVernay', 'William Dafoe', 'Sophia Loren', 'James Dean', 'Isabella Rossellini', 'Benjamin Franklin', 'Charlotte Bronte', 'Lucas Hedges', 'Amelia Earhart', 'Henry Cavill', 'Mia Farrow', 'Alexander Skarsgard', 'Evelyn Waugh', 'Sebastian Stan', 'Abigail Breslin', 'Daniel Kaluuya'];
    roles TEXT[] := ARRAY['Agent', 'Client'];
    locations TEXT[] := ARRAY['London', 'New York', 'Los Angeles', 'Chicago', 'Miami', 'San Francisco', 'Paris', 'Berlin', 'Tokyo', 'Sydney'];
BEGIN
    FOR i IN 1..20 LOOP
        new_user_id := gen_random_uuid();
        
        -- Insert into auth.users
        -- We use a dummy encrypted password 'password123'
        INSERT INTO auth.users (
            id,
            instance_id,
            email,
            encrypted_password,
            email_confirmed_at,
            raw_app_meta_data,
            raw_user_meta_data,
            is_super_admin,
            role,
            aud,
            confirmation_token,
            recovery_token,
            email_change_token_new,
            email_change
        ) VALUES (
            new_user_id,
            '00000000-0000-0000-0000-000000000000',
            'mockuser' || i || '@test.com',
            crypt('password123', gen_salt('bf')),
            now(),
            '{"provider":"email","providers":["email"]}',
            jsonb_build_object('full_name', names[i]),
            false,
            'authenticated',
            'authenticated',
            '',
            '',
            '',
            ''
        ) ON CONFLICT (email) DO NOTHING;

        -- Insert into public.profiles
        INSERT INTO public.profiles (
            id,
            full_name,
            email,
            role,
            location
        ) VALUES (
            new_user_id,
            names[i],
            'mockuser' || i || '@test.com',
            roles[1 + (i % 2)],
            locations[1 + (i % 10)]
        ) ON CONFLICT (email) DO NOTHING;
    END LOOP;
END $$;
