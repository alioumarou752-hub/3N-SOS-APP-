
(function () {
  "use strict";

  if (window.supabaseClient) {
    return;
  }

  if (!window.APP_CONFIG) {
    console.error("Configuration 3N SOS introuvable.");
    return;
  }

  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    console.error("Bibliothèque Supabase non chargée.");
    return;
  }

  const url = window.APP_CONFIG.SUPABASE_URL;
  const key = window.APP_CONFIG.SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    console.error("Informations Supabase manquantes.");
    return;
  }

  try {
    window.supabaseClient = window.supabase.createClient(
      url,
      key,
      {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          storage: window.localStorage
        }
      }
    );

    console.log("Connexion Supabase 3N SOS initialisée.");

  } catch (error) {
    console.error("Erreur initialisation Supabase :", error);
  }
})();
