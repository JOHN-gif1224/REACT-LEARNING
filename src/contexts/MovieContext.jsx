/**
 * ============================================
 * CONTEXT API - GESTION GLOBALE DES FILMS FAVORIS
 * ============================================
 * 
 * Le Context API est une fonctionnalité React qui permet de partager des données
 * entre plusieurs composants sans avoir à passer des props à travers chaque niveau
 * de l'arbre de composants (évite le "prop drilling").
 * 
 * CONCEPTS CLÉS EXPLIQUÉS :
 * 
 * 1. createContext() : Crée un contexte React
 *    - Un contexte est comme un "magasin" de données accessible par tous les composants enfants
 * 
 * 2. useState() : Hook pour gérer l'état local d'un composant
 *    - Retourne un tableau [valeur, fonctionDeMiseÀJour]
 *    - Chaque fois que l'état change, React re-rend le composant
 * 
 * 3. useEffect() : Hook pour exécuter des effets de bord
 *    - S'exécute après le rendu du composant
 *    - Permet de synchroniser avec des systèmes externes (API, localStorage, etc.)
 *    - Le tableau de dépendances [] détermine quand l'effet se réexécute
 * 
 * 4. useContext() : Hook pour accéder aux valeurs d'un contexte
 *    - Permet aux composants enfants d'accéder aux données du contexte
 * 
 * 5. localStorage : Stockage local du navigateur
 *    - Persiste même après fermeture du navigateur
 *    - Stocke uniquement des chaînes de caractères (d'où JSON.stringify/parse)
 */

import { createContext, useState, useContext, useEffect } from "react";

/**
 * CRÉATION DU CONTEXTE
 * 
 * createContext() crée un objet contexte qui contiendra les données partagées.
 * On peut lui passer une valeur par défaut (ici undefined).
 * Ce contexte sera utilisé par tous les composants qui veulent accéder aux favoris.
 */
const MovieContext = createContext();

/**
 * HOOK PERSONNALISÉ POUR UTILISER LE CONTEXTE
 * 
 * Cette fonction est un "custom hook" (hook personnalisé).
 * Elle encapsule l'utilisation de useContext() pour simplifier son utilisation.
 * 
 * AVANTAGES :
 * - Simplifie l'import : au lieu de faire useContext(MovieContext) partout,
 *   on fait juste useMovieContext()
 * - Centralise la logique : si on change le contexte, on modifie seulement ici
 * - Meilleure expérience développeur : erreur claire si utilisé hors du Provider
 * 
 * UTILISATION :
 *   const { favorites, addToFavorites } = useMovieContext();
 */
export const useMovieContext = () => useContext(MovieContext);

/**
 * COMPOSANT PROVIDER - FOURNISSEUR DU CONTEXTE
 * 
 * Ce composant enveloppe l'application et fournit les données du contexte
 * à tous ses composants enfants.
 * 
 * @param {Object} props - Les props du composant
 * @param {ReactNode} props.children - Les composants enfants qui auront accès au contexte
 * 
 * STRUCTURE :
 *   1. État local pour stocker les favoris
 *   2. useEffect pour charger les favoris depuis localStorage au démarrage
 *   3. useEffect pour sauvegarder les favoris dans localStorage à chaque changement
 *   4. Fonctions pour manipuler les favoris (add, remove, check)
 *   5. Provider qui expose toutes ces données aux composants enfants
 */
