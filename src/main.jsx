/**
 * ============================================
 * POINT D'ENTRÉE DE L'APPLICATION REACT
 * ============================================
 * 
 * Ce fichier est le point d'entrée de votre application React.
 * C'est ici que React "monte" (render) votre application dans le DOM HTML.
 * 
 * CONCEPTS CLÉS EXPLIQUÉS :
 * 
 * 1. IMPORT DES MODULES
 *    - StrictMode : Composant React qui active des vérifications supplémentaires
 *      en mode développement pour détecter les problèmes potentiels
 *    - createRoot : Nouvelle API React 18+ pour créer une racine de rendu
 *      (remplace ReactDOM.render dans les anciennes versions)
 *    - BrowserRouter : Composant de React Router qui permet la navigation
 *      entre les pages sans rechargement complet de la page (SPA - Single Page Application)
 */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./css/index.css";
import App from "./App.jsx";

/**
 * RENDU DE L'APPLICATION DANS LE DOM
 * 
 * createRoot() : Crée une racine de rendu React
 *   - Prend en paramètre l'élément HTML où React va injecter l'application
 *   - document.getElementById("root") : Trouve l'élément <div id="root"></div>
 *     dans votre fichier HTML (index.html)
 * 
 * .render() : Méthode qui effectue le rendu initial de l'application
 *   - Prend en paramètre le composant racine (App) et ses wrappers
 * 
 * STRUCTURE DE L'ARBRE DE COMPOSANTS :
 *   StrictMode (mode strict pour développement)
 *     └── BrowserRouter (gestion du routing)
 *           └── App (votre composant principal)
 *                 └── ... (tous vos autres composants)
 * 
 * POURQUOI CETTE STRUCTURE ?
 * - StrictMode : Active des vérifications supplémentaires en développement
 *   (détecte les effets de bord, les composants obsolètes, etc.)
 * - BrowserRouter : Doit envelopper toute l'application pour que React Router
 *   fonctionne correctement dans tous les composants enfants
 * - App : Votre composant racine qui contient toute la logique de l'application
 */
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
