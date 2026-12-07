import { ReactNode } from "react";
import Nav from "./site/Nav";
import SiteFooter from "./site/SiteFooter";

const Layout = ({ children }: { children: ReactNode }) => (
  <div className="flex min-h-screen flex-col">
    <Nav />
    <main id="innehall" className="flex-1">
      {children}
    </main>
    <SiteFooter />
  </div>
);

export default Layout;
