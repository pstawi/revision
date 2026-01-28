// ============================================
// COMPOSANT Listmotorcycle
// Affiche une grille de cartes de motos
// ============================================
import MotorcycleCard from "./MotorcycleCard";

/**
 * Props reçues :
 * - motorcycles : tableau d'objets moto provenant de l'API
 */
const Listmotorcycle = ({ motorcycles }) => {
  
  // ===== GESTION DU CAS VIDE =====
  // Si le tableau est vide, on affiche un message d'information
  if (!motorcycles.length) {
    return (
      <p className="text-center text-muted mt-3">
        Aucune moto chargée pour le moment. Lance une recherche pour remplir le garage.
      </p>
    );
  }

  // ===== RENDU DE LA GRILLE =====
  return (
    // Grille Bootstrap responsive avec espacement (g-4)
    <div className="row g-4">
      {/* Boucle sur chaque moto pour créer une carte */}
      {motorcycles.map((moto, index) => (
        // Colonne responsive :
        // - col-12 : 1 colonne sur mobile (100% de largeur)
        // - col-md-6 : 2 colonnes sur tablette (50% chacune)
        // - col-lg-4 : 3 colonnes sur desktop (33.33% chacune)
        <div className="col-12 col-md-6 col-lg-4" key={moto.id || index}>
          <MotorcycleCard motorcycle={moto} />
        </div>
      ))}
    </div>
  );
}
 
export default Listmotorcycle;
