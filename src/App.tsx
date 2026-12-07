import AppRoutes from "./AppRoutes";
import ScrollToTop from "./components/ScrollToTop";

/** Appen utan router. Routern sätts i main.tsx (webbläsare) och entry-server.tsx (förrendering). */
const App = () => (
  <>
    <ScrollToTop />
    <AppRoutes />
  </>
);

export default App;
