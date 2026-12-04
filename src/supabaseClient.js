import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Initialize the Supabase client.
// We use a dummy URL and key if they aren't provided yet so the app doesn't crash on load,
// but auth and data fetching will fail until these are set in .env.local
export const supabase = createClient(
  supabaseUrl || 'https://xyzcompany.supabase.co',
  supabaseAnonKey || 'public-anon-key'
)
