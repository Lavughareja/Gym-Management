import React, { useState } from "react";
import { LayoutDashboard, Users } from "lucide-react";
import CrmDashboard from "@/features/crm/components/CrmDashboard/CrmDashboard";
import LeadList from "@/features/crm/components/LeadList/LeadList";

interface CrmPanelProps {
  role: string;
  gymName: string;
}

const CrmPanel: React.FC<CrmPanelProps> = () => {
  const [activeTab, setActiveTab] = useState<"dashboard" | "leads">("dashboard");

  return (
    <div className="page-container">
      <div className="page-header mb-5">
        <div>
          <h2 className="page-title">CRM & Leads</h2>
          <p className="page-subtitle">Manage enquiries and convert them to members</p>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="crm-tabs flex gap-3.75 mb-5 [border-bottom:1px_solid_var(--border-color)] pb-2.5">
        <button 
          onClick={() => setActiveTab("dashboard")} 
          className={`flex items-center gap-2 py-2 px-4 ${(activeTab === "dashboard" ? "btn-blue" : "btn-blue-outline")}`}
        >
          <LayoutDashboard size={18} /> Dashboard
        </button>
        <button 
          onClick={() => setActiveTab("leads")} 
          className={`flex items-center gap-2 py-2 px-4 ${(activeTab === "leads" ? "btn-blue" : "btn-blue-outline")}`}
        >
          <Users size={18} /> Leads
        </button>
      </div>

      <div className="crm-content">
        {activeTab === "dashboard" && <CrmDashboard />}
        {activeTab === "leads" && <LeadList />}
      </div>
    </div>
  );
};

export default CrmPanel;
