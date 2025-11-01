import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY

// Validate environment variables
if (!supabaseUrl || !supabaseAnonKey) {
  console.error('⚠️ Missing Supabase environment variables!')
  console.error('Please create a .env file in the project root with:')
  console.error('  REACT_APP_SUPABASE_URL=your_project_url')
  console.error('  REACT_APP_SUPABASE_ANON_KEY=your_anon_key')
  console.error('Make sure to restart the dev server after adding .env file')
}

// Create a unique storage key to prevent conflicts with other Supabase instances
// This helps avoid the "Multiple GoTrueClient instances" warning
const getStorageKey = () => {
  if (supabaseUrl) {
    // Create a unique key based on the project URL
    const urlHash = supabaseUrl
      .replace(/https?:\/\//, '')
      .replace(/\./g, '-')
      .substring(0, 30)
    return `moodsong-app-${urlHash}-auth-token`
  }
  return 'moodsong-app-auth-token'
}

// Create Supabase client with explicit configuration to prevent multiple instances
// Using a module-level variable ensures singleton behavior (ES6 modules are already singletons)
const supabase = createClient(
  supabaseUrl || '',
  supabaseAnonKey || '',
  {
    auth: {
      storage: typeof window !== 'undefined' ? window.localStorage : undefined,
      storageKey: getStorageKey(),
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
      flowType: 'pkce', // Recommended for better security
    },
    global: {
      headers: {
        'x-client-info': 'moodsong-app',
      },
    },
  }
)

export { supabase }
