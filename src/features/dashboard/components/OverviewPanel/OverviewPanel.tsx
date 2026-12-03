import React, { useState, useEffect } from "react";
import { Users, CheckCircle2, Dumbbell, CreditCard, ChevronRight, UserPlus, ClipboardList, UserCog, AlertTriangle, Activity, Target } from "lucide-react";
import { useAppSelector } from "@/app/hooks";
import { getDashboardOverviewApi } from "@/features/dashboard/dashboardApi";
import { getTrialsApi } from "@/features/members/trialApi";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import ChartCard from "@/components/charts/ChartCard";
import ChartTooltip from "@/components/charts/ChartTooltip";
import { SERIES, gridProps, xAxisProps, yAxisProps, barProps, cursorBand, formatCompact } from "@/components/charts/chartTheme";

interface Props {
  ownerName: string;
  gymName: string;
  role: string;
  canAddMember: boolean;
  setActiveTab: (tab: any) => void;
  setShowAddMember: (show: boolean) => void;
  setShowAddTrainer: (show: boolean) => void;
}

const OverviewPanel: React.FC<Props> = ({
  ownerName,
  gymName,
  role,
  canAddMember,
  setActiveTab,
  setShowAddMember,
  setShowAddTrainer,
}) => {
  const { members } = useAppSelector((state) => state.member);
  const { trainers } = useAppSelector((state) => state.trainer);
  const [dashboardData, setDashboardData] = useState<any>({
    totalMembers: members.length,
    activeMembers: members.filter((m: any) => m.status === "Active").length,
    membersJoinedThisMonth: 0,
    revenueThisMonth: 0,
    expiringMembersCount: 0,
    todayAttendanceCount: 0,
    pendingLeadsCount: 0,
    chartData: [],
    totalPtMembers: 0,
    todayPtAttendanceCount: 0,
    totalTodayAttendanceCount: 0,
    expiringPtMembersCount: 0
  });
  const [expiringTrials, setExpiringTrials] = useState<any[]>([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await getDashboardOverviewApi(role);
        if (response.data) {
          setDashboardData((prev: any) => ({
            ...prev,
            ...response.data
          }));
        }
      } catch (error) {
        console.error(`Error fetching dashboard overview for role ${role}:`, error);
      }
    };

    const fetchExpiringTrials = async () => {
      try {
        const response = await getTrialsApi();
        if (response.data && response.data.trials) {
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          const expiring = response.data.trials.filter((t: any) => {
            if (t.status !== 'active') return false;
            const end = new Date(t.endDate);
            end.setHours(0, 0, 0, 0);
            return end.getTime() === today.getTime();
          });
          setExpiringTrials(expiring);
        }
      } catch (error) {
        console.error("Error fetching trials:", error);
      }
    };

    fetchDashboardData();
    fetchExpiringTrials();
  }, [role]);

  let stats: any[] = [];
  if (role === 'trainer') {
    stats = [
      { label: "PT Members", value: dashboardData.totalPtMembers || 0, icon: Users, color: "#2563eb", bg: "rgba(37,99,235,0.1)" },
      { label: "PT Joined This Month", value: dashboardData.ptMembersJoinedThisMonth || 0, icon: UserPlus, color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
      { label: "PT Check-ins", value: dashboardData.todayPtAttendanceCount || 0, icon: CheckCircle2, color: "#10b981", bg: "rgba(16,185,129,0.1)" },
      { label: "Expiring PTs (7D)", value: dashboardData.expiringPtMembersCount || 0, icon: AlertTriangle, color: "#ef4444", bg: "rgba(239,68,68,0.1)" },
      { label: "Gym Footfall", value: dashboardData.totalTodayAttendanceCount || 0, icon: Activity, color: "#0ea5e9", bg: "rgba(14,165,233,0.1)" },
    ];
  } else {
    stats = [
      { label: "Total Members", value: dashboardData.totalMembers, icon: Users, color: "#2563eb", bg: "rgba(37,99,235,0.1)" },
      { label: "Active Members", value: dashboardData.activeMembers, icon: CheckCircle2, color: "#10b981", bg: "rgba(16,185,129,0.1)" },
      { label: "Joined This Month", value: dashboardData.membersJoinedThisMonth, icon: UserPlus, color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
    ];

    // Only show revenue to admins/owners, not managers
    if (role !== 'gymmanager' && role !== 'manager') {
      stats.push({ label: "Revenue (Mo.)", value: `₹${(dashboardData.revenueThisMonth || 0).toLocaleString('en-IN')}`, icon: CreditCard, color: "#8b5cf6", bg: "rgba(139,92,246,0.1)" });
    }

    stats.push(
      { label: "Expiring (7 Days)", value: dashboardData.expiringMembersCount, icon: AlertTriangle, color: "#ef4444", bg: "rgba(239,68,68,0.1)" },
      { label: "Today's Footfall", value: dashboardData.todayAttendanceCount, icon: Activity, color: "#0ea5e9", bg: "rgba(14,165,233,0.1)" },
      { label: "Pending Leads", value: dashboardData.pendingLeadsCount, icon: Target, color: "#ec4899", bg: "rgba(236,72,153,0.1)" }
    );
  }

  // ── Joins chart data: merge member + PT monthly series by month name ──────
  const isTrainer = role === 'trainer';
  const memberSeries: { name: string; joined: number }[] = dashboardData.chartData || [];
  const ptSeries: { name: string; joined: number }[] = dashboardData.ptChartData || [];
  const joinSeries = isTrainer
    ? [{ key: "members", label: "PT members", color: SERIES[0] }]
    : [{ key: "members", label: "Members", color: SERIES[0] }, { key: "pt", label: "PT members", color: SERIES[1] }];
  const monthNames = [...memberSeries.map(d => d.name), ...ptSeries.map(d => d.name).filter(n => !memberSeries.some(d => d.name === n))];
  const joinData = monthNames.map(name => ({
    name,
    members: memberSeries.find(d => d.name === name)?.joined ?? 0,
    pt: ptSeries.find(d => d.name === name)?.joined ?? 0,
  }));
  const totalJoined = joinData.reduce((s, d) => s + d.members, 0);
  const totalPt = joinData.reduce((s, d) => s + d.pt, 0);

  return (
    <div className="page-container">
      <div className="page-header">
        <h2 className="page-title">Welcome back, {ownerName.split(" ")[0]} 👋</h2>
        <p className="page-subtitle">Here's what's happening at {gymName} today.</p>
      </div>

      {expiringTrials.length > 0 && (
        <div className="[background:color-mix(in_srgb,#f59e0b_8%,transparent)] [border:1px_solid_color-mix(in_srgb,#f59e0b_14%,transparent)] rounded-xl py-4 px-5 mb-5 flex items-center gap-3">
          <AlertTriangle size={24} color="#d97706" />
          <div className="flex-1">
            <h4 className="m-0 text-[#92400e] text-[16px]">{expiringTrials.length} Trial(s) Expiring Today!</h4>
            <p className="mt-1 mr-0 mb-0 ml-0 text-[#b45309] text-[14px]">
              {expiringTrials.map(t => t.name).join(', ')}. Reach out to convert them to members!
            </p>
          </div>
          <button className="py-2 px-4 [background:#d97706] text-[#fff] [border:none] rounded-lg font-semibold cursor-pointer"
            onClick={() => setActiveTab('trial_members')}
          >
            View Trials
          </button>
        </div>
      )}

      <div className="stats-grid">
        {stats.map((s, i) => (
          <div key={i} className="gym-card stat-card p-4 min-w-[220px] flex gap-4 items-center">
            <div className="stat-icon-container p-3 rounded-xl flex items-center justify-center" style={{ background: s.bg }}>
              <s.icon size={26} style={{ color: s.color }} />
            </div>
            <div className="stat-info flex flex-col">
              <span className="stat-value text-[1.5rem] font-bold text-[color:var(--text-primary)]">{s.value}</span>
              <span className="stat-label text-[0.85rem] text-[color:var(--text-muted)] font-medium">{s.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Joins chart — members + PT as one grouped column chart */}
      <ChartCard
        className="mb-5"
        title={isTrainer ? "PT member joins" : "Member joins"}
        description={isTrainer ? "New PT members per month, this year" : "New members and PT members per month, this year"}
        value={formatCompact(totalJoined)}
        valueCaption={isTrainer ? "PT members this year" : `members this year · ${formatCompact(totalPt)} PT`}
        legend={joinSeries.map(s => ({ label: s.label, color: s.color }))}
        table={{
          columns: ["Month", ...joinSeries.map(s => s.label)],
          rows: joinData.map((d: Record<string, any>) => [d.name, ...joinSeries.map(s => d[s.key] ?? 0)])
        }}
        empty={joinData.length === 0}
        height={260}
      >
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={joinData} barGap={2} barCategoryGap="28%" margin={{ top: 4, right: 4, left: -8, bottom: 0 }}>
            <CartesianGrid {...gridProps} />
            <XAxis dataKey="name" {...xAxisProps} />
            <YAxis {...yAxisProps} />
            <Tooltip content={<ChartTooltip />} cursor={cursorBand} />
            {joinSeries.map(s => (
              <Bar key={s.key} dataKey={s.key} name={s.label} fill={s.color} {...barProps} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="dashboard-grid" style={{ gridTemplateColumns: role === 'trainer' ? '1fr' : undefined }}>
        {role !== 'trainer' && (
          <div className="gym-card">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-[1rem] font-bold text-[color:var(--text-primary)]">Recent Members</h3>
              <button className="btn-blue-outline text-[0.78rem] py-1.25 px-3" onClick={() => setActiveTab("members")}>
                View All <ChevronRight size={14} />
              </button>
            </div>
            <div className="checkin-list">
              {members.slice(0, 5).map((m: any) => (
                <div key={m.id} className="checkin-item">
                  <div className="checkin-member">
                    <div className="checkin-avatar [background:var(--primary-light)] text-[color:var(--primary)] text-[0.78rem] font-bold">
                      {m.avatar}
                    </div>
                    <div>
                      <div className="checkin-name">{m.name}</div>
                      <div className="checkin-time">{m.plan} · {m.joined}</div>
                    </div>
                  </div>
                  <span className={`checkin-status ${m.status === "Active" ? "status-active" : "status-inactive"}`}>
                    {m.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-5">
          <div className="gym-card">
            <h3 className="text-[1rem] font-bold text-[color:var(--text-primary)] mb-4">Quick Actions</h3>
            <div className="actions-grid">
              {[
                { label: "Add Member", icon: UserPlus, action: () => { setActiveTab("members"); setShowAddMember(true); }, hide: !canAddMember || ['gymmanager', 'manager', 'trainer'].includes(role?.toLowerCase()) },
                { label: "Add Trainer", icon: Dumbbell, action: () => { setActiveTab("trainers"); setShowAddTrainer(true); }, hide: role === "trainer" },
                { label: "View Plans", icon: ClipboardList, action: () => setActiveTab("plans") },
                { label: "Managers", icon: UserCog, action: () => setActiveTab("managers"), hide: role === "gymmanager" || role === "trainer" },
              ].filter(a => !a.hide).map(({ label, icon: Icon, action }) => (
                <button key={label} className="action-btn" onClick={action}>
                  <Icon size={20} />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="gym-card">
            <h3 className="text-[1rem] font-bold text-[color:var(--text-primary)] mb-4">Trainers On Duty</h3>
            <div className="flex flex-col gap-3">
              {trainers.filter((t: any) => t.status === "Active" || t.isActive).map((t: any) => (
                <div className="flex items-center gap-3" key={t._id || t.id}>
                  <div className="checkin-avatar [background:rgba(245,158,11,0.1)] text-[#f59e0b] text-[0.75rem] font-bold w-[38px] h-[38px] rounded-[50%] flex items-center justify-center shrink-0">
                    {t.name?.slice(0, 2).toUpperCase() || t.fullName?.slice(0, 2).toUpperCase() || "??"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[0.875rem] font-semibold text-[color:var(--text-primary)] whitespace-nowrap overflow-hidden [text-overflow:ellipsis]">{t.name || t.fullName}</div>
                    <div className="text-[0.75rem] text-[color:var(--text-muted)]">{t.specialty || "Fitness Trainer"}</div>
                  </div>
                  <span className="text-[0.72rem] font-semibold [background:rgba(16,185,129,0.1)] text-[#10b981] py-0.75 px-2 rounded-xl shrink-0">Active</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewPanel;
