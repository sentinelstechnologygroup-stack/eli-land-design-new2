/**
 * pages.config.js - Page routing configuration
 * 
 * This file is AUTO-GENERATED. Do not add imports or modify PAGES manually.
 * Pages are auto-registered when you create files in the ./pages/ folder.
 * 
 * THE ONLY EDITABLE VALUE: mainPage
 * This controls which page is the landing page (shown when users visit the app).
 * 
 * Example file structure:
 * 
 *   import HomePage from './pages/HomePage';
 *   import Dashboard from './pages/Dashboard';
 *   import Settings from './pages/Settings';
 *   
 *   export const PAGES = {
 *       "HomePage": HomePage,
 *       "Dashboard": Dashboard,
 *       "Settings": Settings,
 *   }
 *   
 *   export const pagesConfig = {
 *       mainPage: "HomePage",
 *       Pages: PAGES,
 *   };
 * 
 * Example with Layout (wraps all pages):
 *
 *   import Home from './pages/Home';
 *   import Settings from './pages/Settings';
 *   import __Layout from './Layout.jsx';
 *
 *   export const PAGES = {
 *       "Home": Home,
 *       "Settings": Settings,
 *   }
 *
 *   export const pagesConfig = {
 *       mainPage: "Home",
 *       Pages: PAGES,
 *       Layout: __Layout,
 *   };
 *
 * To change the main page from HomePage to Dashboard, use find_replace:
 *   Old: mainPage: "HomePage",
 *   New: mainPage: "Dashboard",
 *
 * The mainPage value must match a key in the PAGES object exactly.
 */
import About from './pages/About';
import Construction from './pages/Construction';
import Contact from './pages/Contact';
import Design from './pages/Design';
import DesignCommercial from './pages/DesignCommercial';
import DesignCommercialType from './pages/DesignCommercialType';
import DesignResidential from './pages/DesignResidential';
import DesignResidentialType from './pages/DesignResidentialType';
import Gallery from './pages/Gallery';
import GalleryCollection from './pages/GalleryCollection';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import Projects from './pages/Projects';
import AdminMedia from './pages/AdminMedia';
import __Layout from './Layout.jsx';


export const PAGES = {
    "About": About,
    "Construction": Construction,
    "Contact": Contact,
    "Design": Design,
    "DesignCommercial": DesignCommercial,
    "DesignCommercialType": DesignCommercialType,
    "DesignResidential": DesignResidential,
    "DesignResidentialType": DesignResidentialType,
    "Gallery": Gallery,
    "GalleryCollection": GalleryCollection,
    "Home": Home,
    "ProjectDetail": ProjectDetail,
    "Projects": Projects,
    "AdminMedia": AdminMedia,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};