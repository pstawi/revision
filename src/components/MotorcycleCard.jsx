// ============================================
// COMPOSANT MotorcycleCard
// Carte individuelle d'une moto
// ============================================
import { Link } from "react-router-dom";

/**
 * Props reçues :
 * - motorcycle : objet contenant les infos d'une moto
 *   (make, model, year, type, displacement, power, etc.)
 */
const MotorcycleCard = ({ motorcycle }) => {
  return (
    // Carte Bootstrap avec style néo-rétro et hauteur 100%
    <div className="card neo-card h-100">
      {/* Flexbox pour organiser le contenu en colonne avec espacement */}
      <div className="card-body d-flex flex-column gap-2">
        
        {/* EN-TÊTE : Titre + Badge année */}
        <div className="d-flex justify-content-between align-items-start gap-2">
          {/* Titre : Marque + Modèle */}
          <h5 className="card-title neo-card-title mb-0">
            {motorcycle.make} {motorcycle.model}
          </h5>
          {/* Badge année avec style cyan néon */}
          <span className="neo-badge-year">
            <span>ANNÉE</span>
            <span>{motorcycle.year || "N/A"}</span>
          </span>
        </div>

        {/* CORPS : Type de moto */}
        <p className="card-text neo-meta mb-3">
          <span className="neo-label d-block mb-1">Type</span>
          <span>{motorcycle.type || "N/A"}</span>
        </p>

        {/* PIED : Bouton vers page détails (mt-auto = pousse vers le bas) */}
        <div className="mt-auto">
          <Link
            to="/details"                      // Route vers la page détails
            state={{ motorcycle }}             // Passe l'objet moto via state
            className="btn neo-btn-outline w-100"
          >
            Voir détails
          </Link>
        </div>
      </div>
    </div>
  );
}

export default MotorcycleCard;
