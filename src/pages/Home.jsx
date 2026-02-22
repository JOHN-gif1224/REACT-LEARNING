/**
 * ============================================
 * PAGE HOME - PAGE D'ACCUEIL AVEC RECHERCHE
 * ============================================
 * 
 * Ce composant représente la page d'accueil de l'application.
 * Il permet de rechercher des films et d'afficher les résultats.
 * 
 * CONCEPTS CLÉS EXPLIQUÉS :
 * 
 * 1. HOOKS REACT
 *    - useState : Gère l'état local du composant (données qui changent)
 *    - useEffect : Exécute du code après le rendu (chargement de données, effets de bord)
 * 
 * 2. GESTION D'ÉTAT MULTIPLE
 *    - Plusieurs useState pour différents types de données
 *    - searchQuery : Ce que l'utilisateur tape dans le champ de recherche
 *    - movies : Liste des films à afficher
 *    - error : Message d'erreur s'il y en a un
 *    - loading : Indicateur de chargement (true/false)
 * 
 * 3. FORMULAIRE ET ÉVÉNEMENTS
 *    - onSubmit : Se déclenche quand le formulaire est soumis
 *    - onChange : Se déclenche à chaque changement dans l'input
 *    - e.preventDefault() : Empêche le comportement par défaut (rechargement de page)
 * 
 * 4. RENDU CONDITIONNEL
 *    - {condition && <Element />} : Affiche un élément seulement si la condition est vraie
 *    - {condition ? <A /> : <B />} : Affiche A si vrai, B si faux (opérateur ternaire)
 * 
 * 5. MAPPING DE TABLEAUX
 *    - movies.map() : Transforme chaque film en composant MovieCard
 *    - key={movie.id} : Identifiant unique requis par React pour optimiser le rendu
 */

import MovieCard from "../components/MovieCard";
import { useEffect, useState } from "react";
import { searchMovies, getPopularMovies } from "../services/api";
import "../css/Home.css";

/**
 * COMPOSANT HOME - PAGE D'ACCUEIL
 * 
 * Ce composant gère :
 * - Le chargement des films populaires au démarrage
 * - La recherche de films par mot-clé
 * - L'affichage des résultats ou des messages d'erreur/chargement
 */
