# Supabase Setup Instructions

## Step 1: Create Your Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and sign in
2. Click "New Project"
3. Fill in:
   - **Name**: moodsong-app (or any name you prefer)
   - **Database Password**: Choose a strong password (save it!)
   - **Region**: Choose closest to your users
4. Wait 2-3 minutes for the project to be created

## Step 2: Get Your Credentials

1. In your Supabase dashboard, click **Settings** (gear icon in sidebar)
2. Click **API**
3. Copy these two values:
   - **Project URL** (under "Project URL")
   - **anon public** key (under "Project API keys")

## Step 3: Create .env File

1. In your project root folder, create a file named `.env`
2. Add these lines (replace with your actual values):

```env
REACT_APP_SUPABASE_URL=https://your-project-id.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your-anon-key-here
REACT_APP_YOUTUBE_API_KEY=your-youtube-key
```

3. **Important**: After creating/updating `.env`, you MUST restart your development server:
   ```bash
   # Stop the server (Ctrl+C)
   npm start
   ```

## Step 4: Run Database Migration

**IMPORTANT**: If you get an error about "relation does not exist", try the simplified migration first (see below).

### Option A: Standard Migration (Recommended)

1. In Supabase dashboard, click **SQL Editor** (in left sidebar)
2. Click **New Query**
3. Open the file `supabase-migration.sql` from your project
4. Copy ALL the contents
5. Paste into the SQL Editor
6. Click **RUN** (or press Ctrl+Enter)
7. You should see "Success. No rows returned"

### Option B: Simplified Migration (If Option A Fails)

If you get error "42P01: relation 'public.profiles' does not exist":

1. In SQL Editor, click **New Query**
2. Open the file `supabase-migration-simple.sql` from your project
3. Copy ALL the contents
4. Paste into the SQL Editor
5. Click **RUN**
6. This will create the table first, then add policies and triggers

## Step 5: Refresh Schema Cache (IMPORTANT!)

After running the migration, you need to refresh PostgREST's schema cache:

### Option A: Using SQL (Recommended)
In the SQL Editor, run this command:
```sql
NOTIFY pgrst, 'reload schema';
```

### Option B: Using Dashboard
1. Go to **Settings** → **API**
2. Scroll down and click **Reload schema cache** button
3. Wait a few seconds

### Option C: Restart PostgREST (if above doesn't work)
1. Go to **Settings** → **Database**
2. Scroll to **Connection pooling**
3. Or simply wait 1-2 minutes - Supabase auto-refreshes periodically

## Step 6: Verify Table Exists

1. In Supabase dashboard, go to **Table Editor** (in left sidebar)
2. You should see **profiles** table listed
3. If you don't see it, go back to Step 4 and run the migration again

## Step 7: Test the Application

1. Start your React app:
   ```bash
   npm start
   ```
2. Open http://localhost:3000
3. Try signing up with a new account
4. Check the Supabase dashboard → **Authentication** → **Users** - you should see your user
5. Check **Table Editor** → **profiles** - a profile should be automatically created

## Troubleshooting

### Error: "Could not find the table 'public.profiles' in the schema cache"

**Solution**: Refresh the schema cache (Step 5 above)

### Error: "relation 'profiles' does not exist"

**Solution**: Run the migration SQL again (Step 4)

### Error: "Invalid API key"

**Solution**: 
- Check your `.env` file has correct values
- Make sure you copied the **anon public** key (not service_role key)
- Restart your dev server after updating `.env`

### Error: "Multiple GoTrueClient instances"

**Solution**: This is fixed in the latest code. Clear your browser cache/localStorage:
1. Open DevTools (F12)
2. Application → Local Storage
3. Clear all entries
4. Refresh the page

### Profile page shows "Database setup required"

**Solution**: Run the migration SQL and refresh schema cache

## Still Having Issues?

1. Check browser console (F12) for specific error messages
2. Check Supabase dashboard → **Logs** for server-side errors
3. Verify your `.env` file is in the project root (not in src/)
4. Make sure you restarted the dev server after creating `.env`

