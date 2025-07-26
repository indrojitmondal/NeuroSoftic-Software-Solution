import {
    createBrowserRouter,
    RouterProvider,
  } from "react-router";
import Root from "../layouts/Root/Root";
import Home from "../pages/Home/Home";
import About from "../pages/About/About/About";
import Services from "../pages/Services/Services";
import Products from "../pages/Products/Products";
import Website from "../pages/Services/ExploreCategory/Website/Website";
import MobileApp from "../pages/Services/ExploreCategory/MobileApp/MobileApp";
import ApiDevelopment from "../pages/Services/ExploreCategory/ApiDevelopment/ApiDevelopment";
import AIAndML from "../pages/Services/ExploreCategory/AI&ML/AIAndML";
import PortfolioWebsites from "../pages/Services/ExploreCategory/PortfolioWebsites/PortfolioWebsites";
import SoftwareTesting from "../pages/Services/ExploreCategory/SoftwareTesting/SoftwareTesting";
import DesignAndDevelopment from "../pages/Services/ExploreCategory/DesignAndDevelopment/DesignAndDevelopment";
import SEOAndDigitalMarketing from "../pages/Services/ExploreCategory/SEOAndDigitalMarketing/SEOAndDigitalMarketing";
import GraphicsAndVideoEditing from "../pages/Services/ExploreCategory/Graphics&VideoEditing/GraphicsAndVideoEditing";
import ContactUs from "../pages/ContactUs/ContactUs";
import Career from "../pages/Career/Career";
import Projects from "../pages/Projects/Projects";

export const router = createBrowserRouter([
    {
      path: "/",
      element: <Root></Root>,
      children: [
        {
            path: '',
            element: <Home></Home>
        },
        {
          path: '/about-us',
          element: <About></About>

        },
        {
          path: '/services',
          element: <Services></Services>
        },
        {
          path: '/products',
          element: <Products></Products>
        },
        {
          path: '/projects',
          element: <Projects></Projects>
        },
        {
          path: '/contact',
          element: <ContactUs></ContactUs>
        },
        {
          path: '/career',
          element: <Career></Career>
        },
        {
          path: '/services/web-development',
          element: <Website></Website>
        },
        {
          path: '/services/mobile-app',
          element: <MobileApp></MobileApp>
        },
        {
          path: '/services/api-development',
          element: <ApiDevelopment></ApiDevelopment>
        },
        {
          path: '/services/ai-ml',
          element: <AIAndML></AIAndML>
        },
        {
          path: '/services/portfolio-websites',
          element: <PortfolioWebsites></PortfolioWebsites>
        },
        {
          path: '/services/software-testing',
          element: <SoftwareTesting></SoftwareTesting>
          
        },
        {
          path: '/services/ui-ux-design',
          element: <DesignAndDevelopment></DesignAndDevelopment>
        },
        {
          path: '/services/seo-digital-marketing',
          element: <SEOAndDigitalMarketing></SEOAndDigitalMarketing>
        },
        {
          path: '/services/graphics-video',
          element: <GraphicsAndVideoEditing></GraphicsAndVideoEditing>
        }

      ]
    },
  ]);