import { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Navbar, Footer } from "@/features/marketing/pages/Home/Home";
import { ROUTES } from "../paths";

/**
 * Shell for standalone marketing pages that don't render their own
 * Navbar/Footer (About, Contact, Features).
 */
const PublicPageLayout = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Navbar onLogin={() => navigate(ROUTES.login)} />
      <main className="pt-28 min-h-screen">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default PublicPageLayout;
