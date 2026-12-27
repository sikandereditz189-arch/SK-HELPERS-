import {createClient} from '@supabase/supabase-js';
const url=import.meta.env.VITE_SUPABASE_URL,key=import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
// PKCE puts the email-link code in the query string, so it does not clash with HashRouter.
export const supabase=url&&key?createClient(url,key,{auth:{flowType:'pkce'}}):null;
