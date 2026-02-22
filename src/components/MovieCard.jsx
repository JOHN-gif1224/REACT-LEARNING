/**
 * ============================================
 * COMPOSANT MOVIECARD - CARTE D'AFFICHAGE D'UN FILM
 * ============================================
 * 
 * Ce composant affiche une carte pour un film avec :
 * - L'affiche du film
 * - Le titre et l'année de sortie
 * - Un bouton pour ajouter/retirer des favoris
 * 
 * CONCEPTS CLÉS EXPLIQUÉS :
 * 
 * 1. PROPS (PROPRIÉTÉS)
 *    - Les props sont des données passées d'un composant parent à un composant enfant
 *    - Ici, le composant parent (Home ou Favorites) passe un objet "movie"
 *    - Les props sont en lecture seule (immutables)
 * 
 * 2. DESTRUCTURING DES PROPS
 *    - function MovieCard({ movie }) : Extrait directement "movie" des props
 *    - Équivalent à : function MovieCard(props) { const movie = props.movie; }
 * 
 * 3. UTILISATION DU CONTEXTE
 *    - useMovieContext() : Hook pour accéder au contexte des films
 *    - Permet d'ajouter/retirer des favoris sans passer par les props
 * 
 * 4. GESTION D'ÉVÉNEMENTS
 *    - onClick : Se déclenche quand l'utilisateur clique
 *    - e.preventDefault() : Empêche le comportement par défaut
 * 
 * 5. RENDU CONDITIONNEL
 *    - Opérateur ternaire pour choisir entre deux valeurs
 *    - Template literals pour les classes CSS conditionnelles
 */

import "../css/MovieCard.css";
import { useMovieContext } from "../contexts/MovieContext";

/**
 * COMPOSANT MOVIECARD
 * 
 * @param {Object} props - Les propriétés du composant
 * @param {Object} props.movie - L'objet film contenant les informations (titre, affiche, etc.)
 * 
 * Ce composant reçoit un objet "movie" en prop et l'affiche sous forme de carte.
 * Il permet aussi d'ajouter/retirer le film des favoris.
 */
