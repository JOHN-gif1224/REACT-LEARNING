/**
 * ============================================
 * PAGE FAVORITES - PAGE DES FILMS FAVORIS
 * ============================================
 * 
 * Ce composant affiche la liste de tous les films que l'utilisateur a ajoutés
 * à ses favoris. Il utilise le Context API pour accéder à la liste des favoris.
 * 
 * CONCEPTS CLÉS EXPLIQUÉS :
 * 
 * 1. UTILISATION DU CONTEXTE
 *    - useMovieContext() : Hook pour accéder aux données du contexte
 *    - Permet de lire la liste des favoris sans passer par les props
 * 
 * 2. RENDU CONDITIONNEL AVEC RETURN PRÉCOCE
 *    - if (condition) return <JSX /> : Retourne tôt si une condition est vraie
 *    - Évite d'avoir un gros bloc if/else imbriqué
 *    - Améliore la lisibilité du code
 * 
 * 3. MAPPING DE TABLEAUX
 *    - favorites.map() : Transforme chaque film favori en composant MovieCard
 *    - Même principe que dans Home.jsx
 * 
 * 4. ÉTAT VIDE (EMPTY STATE)
 *    - Affiche un message quand il n'y a pas de favoris
 *    - Améliore l'expérience utilisateur en expliquant pourquoi la page est vide
 */

import "../css/Favorites.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";

/**
 * COMPOSANT FAVORITE - PAGE DES FAVORIS
 * 
 * Ce composant affiche tous les films que l'utilisateur a ajoutés à ses favoris.
 * 
 * COMPORTEMENT :
 * - Si aucun favori : Affiche un message invitant à ajouter des favoris
 * - Si des favoris existent : Affiche une grille avec tous les films favoris
 */
function Favorite() {
  /**
   * ACCÈS AU CONTEXTE DES FILMS
   * 
   * useMovieContext() : Hook qui donne accès au contexte MovieContext
   * 
   * DESTRUCTURING :
   * On extrait seulement "favorites" car c'est tout ce dont on a besoin ici.
   * On n'a pas besoin des fonctions addToFavorites/removeFromFavorites car
   * le composant MovieCard s'en charge lui-même.
   * 
   * favorites : Tableau contenant tous les films favoris de l'utilisateur
   * - Vide [] si aucun favori
   * - Contient des objets film si des favoris existent
   */
  const { favorites } = useMovieContext();

  /**
   * RENDU CONDITIONNEL : ÉTAT VIDE (EMPTY STATE)
   * 
   * RETURN PRÉCOCE :
   * Si la liste des favoris est vide, on retourne directement
   * un message d'état vide sans continuer le reste du code.
   * 
   * AVANTAGES :
   * - Code plus lisible (pas de gros if/else)
   * - Sort tôt de la fonction si la condition est remplie
   * - Meilleure expérience utilisateur (message explicatif)
   * 
   * favorites.length === 0 :
   * - Vérifie si le tableau est vide
   * - Équivalent à : favorites.length === 0 ou !favorites.length
   */
  if (favorites.length === 0) {
    return (
      <div className="favorites-empty">
        {/* Message principal pour l'état vide */}
        <h2>No favorite movies yet</h2>
        {/* Message explicatif pour guider l'utilisateur */}
        <p>Start adding movies to your favorites and they'll appear here</p>
      </div>
    );
  }

  /**
   * RENDU PRINCIPAL : LISTE DES FAVORIS
   * 
   * Si on arrive ici, c'est qu'il y a au moins un film favori.
   * On affiche donc la liste complète des favoris.
   */
  return (
    <div className="favorites">
      {/* Titre de la page */}
      <h2>Your Favorite Movies</h2>
      
      {/* Grille de films favoris */}
      <div className="movies-grid">
        {/* 
          MAPPING DES FILMS FAVORIS
          
          favorites.map() : Parcourt chaque film favori et crée un composant MovieCard
          
          MÊME PRINCIPE QUE DANS Home.jsx :
          - Parcourt le tableau favorites
          - Crée un MovieCard pour chaque film
          - Passe l'objet movie en prop
          - Utilise movie.id comme clé unique
          
          DIFFÉRENCE AVEC Home.jsx :
          - Ici, on affiche favorites au lieu de movies
          - Les films viennent du contexte (localStorage) au lieu de l'API
          - Pas besoin de gérer le chargement ou les erreurs car les données sont locales
        */}
        {favorites.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
}

/**
 * EXPORT PAR DÉFAUT
 * 
 * Permet d'importer ce composant avec :
 *   import Favorite from "./pages/Favorites";
 */
export default Favorite;
