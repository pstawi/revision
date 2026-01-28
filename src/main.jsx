// ============================================
// MAIN.JSX - Point d'entrée de l'application React
// ============================================
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

// ===== IMPORTS DES STYLES =====
import "bootstrap/dist/css/bootstrap.min.css";  // Framework CSS Bootstrap
import "./index.css";                            // Styles néo-rétro personnalisés

// ===== MONTAGE DE L'APPLICATION =====
// Crée la racine React dans l'élément HTML avec l'id "root"
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* BrowserRouter permet la navigation entre pages */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
