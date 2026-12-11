
(function () {
  "use strict";

  const host = (typeof window !== "undefined" && window.location) ? window.location.hostname : "";
  const isLocal = !host || host === "localhost" || host === "127.0.0.1";

  window.SB_CONFIG = {
    url: "https://rilvuojlzazgvrbxbcna.supabase.co",

    anonKey: "sb_publishable_j_c8_VnRpNNfG_fo8EAPLQ_D9zNSJVQ",

    // Same-origin serverless API on Vercel; local FastAPI server during local dev
    aiApiBase: isLocal ? "http://127.0.0.1:8000" : "",

    mode: isLocal ? "development" : "production",

    isConfigured() {
      return (
        this.url.startsWith("https://") &&
        this.url.endsWith(".supabase.co") &&
        this.anonKey.length > 20
      );
    }
  };
})();
