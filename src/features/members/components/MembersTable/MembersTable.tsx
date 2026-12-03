import React, { useState } from 'react';
import { Users, Plus, UserCircle, MoreVertical, Link2, UploadCloud } from 'lucide-react';
import { useAppDispatch } from '@/app/hooks';
import { syncMemberToDeviceAction } from '@/features/members/memberActions';
import { LinkDeviceUserModal } from '@/features/members/components/LinkDeviceUserModal/LinkDeviceUserModal';

interface MembersTableProps {
  members: any[];
  onAddMember: () => void;
  onViewMember?: (member: any) => void;
  onResendInvite?: (email: string) => void;
}

const StatusBadge = ({ status }: { status: string }) => {
  const s = (status || 'active').toLowerCase();
  const map: Record<string, { bg: string; color: string; label: string }> = {
    active: { bg: '#dcfce7', color: '#16a34a', label: 'Active' },
    'expiring soon': { bg: '#ffedd5', color: '#ea580c', label: 'Expiring' },
    expired: { bg: '#fee2e2', color: '#dc2626', label: 'Expired' },
    inactive: { bg: '#fef3c7', color: '#d97706', label: 'Pending' },
    frozen: { bg: '#f1f5f9', color: '#475569', label: 'Frozen' },
  };
  const style = map[s] || map.frozen;
  return (
    <span className="py-0.75 px-2.5 rounded-[100px] text-[10px] font-bold uppercase tracking-[0.07em] inline-block" style={{ background: style.bg, color: style.color }}>
      {style.label}
    </span>
  );
};

const PaymentBadge = ({ status }: { status: string }) => {
  const s = (status || 'paid').toLowerCase();
  const map: Record<string, { bg: string; color: string; border: string }> = {
    paid: { bg: '#f0fdf4', color: '#16a34a', border: '#bbf7d0' },
    pending: { bg: '#fefce8', color: '#ca8a04', border: '#fef08a' },
    overdue: { bg: '#fff1f2', color: '#e11d48', border: '#fecdd3' },
    partial: { bg: '#eff6ff', color: '#2563eb', border: '#bfdbfe' },
  };
  const style = map[s] || map.paid;
  return (
    <span className="py-0.75 px-2.5 rounded-[100px] text-[10px] font-bold uppercase tracking-[0.07em] inline-block" style={{ background: style.bg, color: style.color, border: `1px solid ${style.border}` }}>
      {s.charAt(0).toUpperCase() + s.slice(1)}
    </span>
  );
};

