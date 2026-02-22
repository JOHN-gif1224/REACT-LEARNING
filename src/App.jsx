/**
 * ============================================
 * COMPOSANT PRINCIPAL DE L'APPLICATION (App)
 * ============================================
 * 
 * Ce composant est le cœur de votre application React.
 * Il définit la structure globale et le routing de votre application.
 * 
 * CONCEPTS CLÉS EXPLIQUÉS :
 * 
 * 1. COMPOSANT FONCTIONNEL
 *    - Un composant React est une fonction qui retourne du JSX (JavaScript XML)
 *    - JSX ressemble à du HTML mais c'est en réalité du JavaScript
 *    - Les composants doivent commencer par une majuscule (convention React)
 * 
 * 2. ROUTING AVEC REACT ROUTER
 *    - Routes : Conteneur qui définit toutes les routes de l'application
 *    - Route : Définit une route spécifique avec son chemin (path) et son composant (element)
 *    - Quand l'URL change, React Router affiche le composant correspondant
 * 
 * 3. CONTEXT API (MovieProvider)
 *    - Le Context permet de partager des données entre composants sans passer par les props
 *    - MovieProvider enveloppe toute l'application pour que tous les composants
 *      puissent accéder aux données des films favoris
 *    - C'est une alternative à la "prop drilling" (passer des props à travers plusieurs niveaux)
 */

import "./css/App.css";
import Favorite from "./pages/Favorites";
import Home from "./pages/Home";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import { MovieProvider } from "./contexts/MovieContext";

/**
 * COMPOSANT APP - STRUCTURE DE L'APPLICATION
 * 
 * Ce composant fonctionnel retourne la structure JSX de l'application.
 * 
 * STRUCTURE HIÉRARCHIQUE :
 *   MovieProvider (fournit le contexte des films à tous les enfants)
 *     ├── NavBar (barre de navigation, visible sur toutes les pages)
 *     └── main (contenu principal qui change selon la route)
 *           └── Routes (système de routing)
 *                 ├── Route "/" → Composant Home
 *                 └── Route "/favorites" → Composant Favorite
 * 
 * POURQUOI CETTE STRUCTURE ?
 * - MovieProvider doit être au niveau le plus haut pour que tous les composants
 *   (NavBar, Home, Favorite) puissent utiliser useMovieContext()
 * - NavBar est en dehors de Routes pour qu'elle soit toujours visible
 * - Routes contient la logique de navigation : selon l'URL, un composant différent s'affiche
 */
function App() {
  return (
    <MovieProvider>
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favorites" element={<Favorite />} />
        </Routes>
      </main>
    </MovieProvider>
  );
}

/**
 * EXPORT PAR DÉFAUT
 * 
 * export default permet d'importer ce composant avec :
 *   import App from "./App.jsx"
 * 
 * Si on utilisait export nommé, il faudrait faire :
 *   export { App }
 *   Et l'importer avec : import { App } from "./App.jsx"
 */
export default App;
