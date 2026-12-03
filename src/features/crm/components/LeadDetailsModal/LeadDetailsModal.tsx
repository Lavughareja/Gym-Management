import React, { useEffect, useState } from "react";
import { X, Phone, Mail, Calendar as CalIcon, Activity, UserCheck } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { fetchLeadByIdAction } from "@/features/crm/crmActions";
import { clearCurrentLead } from "@/features/crm/crmSlice";
import ConvertLeadModal from "@/features/crm/components/ConvertLeadModal/ConvertLeadModal";

interface LeadDetailsModalProps {
  leadId: string;
  onClose: () => void;
}

const LeadDetailsModal: React.FC<LeadDetailsModalProps> = ({ leadId, onClose }) => {
  const dispatch = useAppDispatch();
  const { currentLead, leadActivities, loading } = useAppSelector((state) => state.crm);
  const [showConvertModal, setShowConvertModal] = useState(false);

  useEffect(() => {
    dispatch(fetchLeadByIdAction(leadId));
    return () => {
      dispatch(clearCurrentLead());
    };
  }, [dispatch, leadId]);

  if (loading || !currentLead) {
    return (
      <div className="modal-overlay">
        <div className="modal-content p-10 text-center">
          Loading lead details...
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay z-1000">
      <div className="modal-content max-w-[800px] w-[90%] max-h-[90vh] overflow-y-auto">
        <div className="modal-header">
          <div>
            <h2 className="modal-title">{currentLead.firstName} {currentLead.lastName}</h2>
            <div className="flex gap-2.5 mt-1.25">
              <span className="badge badge-info">{currentLead.source}</span>
              <span className={`badge ${currentLead.status === 'Joined' ? 'badge-success' : currentLead.status === 'Lost' ? 'badge-danger' : 'badge-warning'}`}>
                {currentLead.status}
              </span>
            </div>
          </div>
          <div className="flex gap-2.5">
            {currentLead.status !== 'Joined' && (
              <button className="btn btn-success" onClick={() => setShowConvertModal(true)}>
                <UserCheck size={16} /> Convert to Member
              </button>
            )}
            <button className="close-btn" onClick={onClose}><X size={24} /></button>
          </div>
        </div>
        
        <div className="modal-body">
          <div className="grid [grid-template-columns:1fr_1fr] gap-5 mb-7.5">
            <div className="panel p-3.75">
              <h4 className="mb-3.75">Contact Info</h4>
              <p className="flex items-center gap-2 mb-2.5"><Phone size={16} className="text-muted" /> {currentLead.phone}</p>
              {currentLead.email && <p className="flex items-center gap-2 mb-2.5"><Mail size={16} className="text-muted" /> {currentLead.email}</p>}
              <p className="flex items-center gap-2 mb-2.5"><CalIcon size={16} className="text-muted" /> Created: {new Date(currentLead.createdAt).toLocaleDateString('en-GB')}</p>
              {currentLead.assignedTo && <p className="flex items-center gap-2"><UserCheck size={16} className="text-muted" /> Assigned to: {currentLead.assignedTo.fullName}</p>}
            </div>
            <div className="panel p-3.75">
              <h4 className="mb-3.75">Other Details</h4>
              <p className="mb-2.5"><strong>Fitness Goal:</strong> {currentLead.fitnessGoal || 'N/A'}</p>
              <p className="mb-2.5"><strong>Budget:</strong> {currentLead.budget ? `$${currentLead.budget}` : 'N/A'}</p>
              <p className="mb-2.5"><strong>Notes:</strong> {currentLead.notes || 'No notes'}</p>
            </div>
          </div>

          <h3 className="mb-3.75 [border-bottom:1px_solid_var(--border-color)] pb-2.5">Timeline & Activities</h3>
          <div className="timeline py-2.5 px-0">
            {leadActivities.length === 0 ? (
               <p className="text-muted">No activities recorded yet.</p>
            ) : (
              leadActivities.map((activity: any, index: number) => (
                <div className="flex gap-3.75 mb-3.75" key={index}>
                  <div className="w-[30px] h-[30px] rounded-[50%] bg-[rgba(0,136,254,0.1)] flex items-center justify-center text-[#0088FE] shrink-0">
                    <Activity size={16} />
                  </div>
                  <div>
                    <p className="m-0 font-medium">{activity.action}</p>
                    {activity.oldValue || activity.newValue ? (
                        <p className="mt-1 mr-0 mb-0 ml-0 text-[0.85rem] text-[color:var(--text-muted)]">
                            {activity.oldValue && `${activity.oldValue} ➔ `} {activity.newValue}
                        </p>
                    ) : null}
                    <span className="text-[0.75rem] text-[color:var(--text-muted)]">{new Date(activity.createdAt).toLocaleString()} by {activity.createdBy?.fullName}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      {showConvertModal && <ConvertLeadModal lead={currentLead} onClose={() => setShowConvertModal(false)} onConverted={onClose} />}
    </div>
  );
};

export default LeadDetailsModal;