export const MembersTable: React.FC<MembersTableProps> = ({ members, onAddMember, onViewMember }) => {
  const dispatch = useAppDispatch();
  const [contextMenu, setContextMenu] = useState<{ x: number, y: number, member: any } | null>(null);
  const [linkModalMember, setLinkModalMember] = useState<any>(null);

  return (
    <div className="w-full">


      <div className="overflow-x-auto">
        <table className="w-full [border-collapse:collapse] min-w-[960px]">
          <thead>
            <tr className="[background:#f8fafc] [border-bottom:1px_solid_#f1f5f9]">
              {['Member', 'Contact', 'Plan Details', 'Status', 'Payment', 'Today', ''].map((h, i) => (
                <th className="py-3.5 px-4 text-left text-[11px] font-bold text-[#94a3b8] uppercase tracking-[0.08em] whitespace-nowrap w-auto" key={i}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {members.length === 0 ? (
              <tr>
                <td className="p-16 text-center" colSpan={6}>
                  <div className="w-[64px] h-[64px] rounded-[18px] [background:rgba(79,70,229,0.08)] flex items-center justify-center mt-0 mr-auto mb-4 ml-auto text-[#4f46e5]">
                    <Users size={32} />
                  </div>
                  <h3 className="text-[17px] font-extrabold text-[#0f172a] mt-0 mr-0 mb-1.5 ml-0">No Members Found</h3>
                  <p className="text-[14px] text-[#64748b] mt-0 mr-auto mb-6 ml-auto max-w-[320px] leading-[1.6]">Add your first member to start managing your gym from this centralized dashboard.</p>
                  <button className="inline-flex items-center gap-2 py-2.5 px-5.5 [background:#4f46e5] text-[#fff] [border:none] rounded-xl text-[14px] font-bold cursor-pointer [box-shadow:0_4px_12px_rgba(79,70,229,0.2)]" onClick={onAddMember}>
                    <Plus size={16} /> Add Member
                  </button>
                </td>
              </tr>
            ) : (
              members.map((m, idx) => {
                const rowId = m._id || m.id || String(idx);
                const initials = m.name ? m.name.substring(0, 2).toUpperCase() : 'M';
                const avatarBg = ['#ede9fe', '#dbeafe', '#dcfce7', '#fef3c7', '#fce7f3'][idx % 5];
                const avatarColor = ['#7c3aed', '#2563eb', '#16a34a', '#d97706', '#db2777'][idx % 5];
                const status = m.status || (m.planEndDate && new Date(m.planEndDate) >= new Date() ? 'Active' : 'Expired');

                return (
                  <tr className="[border-bottom:1px_solid_#f8fafc] [background:#fff] [transition:background_0.15s]" key={rowId}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#f8fafc'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#fff'; }}
                  >

                    {/* Member name */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-[40px] h-[40px] rounded-xl flex items-center justify-center font-extrabold text-[13px] shrink-0" style={{ background: avatarBg, color: avatarColor }}>
                          {initials}
                        </div>
                        <div>
                          <div className="font-bold text-[14px] text-[#0f172a]">{m.name || 'Unknown'}</div>
                          <div className="text-[11px] text-[#94a3b8] [font-family:monospace] mt-0.5">
                            {m.biometricId || m.memberId || `#${rowId.substring(0, 6)}`}
                            {m.deviceUserId !== undefined && m.deviceUserId !== null && m.deviceUserId !== '' ? ` | Machine ID: ${m.deviceUserId}` : ''}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Contact */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="text-[13px] font-semibold text-[#374151]">{m.mobileNo || '—'}</div>
                      <div className="text-[12px] text-[#94a3b8] mt-0.5">{m.email || '—'}</div>
                    </td>

                    {/* Plan */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="text-[13px] font-bold text-[#0f172a]">{m.plan || 'N/A'}</div>
                      <div className="text-[11px] text-[#94a3b8] mt-0.5">Exp: {m.planEndDate ? new Date(m.planEndDate).toLocaleDateString('en-GB') : '—'}</div>
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <StatusBadge status={status} />
                    </td>

                    {/* Payment */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <PaymentBadge status={m.paymentStatus || 'Paid'} />
                    </td>

                    {/* Attendance */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#16a34a] [background:#f0fdf4] py-1 px-2.5 rounded-lg uppercase tracking-[0.06em]">
                        <span className="w-[6px] h-[6px] rounded-[50%] [background:#22c55e] inline-block"></span> Present
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 whitespace-nowrap text-right">
                      <button className="[background:none] [border:none] cursor-pointer p-1 text-[#94a3b8] rounded-md" 
                        onClick={(e) => {
                          e.stopPropagation();
                          const rect = e.currentTarget.getBoundingClientRect();
                          setContextMenu({ 
                            x: rect.left - 120, // offset to the left
                            y: rect.bottom + 5, 
                            member: m 
                          });
                        }}
                        onMouseEnter={e => e.currentTarget.style.color = '#0f172a'}
                        onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}
                      >
                        <MoreVertical size={18} />
                      </button>
                    </td>

                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="py-3.5 px-6 [border-top:1px_solid_#f1f5f9] flex items-center justify-between">
        <span className="text-[13px] text-[#64748b] font-medium">
          Showing <strong className="text-[#0f172a]">{members.length > 0 ? 1 : 0}</strong> – <strong className="text-[#0f172a]">{Math.min(members.length, 10)}</strong> of <strong className="text-[#0f172a]">{members.length}</strong> members
        </span>
        <div className="flex gap-2">
          <button className="py-2 px-4 text-[13px] font-semibold [background:#fff] text-[#94a3b8] [border:1px_solid_#e5e7eb] rounded-[10px] cursor-pointer">Previous</button>
          <button className="py-2 px-4 text-[13px] font-semibold [background:#fff] text-[#374151] [border:1px_solid_#e5e7eb] rounded-[10px] cursor-pointer">Next</button>
        </div>
      </div>

      {contextMenu && (
        <>
          <div className="fixed inset-0 z-998" 
            onClick={() => setContextMenu(null)} 
            onContextMenu={(e) => { e.preventDefault(); setContextMenu(null); }} 
          />
          <div className="fixed z-999 [background:#fff] [box-shadow:0_4px_20px_rgba(0,0,0,0.15)] rounded-xl p-1.5 min-w-[160px] [border:1px_solid_#e2e8f0]" style={{ top: contextMenu.y, left: contextMenu.x }}>
            <button className="w-full py-2.5 px-3 text-left [background:none] [border:none] text-[13px] font-semibold text-[#334155] cursor-pointer flex items-center gap-2.5 rounded-lg [transition:background_0.1s]" 
              onClick={() => {
                if (onViewMember) onViewMember(contextMenu.member);
                setContextMenu(null);
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#0f172a'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = '#334155'; }}
            >
              <UserCircle size={16} /> User Details
            </button>
            <button className="w-full py-2.5 px-3 text-left [background:none] [border:none] text-[13px] font-semibold text-[#334155] cursor-pointer flex items-center gap-2.5 rounded-lg [transition:background_0.1s]"
              onClick={() => {
                setLinkModalMember(contextMenu.member);
                setContextMenu(null);
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#0f172a'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = '#334155'; }}
            >
              <Link2 size={16} /> Link Machine ID
            </button>
            <button className="w-full py-2.5 px-3 text-left [background:none] [border:none] text-[13px] font-semibold text-[#334155] cursor-pointer flex items-center gap-2.5 rounded-lg [transition:background_0.1s]"
              onClick={() => {
                const target = contextMenu.member;
                const memberId = target._id || target.id;
                setContextMenu(null);
                dispatch(syncMemberToDeviceAction(memberId, target.biometricDeviceId ? { biometricDeviceId: target.biometricDeviceId } : undefined));
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#f1f5f9'; e.currentTarget.style.color = '#0f172a'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = '#334155'; }}
            >
              <UploadCloud size={16} /> Push to Machine
            </button>
          </div>
        </>
      )}

      {linkModalMember && (
        <LinkDeviceUserModal
          member={linkModalMember}
          onClose={() => setLinkModalMember(null)}
        />
      )}
    </div>
  );
};
