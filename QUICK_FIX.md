# Quick Fix for "relation 'public.profiles' does not exist"

## If you're getting this error, follow these steps:

### Step 1: Run the Simplified Migration

1. Open your Supabase Dashboard
2. Go to **SQL Editor**
3. Click **New Query**
4. Copy and paste this entire script:

```sql
-- Create profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  first_name TEXT,
  last_name TEXT,
  username TEXT UNIQUE,
  bio TEXT,
  avatar_url TEXT,
  favorite_genre TEXT,
  favorite_artist TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Function to auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, first_name, last_name)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'first_name',
    NEW.raw_user_meta_data->>'last_name'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update timestamp
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc'::text, NOW());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for profile updates
DROP TRIGGER IF EXISTS on_profile_updated ON public.profiles;
CREATE TRIGGER on_profile_updated
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();
```

5. Click **RUN** (or press Ctrl+Enter)
6. You should see "Success. No rows returned"

### Step 2: Refresh Schema Cache

Still in SQL Editor, run this command:

```sql
NOTIFY pgrst, 'reload schema';
```

Click **RUN** again.

### Step 3: Verify Table Exists

1. In Supabase dashboard, go to **Table Editor** (left sidebar)
2. You should see **profiles** in the list
3. If you see it, you're done! Refresh your app

### Step 4: Test

1. Go back to your React app
2. Try accessing the Profile page
3. It should work now!

## Why This Happens

The error occurs when:
- The migration hasn't been run yet
- The table creation failed partway through
- The schema cache hasn't been refreshed after creating the table

## Still Having Issues?

1. Check the Supabase dashboard → **Table Editor** - do you see the `profiles` table?
2. If yes: The table exists, just refresh schema cache (Step 2)
3. If no: Run Step 1 again and make sure you see "Success" message

