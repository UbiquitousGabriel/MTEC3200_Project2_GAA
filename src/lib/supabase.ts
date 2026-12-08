import './polyfills';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

/**
 * The connection to the HereToHelp database on Supabase.
 * The URL and public key come from .env.local (never typed into the code).
 * On Vercel they are set under Settings → Environment Variables.
 */
const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;

/** False when .env.local is missing, so the app can say so instead of failing quietly. */
export const isConfigured = Boolean(url && key);

export const supabase = createClient(url || 'https://not-configured.supabase.co', key || 'not-configured', {
  auth: {
    storage: AsyncStorage, // keeps you signed in after closing the app (localStorage on the web)
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
});
