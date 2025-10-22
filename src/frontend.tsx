import { GoogleOAuthProvider } from "@react-oauth/google";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

const client_id = "295764554875-de10ft3fjss1u75bqsn3fo6f13ulvmcl.apps.googleusercontent.com"

const elem = document.getElementById("root")!;
const app = (
  <StrictMode>
    <GoogleOAuthProvider clientId={client_id}>
      <App/>
    </GoogleOAuthProvider>
  </StrictMode>
);

if (import.meta.hot) {
  // With hot module reloading, `import.meta.hot.data` is persisted.
  const root = (import.meta.hot.data.root ??= createRoot(elem));
  root.render(app);
} else {
  // The hot module reloading API is not available in production.
  createRoot(elem).render(app);
}
