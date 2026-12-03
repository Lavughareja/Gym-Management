import { Loader } from "lucide-react";

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <Loader size={36} className="animate-spin" style={{ color: "var(--primary)" }} />
  </div>
);

export default PageLoader;
