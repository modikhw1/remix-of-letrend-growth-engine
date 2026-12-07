import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/site/Home";
import Process from "./pages/site/Process";
import Engine from "./pages/site/Engine";
import Originality from "./pages/site/Originality";
import Lab from "./pages/site/Lab";
import Platform from "./pages/site/Platform";
import Feature from "./pages/site/Feature";
import Pricing from "./pages/site/Pricing";
import Compare from "./pages/site/Compare";
import Industry from "./pages/site/Industry";
import Examples from "./pages/site/Examples";
import About from "./pages/site/About";
import FaqPage from "./pages/site/FaqPage";
import GetStarted from "./pages/site/GetStarted";
import NotFound from "./pages/NotFound";

// Äldre sidor laddas först när de besöks.
const DemoLanding = lazy(() => import("./pages/DemoLanding"));
const Legal = lazy(() => import("./pages/Legal"));

/** Alla rutter. Delas av webbläsaren (main.tsx) och förrenderingen (entry-server.tsx). */
const AppRoutes = () => (
  <Suspense fallback={<div className="min-h-screen" />}>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/sa-funkar-det" element={<Process />} />
    <Route path="/varldsmotorn" element={<Engine />} />
    <Route path="/originalitet" element={<Originality />} />
    <Route path="/labbet" element={<Lab />} />
    <Route path="/plattformen" element={<Platform />} />
    <Route path="/plattformen/:slug" element={<Feature />} />
    <Route path="/priser" element={<Pricing />} />
    <Route path="/jamfor/:slug" element={<Compare />} />
    <Route path="/for/:slug" element={<Industry />} />
    <Route path="/exempel" element={<Examples />} />
    <Route path="/om-oss" element={<About />} />
    <Route path="/fragor" element={<FaqPage />} />
    <Route path="/kom-igang" element={<GetStarted />} />

    {/* Äldre sidor som finns kvar */}
    <Route path="/d/:token" element={<DemoLanding />} />
    <Route path="/villkor" element={<Legal key="terms-sv" doc="terms" defaultLang="sv" />} />
    <Route path="/integritetspolicy" element={<Legal key="privacy-sv" doc="privacy" defaultLang="sv" />} />
    <Route path="/terms" element={<Legal key="terms-en" doc="terms" defaultLang="en" />} />
    <Route path="/privacy" element={<Legal key="privacy-en" doc="privacy" defaultLang="en" />} />

    {/* Gamla adresser */}
    <Route path="/hur-det-fungerar" element={<Navigate to="/sa-funkar-det" replace />} />
    <Route path="/kundcase/*" element={<Navigate to="/exempel" replace />} />

    <Route path="*" element={<NotFound />} />
  </Routes>
  </Suspense>
);

export default AppRoutes;
