import React, { useState } from 'react';
import { Users, Plus, UserCircle, MoreVertical, Link2, UploadCloud } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { syncMemberToDeviceAction } from '@/features/members/memberActions';
import { LinkDeviceUserModal } from '@/features/members/components/LinkDeviceUserModal/LinkDeviceUserModal';
import { selectHasFeature } from '@/features/subscription/subscriptionSlice';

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
    'expiring soon': { bg: 'color-mix(in srgb, #f97316 14%, transparent)', color: '#ea580c', label: 'Expiring' },
    expired: { bg: '#fee2e2', color: '#dc2626', label: 'Expired' },
    inactive: { bg: '#fef3c7', color: '#d97706', label: 'Pending' },
    frozen: { bg: 'var(--bg-subtle)', color: 'var(--text-secondary)', label: 'Frozen' },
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
    paid: { bg: '#f0fdf4', color: '#16a34a', border: 'color-mix(in srgb, #22c55e 28%, transparent)' },
    pending: { bg: '#fefce8', color: '#ca8a04', border: 'color-mix(in srgb, #eab308 28%, transparent)' },
    overdue: { bg: '#fff1f2', color: '#e11d48', border: 'color-mix(in srgb, #f43f5e 28%, transparent)' },
    partial: { bg: '#eff6ff', color: '#2563eb', border: 'color-mix(in srgb, #3b82f6 28%, transparent)' },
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
  const hasBiometric = useAppSelector(selectHasFeature('biometric'));

  return (
    <div className="w-full">


      <div className="overflow-x-auto">
        <table className="w-full [border-collapse:collapse] min-w-[960px]">
          <thead>
            <tr className="[background:var(--bg-soft)] [border-bottom:1px_solid_var(--border-color)]">
              {['Member', 'Contact', 'Plan Details', 'Status', 'Payment', 'Today', ''].map((h, i) => (
                <th className="py-3.5 px-4 text-left text-[11px] font-bold text-[color:var(--text-muted)] uppercase tracking-[0.08em] whitespace-nowrap w-auto" key={i}>{h}</th>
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
                  <h3 className="text-[17px] font-extrabold text-[color:var(--text-primary)] mt-0 mr-0 mb-1.5 ml-0">No Members Found</h3>
                  <p className="text-[14px] text-[color:var(--text-secondary)] mt-0 mr-auto mb-6 ml-auto max-w-[320px] leading-[1.6]">Add your first member to start managing your gym from this centralized dashboard.</p>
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
                  <tr className="[border-bottom:1px_solid_var(--border-color)] [background:var(--bg-card)] [transition:background_0.15s]" key={rowId}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--bg-soft)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'var(--bg-card)'; }}
                  >

                    {/* Member name */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-[40px] h-[40px] rounded-xl flex items-center justify-center font-extrabold text-[13px] shrink-0" style={{ background: avatarBg, color: avatarColor }}>
                          {initials}
                        </div>
                        <div>
                          <div className="font-bold text-[14px] text-[color:var(--text-primary)]">{m.name || 'Unknown'}</div>
                          <div className="text-[11px] text-[color:var(--text-muted)] [font-family:monospace] mt-0.5">
                            {m.biometricId || m.memberId || `#${rowId.substring(0, 6)}`}
                            {m.deviceUserId !== undefined && m.deviceUserId !== null && m.deviceUserId !== '' ? ` | Machine ID: ${m.deviceUserId}` : ''}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Contact */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="text-[13px] font-semibold text-[color:var(--text-secondary)]">{m.mobileNo || '—'}</div>
                      <div className="text-[12px] text-[color:var(--text-muted)] mt-0.5">{m.email || '—'}</div>
                    </td>

                    {/* Plan */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="text-[13px] font-bold text-[color:var(--text-primary)]">{m.plan || 'N/A'}</div>
                      <div className="text-[11px] text-[color:var(--text-muted)] mt-0.5">Exp: {m.planEndDate ? new Date(m.planEndDate).toLocaleDateString('en-GB') : '—'}</div>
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
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#16a34a] [background:color-mix(in_srgb,#22c55e_8%,transparent)] py-1 px-2.5 rounded-lg uppercase tracking-[0.06em]">
                        <span className="w-[6px] h-[6px] rounded-[50%] [background:#22c55e] inline-block"></span> Present
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-4 whitespace-nowrap text-right">
                      <button className="[background:none] [border:none] cursor-pointer p-1 text-[color:var(--text-muted)] rounded-md" 
                        onClick={(e) => {
                          e.stopPropagation();
                          const rect = e.currentTarget.getBoundingClientRect();
                          setContextMenu({ 
                            x: rect.left - 120, // offset to the left
                            y: rect.bottom + 5, 
                            member: m 
                          });
                        }}
                        onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
                        onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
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
      <div className="py-3.5 px-6 [border-top:1px_solid_var(--border-color)] flex items-center justify-between">
        <span className="text-[13px] text-[color:var(--text-secondary)] font-medium">
          Showing <strong className="text-[color:var(--text-primary)]">{members.length > 0 ? 1 : 0}</strong> – <strong className="text-[color:var(--text-primary)]">{Math.min(members.length, 10)}</strong> of <strong className="text-[color:var(--text-primary)]">{members.length}</strong> members
        </span>
        <div className="flex gap-2">
          <button className="py-2 px-4 text-[13px] font-semibold [background:var(--bg-card)] text-[color:var(--text-muted)] [border:1px_solid_var(--border-color)] rounded-[10px] cursor-pointer">Previous</button>
          <button className="py-2 px-4 text-[13px] font-semibold [background:var(--bg-card)] text-[color:var(--text-secondary)] [border:1px_solid_var(--border-color)] rounded-[10px] cursor-pointer">Next</button>
        </div>
      </div>

      {contextMenu && (
        <>
          <div className="fixed inset-0 z-998" 
            onClick={() => setContextMenu(null)} 
            onContextMenu={(e) => { e.preventDefault(); setContextMenu(null); }} 
          />
          <div className="fixed z-999 [background:var(--bg-card)] [box-shadow:0_4px_20px_rgba(0,0,0,0.15)] rounded-xl p-1.5 min-w-[160px] [border:1px_solid_var(--border-color)]" style={{ top: contextMenu.y, left: contextMenu.x }}>
            <button className="w-full py-2.5 px-3 text-left [background:none] [border:none] text-[13px] font-semibold text-[color:var(--text-secondary)] cursor-pointer flex items-center gap-2.5 rounded-lg [transition:background_0.1s]" 
              onClick={() => {
                if (onViewMember) onViewMember(contextMenu.member);
                setContextMenu(null);
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg-subtle)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
            >
              <UserCircle size={16} /> User Details
            </button>
            {hasBiometric && <>
            <button className="w-full py-2.5 px-3 text-left [background:none] [border:none] text-[13px] font-semibold text-[color:var(--text-secondary)] cursor-pointer flex items-center gap-2.5 rounded-lg [transition:background_0.1s]"
              onClick={() => {
                setLinkModalMember(contextMenu.member);
                setContextMenu(null);
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg-subtle)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
            >
              <Link2 size={16} /> Link Machine ID
            </button>
            <button className="w-full py-2.5 px-3 text-left [background:none] [border:none] text-[13px] font-semibold text-[color:var(--text-secondary)] cursor-pointer flex items-center gap-2.5 rounded-lg [transition:background_0.1s]"
              onClick={() => {
                const target = contextMenu.member;
                const memberId = target._id || target.id;
                setContextMenu(null);
                dispatch(syncMemberToDeviceAction(memberId, target.biometricDeviceId ? { biometricDeviceId: target.biometricDeviceId } : undefined));
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg-subtle)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'none'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
            >
              <UploadCloud size={16} /> Push to Machine
            </button>
            </>}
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
