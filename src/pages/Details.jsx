// ============================================
// PAGE DETAILS - Affichage détaillé d'une moto
// ============================================
import { Link, useLocation } from "react-router-dom";

const Details = () => {
  // ===== RÉCUPÉRATION DES DONNÉES =====
  // useLocation permet de récupérer les données passées via React Router
  const { state } = useLocation();
  // Extraction de l'objet motorcycle depuis le state
  const { motorcycle } = state;

  // ===== RENDU =====
  return (
    <div className="neo-app">
      {/* Couche de fond animé néo-rétro (même que sur Home) */}
      <div className="neo-bg-layer">
        <div className="neo-bg-sun" />        {/* Soleil néon */}
        <div className="neo-bg-grid" />       {/* Grille 3D */}
        <div className="neo-scanlines" />     {/* Effet scanlines */}
      </div>

      {/* Container principal */}
      <div className="neo-shell">
        <h1 className="neo-title">Détails de la moto</h1>
        <p className="neo-subtitle">
          Fiche technique en mode néon.
        </p>

        {/* Grille responsive : 2 colonnes sur desktop, 1 sur mobile */}
        <div className="neo-details-grid">
          
          {/* COLONNE GAUCHE : Carte avec les infos principales */}
          <div className="card neo-card">
            <div className="card-body">
              {/* Titre : Marque + Modèle */}
              <h2 className="neo-card-title mb-3">
                {motorcycle.make} {motorcycle.model}
              </h2>

              {/* Badges : Année et Type */}
              <div className="d-flex flex-wrap gap-2 mb-4">
                <span className="neo-badge-year">
                  <span>ANNÉE</span>
                  <span>{motorcycle.year || "N/A"}</span>
                </span>
                <span className="neo-badge-pill">
                  {motorcycle.type || "Type inconnu"}
                </span>
              </div>

              {/* Liste de définitions : specs techniques */}
              <dl className="row neo-meta">
                <dt className="col-sm-4 neo-label">Cylindrée</dt>
                <dd className="col-sm-8">
                  {motorcycle.displacement || "N/A"}
                </dd>

                <dt className="col-sm-4 neo-label">Puissance</dt>
                <dd className="col-sm-8">
                  {motorcycle.power || "N/A"}
                </dd>
              </dl>
            </div>
          </div>

          {/* COLONNE DROITE : Message + bouton retour */}
          <div className="d-flex flex-column justify-content-between gap-3">
            <p className="neo-meta">
              Retourne à la liste pour explorer d'autres modèles et remplir ton
              garage virtuel.
            </p>

            {/* Bouton de retour vers la page d'accueil */}
            <div>
              <Link to="/" className="btn neo-btn-outline">
                Revenir à la recherche
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
 
export default Details;
