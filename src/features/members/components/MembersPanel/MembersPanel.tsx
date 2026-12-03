import React, { useState } from 'react';
import { useAppSelector } from "@/app/hooks";
import { Users, UserCheck, AlertTriangle, Clock, UserPlus, Download, Upload } from 'lucide-react';
import { MembersTable } from '@/features/members/components/MembersTable/MembersTable';
import { MembersFilter } from '@/features/members/components/MembersFilter/MembersFilter';
import { AddMemberModal } from '@/features/members/components/AddMemberModal/AddMemberModal';
import { MemberDetails } from '@/features/members/components/MemberDetails/MemberDetails';
import { CsvImportModal } from '@/features/members/components/CsvImportModal/CsvImportModal';

interface Props {
  role: string;
  canAddMember: boolean;
  showAddMember: boolean;
  setShowAddMember: (show: boolean) => void;
}

const MembersPanel: React.FC<Props> = ({ role, canAddMember, showAddMember, setShowAddMember }) => {
  const { members: rawMembers, loading } = useAppSelector((state) => state.member);
  const members: any[] = Array.isArray(rawMembers) ? rawMembers : [];
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMember, setSelectedMember] = useState<any>(null);
  const [showCsvImport, setShowCsvImport] = useState(false);

  const handleDownloadTemplate = () => {
    const csv = "fullName,email,mobileNo,deviceUserId,planEndDate,amountPaid\nJohn Doe,john@example.com,9876543210,101,2026-12-31,1999\n";
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "members_import_template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // ── Real calculations from member data ──────────────────────────────────────
  const now = new Date();
  const sevenDaysLater = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const totalMembers = members.length;
  const activeMembers = members.filter((m) => m.status === 'Active' || (!m.status && m.planEndDate && new Date(m.planEndDate) >= now)).length;
  const expiredMembers = members.filter((m) => m.status === 'Inactive' || (m.planEndDate && new Date(m.planEndDate) < now)).length;
  const expiringMembers = members.filter((m) => {
    if (!m.planEndDate) return false;
    const end = new Date(m.planEndDate);
    return end >= now && end <= sevenDaysLater;
  }).length;
  const newThisMonth = members.filter((m) => {
    const created = m.createdAt ? new Date(m.createdAt) : null;
    return created && created >= startOfMonth;
  }).length;

  const stats = [
    { label: "Total Members", value: totalMembers, icon: Users, iconColor: '#2563eb', iconBg: 'color-mix(in srgb, #3b82f6 8%, transparent)', iconBorder: 'color-mix(in srgb, #3b82f6 28%, transparent)', trend: null },
    { label: "Active Members", value: activeMembers, icon: UserCheck, iconColor: '#16a34a', iconBg: 'color-mix(in srgb, #22c55e 8%, transparent)', iconBorder: 'color-mix(in srgb, #22c55e 28%, transparent)', trend: null },
    { label: "Expired", value: expiredMembers, icon: AlertTriangle, iconColor: '#dc2626', iconBg: 'color-mix(in srgb, #f43f5e 8%, transparent)', iconBorder: 'color-mix(in srgb, #f43f5e 28%, transparent)', trend: null },
    { label: "Expiring Soon", value: expiringMembers, icon: Clock, iconColor: '#ea580c', iconBg: 'color-mix(in srgb, #f97316 8%, transparent)', iconBorder: 'color-mix(in srgb, #f97316 28%, transparent)', trend: null },
    { label: "New This Month", value: newThisMonth, icon: UserPlus, iconColor: '#7c3aed', iconBg: 'color-mix(in srgb, #8b5cf6 8%, transparent)', iconBorder: 'color-mix(in srgb, #8b5cf6 28%, transparent)', trend: null },
  ];

  const filteredMembers = members.filter((m: any) =>
    !searchTerm ||
    m.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.mobileNo?.includes(searchTerm) ||
    m.biometricId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    String(m.deviceUserId || '').includes(searchTerm)
  );

  return (
    <div className="py-7 px-8 min-h-full [font-family:inherit]">

      {/* ── Header ── */}
      <div className="flex justify-between items-center flex-wrap gap-4 mb-7">
        <div>
          <h1 className="text-[26px] font-extrabold text-[color:var(--text-primary)] mt-0 mr-0 mb-1 ml-0 tracking-[-0.4px]">Member Management</h1>
          <p className="text-[13px] text-[color:var(--text-secondary)] m-0 font-medium">Manage all gym members from one centralized dashboard.</p>
        </div>

        {((canAddMember || role === "admin" || role === "superadmin" || role === "owner") && !['gymmanager', 'manager', 'trainer'].includes(role?.toLowerCase())) && (
          <div className="flex items-center gap-2.5">
            <button className="py-2.25 px-4 [background:var(--bg-card)] [border:1px_solid_var(--border-color)] text-[color:var(--text-secondary)] rounded-[10px] text-[13px] font-semibold cursor-pointer flex items-center gap-1.75 [box-shadow:0_1px_4px_rgba(0,0,0,0.06)]"
              onClick={handleDownloadTemplate}
            >
              <Download size={14} /> Template
            </button>
            <button className="py-2.25 px-4 [background:var(--bg-card)] [border:1px_solid_var(--border-color)] text-[color:var(--text-secondary)] rounded-[10px] text-[13px] font-semibold cursor-pointer flex items-center gap-1.75 [box-shadow:0_1px_4px_rgba(0,0,0,0.06)]"
              onClick={() => setShowCsvImport(true)}
            >
              <Upload size={14} /> Import
            </button>
            <button className="py-2.25 px-5 [background:#4f46e5] [border:none] text-[#fff] rounded-[10px] text-[13px] font-bold cursor-pointer flex items-center gap-2 [box-shadow:0_4px_14px_rgba(79,70,229,0.3)]"
              onClick={() => setShowAddMember(true)}
            >
              <UserPlus size={16} /> Add Member
            </button>
          </div>
        )}
      </div>

      {/* ── Stats Grid – 5 cols ── */}
      <div className="grid [grid-template-columns:repeat(5,1fr)] gap-3.5 mb-6">
        {stats.map((s, i) => (
          <div className="[background:var(--bg-card)] rounded-xl py-3.5 px-4 [border:1px_solid_var(--border-color)] [box-shadow:0_1px_8px_rgba(0,0,0,0.05)] min-w-0"
            key={i}
          >
            <div className="flex justify-between items-start mb-3">
              <div className="w-[38px] h-[38px] rounded-[10px] flex items-center justify-center shrink-0" style={{ background: s.iconBg, border: `1.5px solid ${s.iconBorder}`, color: s.iconColor }}>
                <s.icon size={18} strokeWidth={2.5} />
              </div>
            </div>
            <p className="text-[26px] font-extrabold text-[color:var(--text-primary)] mt-0 mr-0 mb-1 ml-0 leading-[1] tracking-[-0.5px]">
              {loading ? '—' : s.value}
            </p>
            <p className="text-[10px] font-bold text-[color:var(--text-muted)] uppercase tracking-[0.07em] m-0">{s.label}</p>
          </div>
        ))}
      </div>

      {/* ── Table & Filter Card ── */}
      <div className="[background:var(--bg-card)] rounded-2xl [box-shadow:0_2px_12px_rgba(0,0,0,0.04)] [border:1px_solid_var(--border-color)] overflow-hidden w-full">
        <div className="p-5">
          <MembersFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>
        <MembersTable
          members={filteredMembers}
          onViewMember={setSelectedMember}
          onAddMember={() => setShowAddMember(true)}
        />
      </div>

      {showAddMember && (
        <AddMemberModal
          onClose={() => setShowAddMember(false)}
          onSave={() => setShowAddMember(false)}
        />
      )}

      {selectedMember && (
        <MemberDetails
          member={selectedMember}
          onClose={() => setSelectedMember(null)}
        />
      )}

      {showCsvImport && (
        <CsvImportModal onClose={() => setShowCsvImport(false)} />
      )}
    </div>
  );
};

export default MembersPanel;