export const MovieProvider = ({ children }) => {
  /**
   * ÉTAT LOCAL POUR LES FILMS FAVORIS
   * 
   * useState([]) : Initialise un état avec un tableau vide
   * - favorites : La valeur actuelle de l'état (tableau de films)
   * - setFavorites : Fonction pour mettre à jour l'état
   * 
   * IMPORTANT : Chaque fois que setFavorites est appelé, React re-rend
   * tous les composants qui utilisent ce contexte.
   */
  const [favorites, setFavorites] = useState([]);

  /**
   * EFFET : CHARGEMENT DES FAVORIS AU DÉMARRAGE
   * 
   * useEffect avec tableau de dépendances vide [] s'exécute UNE SEULE FOIS
   * après le premier rendu du composant (équivalent à componentDidMount).
   * 
   * OBJECTIF : Récupérer les favoris sauvegardés dans localStorage au chargement
   * de l'application pour restaurer l'état précédent.
   * 
   * FLOW :
   *   1. Récupère la chaîne JSON depuis localStorage
   *   2. Parse la chaîne en objet JavaScript
   *   3. Vérifie que c'est bien un tableau (sécurité)
   *   4. Met à jour l'état avec les favoris récupérés
   *   5. En cas d'erreur, nettoie localStorage et continue avec un tableau vide
   */
  useEffect(() => {
    try {
      // Récupère les favoris sauvegardés (chaîne JSON)
      const storedFavs = localStorage.getItem("favorites");
      if (storedFavs) {
        // Convertit la chaîne JSON en objet JavaScript
        const parsed = JSON.parse(storedFavs);
        // Vérification de sécurité : s'assure que c'est bien un tableau
        if (Array.isArray(parsed)) {
          setFavorites(parsed);
        }
      }
    } catch (error) {
      // En cas d'erreur (données corrompues), on nettoie et on continue
      console.error("Erreur lors de la lecture des favoris:", error);
      localStorage.removeItem("favorites");
    }
  }, []); // Tableau vide = exécution unique au montage du composant

  /**
   * EFFET : SAUVEGARDE AUTOMATIQUE DES FAVORIS
   * 
   * useEffect avec [favorites] dans les dépendances s'exécute CHAQUE FOIS
   * que la valeur de favorites change.
   * 
   * OBJECTIF : Synchroniser automatiquement les favoris avec localStorage
   * pour qu'ils persistent même après fermeture du navigateur.
   * 
   * FLOW :
   *   1. Dès que favorites change, cet effet se déclenche
   *   2. Convertit le tableau en chaîne JSON
   *   3. Sauvegarde dans localStorage
   * 
   * NOTE : localStorage.setItem() est synchrone et rapide, donc pas besoin
   * d'async/await ici.
   */
  useEffect(() => {
    // Convertit le tableau en chaîne JSON et sauvegarde
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]); // S'exécute à chaque changement de favorites

  /**
   * FONCTION : AJOUTER UN FILM AUX FAVORIS
   * 
   * @param {Object} movie - L'objet film à ajouter
   * 
   * CONCEPT : Mise à jour fonctionnelle de l'état
   * - setFavorites((prev) => ...) : Utilise la valeur précédente pour calculer la nouvelle
   * - Pourquoi ? Parce que setState peut être asynchrone, utiliser la valeur précédente
   *   garantit qu'on travaille toujours avec la dernière valeur
   * 
   * LOGIQUE :
   *   1. Vérifie si le film existe déjà dans les favoris (évite les doublons)
   *   2. Si oui, retourne le tableau inchangé
   *   3. Si non, retourne un nouveau tableau avec tous les anciens + le nouveau film
   * 
   * SPREAD OPERATOR (...) :
   *   [...prev, movie] crée un nouveau tableau avec tous les éléments de prev
   *   suivis de movie. C'est important car React détecte les changements par référence.
   */
  const addToFavorites = (movie) => {
    setFavorites((prev) => {
      // Éviter les doublons : vérifie si le film existe déjà
      if (prev.some((fav) => fav.id === movie.id)) {
        return prev; // Retourne le tableau inchangé
      }
      // Crée un nouveau tableau avec tous les anciens favoris + le nouveau film
      return [...prev, movie];
    });
  };

  /**
   * FONCTION : RETIRER UN FILM DES FAVORIS
   * 
   * @param {number} movieId - L'ID du film à retirer
   * 
   * CONCEPT : filter() pour créer un nouveau tableau sans l'élément
   * - filter() crée un nouveau tableau avec seulement les éléments qui passent le test
   * - Ici, on garde tous les films SAUF celui dont l'ID correspond à movieId
   * 
   * LOGIQUE :
   *   prev.filter((movie) => movie.id !== movieId)
   *   - Parcourt tous les films
   *   - Garde seulement ceux dont l'ID est différent de movieId
   *   - Retourne un nouveau tableau sans le film à supprimer
   */
  const removeFromFavorites = (movieId) => {
    setFavorites((prev) => prev.filter((movie) => movie.id !== movieId));
  };

  /**
   * FONCTION : VÉRIFIER SI UN FILM EST DANS LES FAVORIS
   * 
   * @param {number} movieId - L'ID du film à vérifier
   * @returns {boolean} - true si le film est favori, false sinon
   * 
   * CONCEPT : some() pour vérifier l'existence
   * - some() retourne true si au moins un élément du tableau passe le test
   * - Parfait pour vérifier si un élément existe dans un tableau
   * 
   * UTILISATION :
   *   if (isFavorite(123)) { ... } // Vérifie si le film avec l'ID 123 est favori
   */
  const isFavorite = (movieId) => {
    return favorites.some((movie) => movie.id === movieId);
  };

  /**
   * OBJET VALEUR DU CONTEXTE
   * 
   * Cet objet contient toutes les données et fonctions que les composants enfants
   * pourront utiliser via useMovieContext().
   * 
   * STRUCTURE :
   *   - favorites : Le tableau actuel des films favoris (lecture seule pour les enfants)
   *   - addToFavorites : Fonction pour ajouter un film
   *   - removeFromFavorites : Fonction pour retirer un film
   *   - isFavorite : Fonction pour vérifier si un film est favori
   */
  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
  };

  /**
   * RENDU DU PROVIDER
   * 
   * MovieContext.Provider enveloppe les composants enfants et leur donne accès
   * aux valeurs du contexte via la prop "value".
   * 
   * IMPORTANT : Tous les composants enfants (et leurs descendants) peuvent maintenant
   * utiliser useMovieContext() pour accéder à ces données.
   */
  return (
    <MovieContext.Provider value={value}>{children}</MovieContext.Provider>
  );
};
