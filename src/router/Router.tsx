import { createBrowserRouter, Navigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Home from '../pages/Home';
import Gallery from '../pages/about/Gallery';
import MissionVision from '../pages/about/MissionVision';
import KingdomBusinessHub from '../pages/expressions/KingdomBusinessHub';
import ServantLeadersPage from '../pages/expressions/ServantLeadersPage'

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      // About Section - Nested Group
      {
        path: "about",
        children: [
          { 
            index: true,
            // When user hits /about, redirect to the first sub-page
            element: <Navigate to="mission-vision" replace />,
          },
          {
            path: "mission-vision", // URL: /about/mission-vision
            element: <MissionVision />,
          },
          {
            path: "gallery",        // URL: /about/gallery
            element: <Gallery />,
          },
        ],
      },
      // Expressions Section - Nested Group
      {
        path: "expressions",
        children: [
          {
            index: true,
            element: <Navigate to="kingdom-business-hub" replace />,
          },
          {
            path: "kingdom-business-hub",
            element: <KingdomBusinessHub />,
          },
          {
            path: "servant-leaders",
            element: <ServantLeadersPage />,
          }
        ],
      },
    ],
  },
]);