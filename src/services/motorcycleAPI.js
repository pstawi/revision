// ============================================
// SERVICE API - Gestion des appels à l'API Motorcycles
// ============================================
import axios from 'axios';

// ===== CONFIGURATION DE L'INSTANCE AXIOS =====
// Création d'une instance axios avec configuration par défaut
const API = axios.create({
  // URL de base de l'API Ninjas (tous les endpoints commencent par cette URL)
  baseURL: "https://api.api-ninjas.com/v1",
  
  // Headers HTTP envoyés automatiquement avec chaque requête
  headers: {
    "X-Api-Key": "VwNGDSAlfVHqAIpWoKjacWsqc5rrXjrCJNT9A4aj", // Clé d'authentification API
  },
});

// ===== FONCTION getMotorcycle =====
/**
 * Récupère une liste de motos depuis l'API en fonction des paramètres
 * 
 * @param {Object} parameter - Objet contenant les critères de recherche
 *                             Ex: { make: "Honda", model: "CBR", year: 2020 }
 * @returns {Promise} - Promise retournant la réponse axios avec data
 */
export const getMotorcycle = (parameter) => {
    console.log("Paramètres envoyés à l'API :", parameter);
    
    // Appel GET vers l'endpoint /motorcycles avec les paramètres en query string
    // Ex: /motorcycles?make=Honda&model=CBR&year=2020
    return API.get("/motorcycles", { params: parameter });
};
