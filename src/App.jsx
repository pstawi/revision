// ============================================
// COMPOSANT APP - Racine de l'application
// Gère le routage entre les différentes pages
// ============================================
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Details from "./pages/Details";

function App() {

  return (
    // Routes définit les différentes URLs de l'application
    <Routes>
      {/* Route principale "/" affiche la page Home */}
      <Route path="/" element={<Home />} />
      
      {/* Route "/details" affiche la page Details d'une moto */}
      <Route path="/details" element={<Details />} />
    </Routes>
  )
}

export default App
