// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { AuthProvider } from "./contexts/AuthContent.jsx";
import { ModalProvider } from "./contexts/ModalContext";
import Modals from "./contexts/ModalContainer.jsx";

import "./index.css";
import App from "./App.jsx";

const clientId = import.meta.env.VITE_GOOGLE_CLIENTID;

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  <AuthProvider>
    <GoogleOAuthProvider clientId={clientId}>
      <ModalProvider>
        <App />
        <Modals />
      </ModalProvider>
    </GoogleOAuthProvider>
  </AuthProvider>
  // {/* </StrictMode> */}
);
