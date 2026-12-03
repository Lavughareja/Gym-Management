import React from "react";
import { useNavigate } from "react-router-dom";
import { isAuthenticated, getStoredUser, getDashboardRoot } from "@/app/router/ProtectedRoute";
import type { UserRole } from "@/app/router/ProtectedRoute";
const NotFound: React.FC = () => {
  const navigate = useNavigate();
  const loggedIn = isAuthenticated();
  const handleRedirect = () => {
    if (loggedIn) {
      const user = getStoredUser();
      const role = user?.role as UserRole;
      navigate(getDashboardRoot(role), {
        replace: true
      });
    } else {
      navigate("/login", {
        replace: true
      });
    }
  };
  return <div className="flex flex-col items-center justify-center h-screen w-screen [background:var(--bg-secondary)] text-[color:var(--text-primary)] [font-family:Inter,Outfit,sans-serif]">
      <h1 className="text-[5rem] m-0 font-extrabold text-[color:var(--primary)]">404</h1>
      <h2 className="text-[2rem] mt-0 mb-4">Page Not Found</h2>
      <p className="text-[1.1rem] text-[color:var(--text-secondary)] mb-8 text-center max-w-[400px]">
        Oops! The page you are looking for doesn't exist or has been moved.
      </p>
      <button onClick={handleRedirect} className="btn-blue py-3 px-6 text-[1rem] rounded-lg">
        {loggedIn ? "Go to Dashboard" : "Go to Login"}
      </button>
    </div>;
};
export default NotFound;