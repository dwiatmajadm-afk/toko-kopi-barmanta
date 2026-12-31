/* Do not commit Supabase credentials. Inject these values in the deployment environment. */
window.BARMANTA_SUPABASE = Object.freeze({
  url: 'REPLACE_WITH_SUPABASE_PROJECT_URL',
  anonKey: 'REPLACE_WITH_SUPABASE_ANON_OR_PUBLISHABLE_KEY'
});
