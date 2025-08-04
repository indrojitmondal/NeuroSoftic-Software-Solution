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
import Hosting from "../pages/Services/ExploreCategory/Hosting/Hosting";
import ITConsultation from "../pages/Services/ExploreCategory/ITConsultation/ITConsultation";
import Networking from "../pages/Services/ExploreCategory/Networking/Networking";
import ERP from "../pages/Products/ProductLists/ERP/ERP";
import HRM from "../pages/Products/ProductLists/HRM/HRM";
import ECommerce from "../pages/Products/ProductLists/E-commerce/ECommerce";
import POS from "../pages/Products/ProductLists/POS/POS";
import EMIS from "../pages/Products/ProductLists/EMIS/EMIS";
import LMS from "../pages/Products/ProductLists/LMS/LMS";
import CRM from "../pages/Products/ProductLists/CRM/CRM";
import HMS from "../pages/Products/ProductLists/HMS/HMS";
import RMS from "../pages/Products/ProductLists/RMS/RMS";
import ReadyECommerce from "../pages/Products/ReadyProducts/ECommerce/ReadyECommerce";
import NewsPaper from "../pages/Products/ReadyProducts/NewsPaper/NewsPaper";
import CourierWebsite from "../pages/Products/ReadyProducts/Curier/CourierWebsite";
import ReadyPOS from "../pages/Products/ReadyProducts/POS/ReadyPOS";
import SchoolSoftware from "../pages/Products/ReadyProducts/SchoolSoftware/SchoolSoftware";
import NGO from "../pages/Products/ReadyProducts/NGO/NGO";
import AllReadyProducts from "../pages/AllReadyProducts/AllReadyProducts";
import ReadyPortfolioWebsites from "../pages/Products/ReadyProducts/PortfolioWebsites/ReadyPortfolioWebsites";
import ERPAndCRP from "../pages/Products/ReadyProducts/ERPAndCRP/ERPAndCRP";
import DiagnosticAndPharmacy from "../pages/Products/ReadyProducts/DiagnosticAndPharmacy/DiagnosticAndPharmacy";
import ReadyERP from "../pages/Products/ReadyProducts/ReadyERP/ReadyERP";
import ReadyCRM from "../pages/Products/ReadyProducts/ReadyCRM/ReadyCRM";
import CourseSelling from "../pages/Products/ReadyProducts/CourseSelling/CourseSelling";
import Diagnostic from "../pages/Products/ReadyProducts/Diagnostic/Diagnostic";
import Pharmacy from "../pages/Products/ReadyProducts/Pharmacy/Pharmacy";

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
          path: '/products/ERP',
          element: <ERP></ERP>
        },
        {
          path: '/products/HRM',
          element: <HRM></HRM>
        },
        {
          path: '/products/e-commerce',
          element: <ECommerce></ECommerce>
        },
        {
          path: '/products/POS',
          element: <POS></POS>
        },
        {
          path: '/products/EMIS',
          element: <EMIS></EMIS>
        },
        {
          path: '/products/LMS',
          element: <LMS></LMS>
        },
        {
          path: '/products/CRM',
          element: <CRM></CRM>
        },
        {
          path: '/products/HMS',
          element: <HMS></HMS>
        },
        {
          path: '/products/RMS',
          element: <RMS></RMS>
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
        },
        {
          path: '/services/hosting',
          element: <Hosting></Hosting>
        },
        {
          path: '/services/it-consultation',
          element : <ITConsultation></ITConsultation>
        },
        {
          path: '/services/networking',
          element : <Networking></Networking>
        },
        {
          path: '/ready-products/e-commerce',
         
          element: <ReadyECommerce></ReadyECommerce>
        },
        {
          path: '/ready-products/newspaper',
          element: <NewsPaper></NewsPaper>
        },
        {
          path: '/ready-products/courier-websites',
          element: <CourierWebsite></CourierWebsite>
        },
        {
          path: '/ready-products/pos-software',
          element: <ReadyPOS></ReadyPOS>
        },
        {
          path: '/ready-products/school-software',
          element: <SchoolSoftware></SchoolSoftware>
        },
        {
          path: '/ready-products/ngo-websites',
          element: <NGO></NGO>
        },
        {
          path: '/readyProducts',
          element: <AllReadyProducts></AllReadyProducts>
        },
        {
          path: '/ready-products/portfolio-websites',
          element: <ReadyPortfolioWebsites></ReadyPortfolioWebsites>
        },
        {
          path: '/ready-products/erp-crp',
          element: <ERPAndCRP></ERPAndCRP>
        },
        {
          path: '/ready-products/diagnostic-pharmacy',
          element: <DiagnosticAndPharmacy></DiagnosticAndPharmacy>
        },
        {
          path: '/ready-products/erp',
          element: <ReadyERP></ReadyERP>
        },
        {
          path: '/ready-products/crm',
          element: <ReadyCRM></ReadyCRM>
        },
        {
          path: '/ready-products/course-selling',
          element: <CourseSelling></CourseSelling>

        },
        {
          path: '/ready-products/diagnostic',
          element: <Diagnostic></Diagnostic>
        },
        {
          path: '/ready-products/pharmacy',
          element: <Pharmacy></Pharmacy>
        }

      ]
    },
  ]);