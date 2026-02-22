/**
 * ============================================
 * COMPOSANT NAVBAR - BARRE DE NAVIGATION
 * ============================================
 * 
 * Ce composant affiche la barre de navigation en haut de l'application.
 * Il utilise React Router pour créer des liens de navigation qui changent
 * l'URL sans recharger la page (navigation côté client).
 * 
 * CONCEPTS CLÉS EXPLIQUÉS :
 * 
 * 1. COMPOSANT FONCTIONNEL SIMPLE
 *    - Composant "présentationnel" (presentational component)
 *    - Pas d'état local, pas de logique complexe
 *    - Se contente d'afficher du JSX
 * 
 * 2. REACT ROUTER - COMPOSANT Link
 *    - Link : Composant React Router qui crée des liens de navigation
 *    - Différence avec <a> : Ne recharge pas la page, change juste l'URL
 *    - Active le routing côté client (SPA - Single Page Application)
 *    - to="/path" : Définit la route vers laquelle naviguer
 * 
 * 3. JSX ET CLASSES CSS
 *    - className : Attribut JSX pour les classes CSS (pas "class" car c'est un mot réservé JS)
 *    - Les classes CSS permettent de styliser les éléments
 */

import { Link } from "react-router-dom";
import "../css/Navbar.css";

/**
 * COMPOSANT NAVBAR
 * 
 * Composant fonctionnel simple qui retourne la structure JSX de la barre de navigation.
 * 
 * STRUCTURE :
 *   <nav> : Élément sémantique HTML5 pour la navigation
 *     ├── navbar-brand : Logo/titre de l'application (lien vers la page d'accueil)
 *     └── navbar-links : Conteneur des liens de navigation
 *           ├── Link vers "/" (Home)
 *           └── Link vers "/favorites" (Favorites)
 * 
 * COMPORTEMENT :
 * - Quand l'utilisateur clique sur un Link, React Router change l'URL
 * - Le composant Routes dans App.jsx détecte le changement d'URL
 * - Le composant correspondant s'affiche (Home ou Favorite)
 * - La page ne se recharge PAS (navigation fluide)
 * 
 * POURQUOI Link ET PAS <a> ?
 * - <a href="/"> rechargerait toute la page (navigation côté serveur)
 * - <Link to="/"> change juste l'URL (navigation côté client)
 * - Plus rapide, plus fluide, meilleure expérience utilisateur
 */
function NavBar() {
  return (
    <nav className="navbar">
      {/* Logo/Titre de l'application - lien vers la page d'accueil */}
      <div className="navbar-brand">
        {/* Link vers la route "/" (page d'accueil) */}
        <Link to="/">Movie App</Link>
      </div>
      
      {/* Conteneur des liens de navigation */}
      <div className="navbar-links">
        {/* Lien vers la page d'accueil */}
        {/* className="nav-link" : classe CSS pour le style */}
        <Link to="/" className="nav-link">
          Home
        </Link>
        
        {/* Lien vers la page des favoris */}
        <Link to="/favorites" className="nav-link">
          Favorites
        </Link>
      </div>
    </nav>
  );
}

/**
 * EXPORT PAR DÉFAUT
 * 
 * Permet d'importer ce composant avec :
 *   import NavBar from "./components/NavBar";
 */
export default NavBar;
