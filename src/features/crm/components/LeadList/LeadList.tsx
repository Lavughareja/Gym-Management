import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { fetchLeadsAction, deleteLeadAction } from "@/features/crm/crmActions";
import { Search, Plus, Edit, Trash2, Eye, RefreshCw } from "lucide-react";
import CreateEditLeadModal from "@/features/crm/components/CreateEditLeadModal/CreateEditLeadModal";
import LeadDetailsModal from "@/features/crm/components/LeadDetailsModal/LeadDetailsModal";

const LeadList: React.FC = () => {
  const dispatch = useAppDispatch();
  const { leads, loading } = useAppSelector((state) => state.crm);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editLead, setEditLead] = useState<any>(null);
  const [viewLead, setViewLead] = useState<any>(null);

  useEffect(() => {
    fetchLeads();
  }, [dispatch]);

  const fetchLeads = () => {
    dispatch(fetchLeadsAction({ search: searchTerm, status: statusFilter }));
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this lead?")) {
      dispatch(deleteLeadAction(id));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h3 className="text-[1.25rem] font-bold m-0 text-[color:var(--text-primary)]">Manage Leads</h3>
        <button className="btn-blue" onClick={() => setShowCreateModal(true)}>
          <Plus size={16} /> Add Lead
        </button>
      </div>

      <div className="gym-card flex gap-3.75 mb-5 flex-wrap py-3 px-4 items-center">
        <div className="flex-1 min-w-[250px] flex items-center gap-2.5">
          <Search size={16} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
          <input className="[border:none] [outline:none] [background:transparent] text-[0.9rem] text-[color:var(--text-primary)] w-full"
            type="text"
            placeholder="Search leads by name, phone, email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select 
          className="form-control w-[150px]" 
          value={statusFilter} 
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Visit Scheduled">Visit Scheduled</option>
          <option value="Visited Gym">Visited Gym</option>
          <option value="Trial Started">Trial Started</option>
          <option value="Negotiation">Negotiation</option>
          <option value="Joined">Joined</option>
          <option value="Lost">Lost</option>
        </select>
        <button className="btn-blue-outline py-2 px-3" onClick={fetchLeads}>
          <RefreshCw size={16} />
        </button>
      </div>

      <div className="gym-card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="gym-table w-full [border-collapse:collapse]">
            <thead>
              <tr className="[background:var(--bg-secondary)] [border-bottom:1px_solid_var(--border-color)]">
              <th>Name</th>
              <th>Phone</th>
              <th>Source</th>
              <th>Status</th>
              <th>Assigned To</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td className="text-center" colSpan={7}>Loading leads...</td></tr>
            ) : leads.length === 0 ? (
              <tr><td className="text-center" colSpan={7}>No leads found.</td></tr>
            ) : (
              leads.map((lead) => (
                <tr key={lead._id}>
                  <td>{lead.firstName} {lead.lastName}</td>
                  <td>{lead.phone}</td>
                  <td><span className="badge badge-info">{lead.source}</span></td>
                  <td>
                    <span className={`badge ${lead.status === 'Joined' ? 'badge-success' : lead.status === 'Lost' ? 'badge-danger' : 'badge-warning'}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td>{lead.assignedTo?.fullName || 'Unassigned'}</td>
                  <td>{new Date(lead.createdAt).toLocaleDateString('en-GB')}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-icon" title="View" onClick={() => setViewLead(lead)}><Eye size={16} /></button>
                      <button className="btn-icon" title="Edit" onClick={() => setEditLead(lead)}><Edit size={16} /></button>
                      <button className="btn-icon delete" title="Delete" onClick={() => handleDelete(lead._id)}><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        </div>
      </div>

      {showCreateModal && <CreateEditLeadModal onClose={() => setShowCreateModal(false)} />}
      {editLead && <CreateEditLeadModal lead={editLead} onClose={() => setEditLead(null)} />}
      {viewLead && <LeadDetailsModal leadId={viewLead._id} onClose={() => setViewLead(null)} />}
    </div>
  );
};

export default LeadList;
