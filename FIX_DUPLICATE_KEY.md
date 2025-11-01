# Fix for "duplicate key value violates unique constraint 'profiles_pkey'"

## What Causes This Error?

This error occurs when:
1. The trigger tries to create a profile that already exists
2. The app tries to manually create a profile that was already created by the trigger
3. Multiple signup attempts or race conditions

## Solution

### Option 1: Update the Trigger Function (Recommended)

Run this SQL in your Supabase SQL Editor to fix the trigger:

```sql
-- Update the trigger function to check if profile exists first
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  -- Check if profile already exists before inserting
  IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE id = NEW.id) THEN
    INSERT INTO public.profiles (id, first_name, last_name)
    VALUES (
      NEW.id,
      NEW.raw_user_meta_data->>'first_name',
      NEW.raw_user_meta_data->>'last_name'
    );
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

### Option 2: Clean Up Existing Duplicates

If you already have duplicate entries causing issues:

1. **Check for duplicates:**
   ```sql
   SELECT id, COUNT(*) 
   FROM public.profiles 
   GROUP BY id 
   HAVING COUNT(*) > 1;
   ```

2. **Remove duplicates** (keep the most recent one):
   ```sql
   DELETE FROM public.profiles
   WHERE id IN (
     SELECT id FROM (
       SELECT id, ROW_NUMBER() OVER (PARTITION BY id ORDER BY created_at DESC) as rn
       FROM public.profiles
     ) t WHERE rn > 1
   );
   ```

### Option 3: Re-run Updated Migration

The updated `supabase-migration.sql` file now includes the fix. You can:

1. Run the entire migration again (it will safely drop and recreate everything)
2. Or just run the function update from Option 1 above

## Why This Happens

- The trigger `on_auth_user_created` fires when a new user signs up
- Sometimes the app also tries to manually create a profile
- If both happen, you get a duplicate key error
- The fix ensures the trigger checks for existing profiles before inserting

## Testing

After applying the fix:

1. Try signing up a new user
2. Check that only ONE profile is created
3. Check that the Profile page loads without errors

## Prevention

The updated code now:
- Uses `upsert` in the Profile component (instead of `insert`)
- Checks for existing profiles in the trigger function
- Handles duplicate errors gracefully