function Home() {
  /**
   * ÉTAT : TERME DE RECHERCHE
   * 
   * searchQuery : Contient ce que l'utilisateur tape dans le champ de recherche
   * setSearchQuery : Fonction pour mettre à jour la valeur
   * "" : Valeur initiale (chaîne vide)
   * 
   * UTILISATION :
   * - Contrôle la valeur de l'input (controlled component)
   * - Utilisé pour faire la recherche quand le formulaire est soumis
   */
  const [searchQuery, setSearchQuery] = useState("");

  /**
   * ÉTAT : LISTE DES FILMS À AFFICHER
   * 
   * movies : Tableau contenant les films à afficher
   * setMovies : Fonction pour mettre à jour la liste
   * [] : Valeur initiale (tableau vide)
   * 
   * CONTENU :
   * - Au démarrage : Films populaires chargés depuis l'API
   * - Après recherche : Films correspondant à la recherche
   */
  const [movies, setMovies] = useState([]);

  /**
   * ÉTAT : MESSAGE D'ERREUR
   * 
   * error : Contient le message d'erreur s'il y en a un, null sinon
   * setError : Fonction pour mettre à jour l'erreur
   * null : Valeur initiale (pas d'erreur)
   * 
   * UTILISATION :
   * - Affiche un message d'erreur à l'utilisateur si quelque chose échoue
   */
  const [error, setError] = useState(null);

  /**
   * ÉTAT : INDICATEUR DE CHARGEMENT
   * 
   * loading : true si une requête est en cours, false sinon
   * setLoading : Fonction pour mettre à jour l'état de chargement
   * true : Valeur initiale (on charge les films populaires au démarrage)
   * 
   * UTILISATION :
   * - Affiche "Loading..." pendant le chargement
   * - Empêche plusieurs recherches simultanées
   */
  const [loading, setLoading] = useState(true);

  /**
   * EFFET : CHARGEMENT DES FILMS POPULAIRES AU DÉMARRAGE
   * 
   * useEffect avec [] s'exécute UNE SEULE FOIS après le premier rendu.
   * 
   * OBJECTIF : Charger automatiquement les films populaires quand
   * l'utilisateur arrive sur la page d'accueil.
   * 
   * FLOW :
   *   1. Définit une fonction async loadPopularMovies()
   *   2. Appelle getPopularMovies() depuis l'API
   *   3. Met à jour l'état movies avec les résultats
   *   4. En cas d'erreur, affiche un message d'erreur
   *   5. finally : Met loading à false dans tous les cas (succès ou erreur)
   * 
   * POURQUOI async/await DANS useEffect ?
   * - useEffect ne peut pas être async directement
   * - Solution : créer une fonction async à l'intérieur et l'appeler
   * 
   * GESTION D'ERREUR :
   * - try/catch : Attrape les erreurs de l'API
   * - finally : S'exécute toujours, même en cas d'erreur
   */
  useEffect(() => {
    // Fonction async pour charger les films populaires
    const loadPopularMovies = async () => {
      try {
        // Appelle l'API pour récupérer les films populaires
        const popularMovies = await getPopularMovies();
        // Met à jour l'état avec les films récupérés
        setMovies(popularMovies);
      } catch (err) {
        // En cas d'erreur (réseau, API down, etc.)
        console.log(err);
        // Affiche un message d'erreur à l'utilisateur
        setError("Failed to load movies...");
      } finally {
        // S'exécute toujours, même en cas d'erreur
        // Met fin à l'état de chargement
        setLoading(false);
      }
    };
    // Appelle la fonction pour charger les films
    loadPopularMovies();
  }, []); // Tableau vide = exécution unique au montage

  /**
   * FONCTION : GESTION DE LA RECHERCHE
   * 
   * Cette fonction est appelée quand l'utilisateur soumet le formulaire de recherche.
   * 
   * @param {Event} e - L'événement de soumission du formulaire
   * 
   * FLOW :
   *   1. Empêche le rechargement de la page (comportement par défaut du formulaire)
   *   2. Vérifie que la recherche n'est pas vide
   *   3. Vérifie qu'une recherche n'est pas déjà en cours
   *   4. Met loading à true (affiche "Loading...")
   *   5. Appelle l'API de recherche
   *   6. Met à jour movies avec les résultats
   *   7. En cas d'erreur, affiche un message
   *   8. Met loading à false dans tous les cas
   * 
   * CONCEPTS :
   * - e.preventDefault() : Empêche le rechargement de page
   * - trim() : Enlève les espaces au début et à la fin
   * - Guard clauses : Retourne tôt si les conditions ne sont pas remplies
   */
  const handleSearch = async (e) => {
    // Empêche le rechargement de la page (comportement par défaut du formulaire)
    e.preventDefault();
    
    // Guard clause : Si la recherche est vide, ne fait rien
    if (!searchQuery.trim()) return;
    
    // Guard clause : Si une recherche est déjà en cours, ne fait rien
    // Évite les requêtes multiples simultanées
    if (loading) return;

    // Démarre le chargement (affiche "Loading...")
    setLoading(true);
    
    try {
      // Appelle l'API pour rechercher des films avec le terme de recherche
      const searchResults = await searchMovies(searchQuery);
      // Met à jour l'état avec les résultats de la recherche
      setMovies(searchResults);
      // Efface toute erreur précédente
      setError(null);
    } catch (err) {
      // En cas d'erreur (réseau, API down, etc.)
      console.log(err);
      // Affiche un message d'erreur à l'utilisateur
      setError("Failed to search movies...");
    } finally {
      // S'exécute toujours, même en cas d'erreur
      // Met fin à l'état de chargement
      setLoading(false);
    }
  };

  /**
   * RENDU DU COMPOSANT
   * 
   * Le JSX retourné définit la structure HTML de la page.
   * 
   * STRUCTURE :
   *   - Formulaire de recherche (input + bouton)
   *   - Message d'erreur (affiché conditionnellement)
   *   - Indicateur de chargement OU grille de films (affichage conditionnel)
   */
  return (
    <div className="home">
      {/* FORMULAIRE DE RECHERCHE */}
      {/* onSubmit : Appelle handleSearch quand le formulaire est soumis */}
      <form onSubmit={handleSearch} className="search-form">
        {/* INPUT DE RECHERCHE */}
        {/* 
          CONTROLLED COMPONENT :
          - value={searchQuery} : La valeur de l'input est contrôlée par l'état React
          - onChange : Met à jour l'état à chaque frappe
          - React contrôle complètement la valeur de l'input
        */}
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        
        {/* BOUTON DE SOUMISSION */}
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {/* MESSAGE D'ERREUR - RENDU CONDITIONNEL */}
      {/* 
        RENDU CONDITIONNEL AVEC && :
        - Si error est truthy (pas null), affiche le div
        - Si error est falsy (null), n'affiche rien
        - Plus concis que if/else
      */}
      {error && <div className="error-message">{error}</div>}

      {/* AFFICHAGE CONDITIONNEL : CHARGEMENT OU RÉSULTATS */}
      {/* 
        OPÉRATEUR TERNAIRE (condition ? vrai : faux) :
        - Si loading est true : Affiche "Loading..."
        - Si loading est false : Affiche la grille de films
      */}
      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="movies-grid">
          {/* 
            MAPPING DU TABLEAU DE FILMS
            
            movies.map() : Parcourt chaque film du tableau et retourne un composant MovieCard
            
            IMPORTANT - PROP KEY :
            - key={movie.id} : Identifiant unique requis par React
            - Permet à React d'identifier chaque élément lors des mises à jour
            - Optimise le rendu en évitant de re-rendre tous les éléments
            - Doit être unique et stable (ne pas changer entre les rendus)
            
            PROP MOVIE :
            - movie={movie} : Passe l'objet film complet au composant MovieCard
            - Le composant enfant peut accéder à movie.title, movie.poster_path, etc.
          */}
          {movies.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * EXPORT PAR DÉFAUT
 * 
 * Permet d'importer ce composant avec :
 *   import Home from "./pages/Home";
 */
export default Home;
