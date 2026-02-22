/**
 * ============================================
 * SERVICE API - COMMUNICATION AVEC L'API EXTERNE
 * ============================================
 * 
 * Ce fichier contient toutes les fonctions qui communiquent avec l'API externe
 * (The Movie Database - TMDB). C'est une bonne pratique de séparer la logique
 * API dans un fichier dédié pour :
 * - Réutiliser le code dans plusieurs composants
 * - Faciliter les tests
 * - Centraliser la gestion des erreurs
 * - Modifier l'API sans toucher aux composants
 * 
 * CONCEPTS CLÉS EXPLIQUÉS :
 * 
 * 1. fetch() : API native du navigateur pour faire des requêtes HTTP
 *    - Retourne une Promise qui se résout avec la réponse
 *    - Permet de faire des requêtes GET, POST, PUT, DELETE, etc.
 * 
 * 2. async/await : Syntaxe moderne pour gérer les Promises
 *    - async : Déclare une fonction asynchrone (retourne une Promise)
 *    - await : Attend la résolution d'une Promise avant de continuer
 * 
 * 3. Template Literals (backticks) : Chaînes de caractères avec interpolation
 *    - Permet d'insérer des variables avec ${variable}
 *    - Plus lisible que la concaténation avec +
 * 
 * 4. encodeURIComponent() : Encode une chaîne pour l'URL
 *    - Remplace les caractères spéciaux par leur équivalent encodé
 *    - Exemple : "Star Wars" devient "Star%20Wars"
 */

/**
 * CLÉS DE CONFIGURATION DE L'API
 * 
 * API_KEY : Clé d'authentification pour accéder à l'API TMDB
 * BASE_URL : URL de base de l'API (toutes les requêtes commencent par cette URL)
 * 
 * NOTE : En production, ces valeurs devraient être dans des variables d'environnement
 * (.env) pour des raisons de sécurité, surtout la clé API.
 */
const API_KEY = "626d19e94ecba80784579522dbb17086";
const BASE_URL = "https://api.themoviedb.org/3";

/**
 * FONCTION : RÉCUPÉRER LES FILMS POPULAIRES
 * 
 * Cette fonction fait une requête GET à l'API TMDB pour obtenir la liste
 * des films populaires actuellement.
 * 
 * @returns {Promise<Array>} - Une Promise qui se résout avec un tableau de films
 * 
 * FLOW D'EXÉCUTION :
 *   1. fetch() envoie une requête HTTP GET à l'URL de l'API
 *   2. La réponse est une Promise qui contient l'objet Response
 *   3. On vérifie si la réponse est OK (status 200-299)
 *   4. Si erreur, on lance une exception avec throw
 *   5. Si OK, on convertit la réponse JSON en objet JavaScript
 *   6. On retourne seulement le tableau results (les films)
 * 
 * GESTION D'ERREUR :
 *   - Si la requête échoue (réseau, serveur down, etc.), fetch() rejette la Promise
 *   - Si le statut HTTP n'est pas OK (404, 500, etc.), on lance une Error
 *   - Ces erreurs seront attrapées par le try/catch dans les composants qui appellent cette fonction
 * 
 * EXEMPLE D'UTILISATION :
 *   try {
 *     const movies = await getPopularMovies();
 *     console.log(movies); // Tableau de films
 *   } catch (error) {
 *     console.error("Erreur:", error);
 *   }
 */
export const getPopularMovies = async () => {
  // Envoie une requête GET à l'API TMDB pour les films populaires
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  
  // Vérifie si la réponse HTTP est OK (status 200-299)
  // response.ok est true si le statut est entre 200 et 299
  if (!response.ok) {
    // Lance une exception si la requête a échoué
    // Cela permettra au code appelant de gérer l'erreur avec try/catch
    throw new Error(`Erreur HTTP: ${response.status}`);
  }
  
  // Convertit la réponse JSON en objet JavaScript
  // response.json() retourne une Promise, donc on utilise await
  const data = await response.json();
  
  // Retourne seulement le tableau de résultats (les films)
  // L'API retourne un objet avec plusieurs propriétés, on veut seulement "results"
  return data.results;
};

/**
 * FONCTION : RECHERCHER DES FILMS PAR MOT-CLÉ
 * 
 * Cette fonction fait une requête GET à l'API TMDB pour rechercher des films
 * en fonction d'un terme de recherche (titre, acteur, etc.).
 * 
 * @param {string} query - Le terme de recherche (ex: "Star Wars", "Tom Hanks")
 * @returns {Promise<Array>} - Une Promise qui se résout avec un tableau de films correspondants
 * 
 * FLOW D'EXÉCUTION :
 *   1. Encode la requête pour l'URL (remplace les espaces et caractères spéciaux)
 *   2. Construit l'URL complète avec le paramètre de recherche
 *   3. Envoie la requête GET
 *   4. Vérifie si la réponse est OK
 *   5. Parse le JSON et retourne les résultats
 * 
 * IMPORTANT : encodeURIComponent()
 *   - Encode les caractères spéciaux pour qu'ils soient valides dans une URL
 *   - Exemple : "Star Wars" devient "Star%20Wars"
 *   - Nécessaire pour éviter les erreurs si l'utilisateur entre des caractères spéciaux
 * 
 * EXEMPLE D'UTILISATION :
 *   try {
 *     const results = await searchMovies("Inception");
 *     console.log(results); // Films contenant "Inception" dans le titre
 *   } catch (error) {
 *     console.error("Erreur de recherche:", error);
 *   }
 */
export const searchMovies = async (query) => {
  // Envoie une requête GET à l'API TMDB pour rechercher des films
  // encodeURIComponent() encode la requête pour qu'elle soit valide dans l'URL
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`,
  );
  
  // Vérifie si la réponse HTTP est OK
  if (!response.ok) {
    // Lance une exception si la requête a échoué
    throw new Error(`Erreur HTTP: ${response.status}`);
  }
  
  // Convertit la réponse JSON en objet JavaScript
  const data = await response.json();
  
  // Retourne le tableau de résultats (films correspondant à la recherche)
  return data.results;
};
