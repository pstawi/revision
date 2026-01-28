// ============================================
// PAGE HOME - Page d'accueil avec recherche
// ============================================
import { useState } from "react";
import { getMotorcycle } from "../services/motorcycleAPI";
import MotorcycleForm from "../components/motorcycleForm";
import Listmotorcycle from "../components/Listmotorcycle";

export default function Home() {

    // ===== ÉTATS DU FORMULAIRE =====
    // Champs de recherche de motos
    const [make, setMake] = useState('');       // Marque (ex: Honda, Yamaha)
    const [model, setModel] = useState('');     // Modèle (ex: CBR, R1)
    const [year, setYear] = useState('');       // Année de fabrication

    // ===== RÉSULTATS =====
    // Liste des motos retournées par l'API
    const [motorcycles, setMotorcycles] = useState([])

    // ===== GESTION DE LA RECHERCHE =====
    // Fonction appelée quand l'utilisateur soumet le formulaire
    const handleSearch = async (e) => {
        e.preventDefault(); // Empêche le rechargement de la page

        try {
            // Construction de l'objet de paramètres pour l'API
            // On n'envoie que les champs remplis
            const parameters = {}

            if (make) {
                parameters.make = make;
            }

            if (model) {
                parameters.model = model;
            }

            if (year) {
                parameters.year = year;
            }

            console.log("Paramètres de recherche :", parameters);

            // Appel de l'API pour récupérer les motos
            const response = await getMotorcycle(parameters);

            // Mise à jour de la liste des motos
            setMotorcycles(response.data);

            console.log("Motos trouvées :", response.data)

        } catch (error) {
            console.error("Erreur lors de la recherche :", error);
        }
    };

    // ===== RENDU =====
    return (
        <div className="neo-app">
            {/* Couche de fond animé néo-rétro (soleil, grille, scanlines) */}
            <div className="neo-bg-layer">
                <div className="neo-bg-sun" />        {/* Soleil dégradé rose/orange */}
                <div className="neo-bg-grid" />       {/* Grille 3D animée type synthwave */}
                <div className="neo-scanlines" />     {/* Lignes de scan style écran cathodique */}
            </div>

            {/* Container principal avec fond semi-transparent et glow */}
            <div className="neo-shell">
                <h1 className="neo-title">Moto Finder</h1>
                <p className="neo-subtitle">
                    Explore un garage virtuel de motos avec un style néon rétro.
                </p>

                {/* Formulaire de recherche */}
                <MotorcycleForm
                    make={make}
                    model={model}
                    year={year}
                    setMake={setMake}
                    setModel={setModel}
                    setYear={setYear}
                    onSearch={handleSearch}
                />

                {/* Séparateur lumineux */}
                <div className="neo-glow-divider" />

                {/* Grille de cartes de motos */}
                <Listmotorcycle motorcycles={motorcycles} />
            </div>
        </div>
    )
}