function MovieCard({ movie }) {
  /**
   * UTILISATION DU CONTEXTE POUR LES FAVORIS
   * 
   * useMovieContext() : Hook qui donne accès au contexte MovieContext
   * 
   * DESTRUCTURING :
   * On extrait directement les fonctions et données dont on a besoin :
   * - isFavorite : Fonction pour vérifier si un film est favori
   * - addToFavorites : Fonction pour ajouter un film aux favoris
   * - removeFromFavorites : Fonction pour retirer un film des favoris
   * 
   * AVANTAGE :
   * Pas besoin de passer ces fonctions en props depuis le composant parent.
   * Le contexte permet d'y accéder directement.
   */
  const { isFavorite, addToFavorites, removeFromFavorites } = useMovieContext();
  
  /**
   * VÉRIFICATION SI LE FILM EST DANS LES FAVORIS
   * 
   * isFavorite(movie.id) : Appelle la fonction du contexte pour vérifier
   * si ce film spécifique est dans la liste des favoris.
   * 
   * Retourne true ou false, stocké dans la variable favorite.
   * Cette valeur sera utilisée pour :
   * - Afficher le bouton favori comme "actif" ou non
   * - Décider si on ajoute ou retire le film des favoris au clic
   */
  const favorite = isFavorite(movie.id);

  /**
   * FONCTION : GESTION DU CLIC SUR LE BOUTON FAVORI
   * 
   * Cette fonction est appelée quand l'utilisateur clique sur le bouton cœur.
   * 
   * @param {Event} e - L'événement de clic
   * 
   * LOGIQUE :
   *   1. Empêche le comportement par défaut (si le bouton est dans un lien)
   *   2. Si le film est déjà favori : le retire des favoris
   *   3. Si le film n'est pas favori : l'ajoute aux favoris
   * 
   * CONCEPT : TOGGLE (Bascule)
   * - Un seul bouton fait deux actions différentes selon l'état actuel
   * - Interface intuitive : cliquer pour ajouter, re-cliquer pour retirer
   */
  function onFavoriteClick(e) {
    // Empêche le comportement par défaut (navigation, etc.)
    e.preventDefault();
    
    // Si le film est déjà favori, on le retire
    if (favorite) {
      removeFromFavorites(movie.id);
    } else {
      // Sinon, on l'ajoute aux favoris
      addToFavorites(movie);
    }
  }

  /**
   * RENDU DU COMPOSANT
   * 
   * STRUCTURE :
   *   - movie-card : Conteneur principal
   *     ├── movie-poster : Conteneur de l'affiche
   *     │     ├── img : Image de l'affiche
   *     │     └── movie-overlay : Overlay avec le bouton favori
   *     └── movie-info : Informations du film (titre, année)
   */
  return (
    <div className="movie-card">
      {/* CONTENEUR DE L'AFFICHE */}
      <div className="movie-poster">
        {/* IMAGE DE L'AFFICHE */}
        {/* 
          RENDU CONDITIONNEL DE L'URL :
          - Si movie.poster_path existe : Utilise l'URL de l'API TMDB
          - Sinon : Utilise une image placeholder (image de remplacement)
          
          Template literal : Permet d'insérer des variables dans la chaîne
          ${movie.poster_path} : Insère le chemin de l'affiche dans l'URL
        */}
        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : "https://via.placeholder.com/500x750?text=No+Image"
          }
          alt={movie.title || "Movie poster"}
        />
        
        {/* OVERLAY AVEC BOUTON FAVORI */}
        {/* 
          Overlay : Couche qui apparaît au survol de l'affiche
          Contient le bouton pour ajouter/retirer des favoris
        */}
        <div className="movie-overlay">
          {/* BOUTON FAVORI */}
          {/* 
            CLASSES CSS CONDITIONNELLES :
            - favorite-btn : Classe de base (toujours présente)
            - active : Classe ajoutée seulement si favorite est true
            
            Template literal avec expression :
            `favorite-btn ${favorite ? "active" : ""}`
            - Si favorite est true : "favorite-btn active"
            - Si favorite est false : "favorite-btn "
            
            onClick : Appelle la fonction onFavoriteClick au clic
          */}
          <button
            className={`favorite-btn ${favorite ? "active" : ""}`}
            onClick={onFavoriteClick}
          >
            {/* ICÔNE SVG DE CŒUR */}
            {/* 
              SVG : Format d'image vectorielle
              Utilisé ici pour l'icône de cœur
              L'icône change de style selon si le film est favori ou non (via la classe CSS)
            */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="24px"
              viewBox="0 -960 960 960"
              width="24px"
              fill="#e3e3e3"
            >
              <path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z" />
            </svg>
          </button>
        </div>
      </div>

      {/* INFORMATIONS DU FILM */}
      <div className="movie-info">
        {/* TITRE DU FILM */}
        {/* 
          {movie.title} : Affiche le titre du film
          Les accolades {} permettent d'insérer du JavaScript dans le JSX
        */}
        <h3>{movie.title}</h3>
        
        {/* ANNÉE DE SORTIE */}
        {/* 
          RENDU CONDITIONNEL AVEC OPÉRATEUR TERNAIRE :
          - Si movie.release_date existe : Extrait l'année (4 premiers caractères)
          - Sinon : Affiche "N/A" (Not Available)
          
          movie.release_date.split("-")[0] :
          - split("-") : Divise la date "2023-12-25" en ["2023", "12", "25"]
          - [0] : Prend le premier élément (l'année)
          
          Exemple : "2023-12-25" → "2023"
        */}
        <p>{movie.release_date ? movie.release_date.split("-")[0] : "N/A"}</p>
      </div>
    </div>
  );
}

/**
 * EXPORT PAR DÉFAUT
 * 
 * Permet d'importer ce composant avec :
 *   import MovieCard from "./components/MovieCard";
 */
export default MovieCard;
