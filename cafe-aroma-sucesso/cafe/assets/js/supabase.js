window.CafeSupabase = (function() {
  var SUPABASE_URL = 'https://wzgtjyqhysbnehtlfkvv.supabase.co';
  var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind6Z3RqeXFoeXNibmVodGxma3Z2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzczOTI3MTMsImV4cCI6MjA5Mjk2ODcxM30.mzQAPi3tHOWe70CoYFxT6GGe9gIqXXvS9ltFcJSKKjU';

  var configured =
    SUPABASE_URL &&
    SUPABASE_ANON_KEY &&
    SUPABASE_URL.indexOf('COLE_SUA_') !== 0 &&
    SUPABASE_ANON_KEY.indexOf('COLE_SUA_') !== 0;

  var client = configured
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      })
    : null;

  async function initializeAuth() {
    if (!client) return null;
    var response = await client.auth.getSession();
    if (response.error) {
      throw response.error;
    }
    return response.data.session;
  }

  async function getUser() {
    if (!client) return null;
    var response = await client.auth.getUser();
    if (response.error) {
      return null;
    }
    return response.data.user || null;
  }

  async function requireAuth(redirectTo) {
    await initializeAuth();
    var user = await getUser();
    if (!user) {
      window.location.replace(redirectTo || 'login.html');
      return null;
    }
    return user;
  }

  async function signOut(redirectTo) {
    if (!client) {
      window.location.replace(redirectTo || 'login.html');
      return;
    }
    await client.auth.signOut();
    window.location.replace(redirectTo || 'login.html');
  }

  function getResetRedirectUrl() {
  return window.location.origin + '/nova-senha.html';
}

  return {
    SUPABASE_URL: SUPABASE_URL,
    SUPABASE_ANON_KEY: SUPABASE_ANON_KEY,
    client: client,
    isConfigured: function() { return configured; },
    initializeAuth: initializeAuth,
    getUser: getUser,
    requireAuth: requireAuth,
    signOut: signOut,
    getResetRedirectUrl: getResetRedirectUrl,
  };
})();
