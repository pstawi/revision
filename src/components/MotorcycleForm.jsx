// ============================================
// COMPOSANT MotorcycleForm
// Formulaire de recherche de motos
// ============================================

/**
 * Props reçues :
 * - onSearch : fonction à appeler lors de la soumission du formulaire
 * - make, model, year : valeurs des champs (états contrôlés)
 * - setMake, setModel, setYear : fonctions pour modifier les valeurs
 */
const MotorcycleForm = ({ onSearch, make, model, year, setMake, setModel, setYear }) => {
  return (
    // Formulaire Bootstrap en grille responsive avec espacement (g-3) et alignement (align-items-end)
    <form className="row g-3 mb-4 align-items-end" onSubmit={onSearch}>
      
      {/* CHAMP MARQUE - Prend 4 colonnes sur 12 en mode desktop */}
      <div className="col-md-4">
        <div className="neo-form-label">Marque</div>
        <input
          className="form-control neo-input"
          placeholder="ex : Honda"
          value={make}
          onChange={(e) => setMake(e.target.value)} // Met à jour l'état à chaque frappe
        />
      </div>

      {/* CHAMP MODÈLE - 4 colonnes */}
      <div className="col-md-4">
        <div className="neo-form-label">Modèle</div>
        <input
          className="form-control neo-input"
          placeholder="ex : CBR"
          value={model}
          onChange={(e) => setModel(e.target.value)}
        />
      </div>

      {/* CHAMP ANNÉE - 2 colonnes, input de type number */}
      <div className="col-md-2">
        <div className="neo-form-label">Année</div>
        <input
          type="number"
          className="form-control neo-input"
          placeholder="ex : 2020"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
      </div>

      {/* BOUTON RECHERCHER - 2 colonnes, d-grid pour prendre toute la largeur */}
      <div className="col-md-2 d-grid">
        <button className="btn neo-btn-primary">
          Rechercher
        </button>
      </div>
    </form>
  );
}
 
export default MotorcycleForm;
