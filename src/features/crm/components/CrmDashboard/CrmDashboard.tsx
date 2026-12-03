import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { fetchCrmDashboardAction } from "@/features/crm/crmActions";
import { Users, PhoneCall, CalendarClock, UserCheck, TrendingUp, AlertTriangle } from "lucide-react";
import ChartCard from "@/components/charts/ChartCard";
import BarList from "@/components/charts/BarList";
import type { BarListItem } from "@/components/charts/BarList";
import { formatCompact } from "@/components/charts/chartTheme";

const CrmDashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const { dashboard, loading } = useAppSelector((state) => state.crm);

  useEffect(() => {
    dispatch(fetchCrmDashboardAction());
  }, [dispatch]);

  if (loading || !dashboard) {
    return <div className="p-10 text-center">Loading dashboard...</div>;
  }

  const toItems = (dataArray: { _id: string; count: number }[] | undefined): BarListItem[] =>
    (dataArray ?? []).map((item) => ({ label: item._id || "Unknown", value: item.count }));

  const sourceData = toItems(dashboard.sourceDistribution);
  const statusData = toItems(dashboard.statusDistribution);
  const totalLeads = sourceData.reduce((s, d) => s + d.value, 0);

  return (
    <div className="crm-dashboard">
      <div className="stats-grid mb-7.5">
        <div className="gym-card stat-card">
          <div className="stat-icon-container [background:rgba(0,136,254,0.1)]">
            <Users size={22} style={{ color: '#0088FE' }} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{dashboard.totalLeads}</span>
            <span className="stat-label">Total Leads</span>
          </div>
        </div>
        <div className="gym-card stat-card">
          <div className="stat-icon-container [background:rgba(0,196,159,0.1)]">
            <PhoneCall size={22} style={{ color: '#00C49F' }} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{dashboard.todaysLeads}</span>
            <span className="stat-label">Today's Leads</span>
          </div>
        </div>
        <div className="gym-card stat-card">
          <div className="stat-icon-container [background:rgba(255,187,40,0.1)]">
            <CalendarClock size={22} style={{ color: '#FFBB28' }} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{dashboard.todaysFollowUps}</span>
            <span className="stat-label">Today's Follow-ups</span>
          </div>
        </div>
        <div className="gym-card stat-card">
          <div className="stat-icon-container [background:rgba(255,128,66,0.1)]">
            <UserCheck size={22} style={{ color: '#FF8042' }} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{dashboard.joinedMembers}</span>
            <span className="stat-label">Joined Members</span>
          </div>
        </div>
        <div className="gym-card stat-card">
          <div className="stat-icon-container [background:rgba(162,139,254,0.1)]">
            <TrendingUp size={22} style={{ color: '#a28bfe' }} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{dashboard.conversionRate}%</span>
            <span className="stat-label">Conversion Rate</span>
          </div>
        </div>
        <div className="gym-card stat-card">
          <div className="stat-icon-container [background:rgba(253,121,168,0.1)]">
            <AlertTriangle size={22} style={{ color: '#fd79a8' }} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{dashboard.lostLeads}</span>
            <span className="stat-label">Lost Leads</span>
          </div>
        </div>
      </div>

      <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(320px,1fr))]">
        <ChartCard
          title="Lead sources"
          description="Where your leads come from"
          value={formatCompact(totalLeads)}
          valueCaption="leads"
          table={{ columns: ["Source", "Leads", "Share"], rows: sourceData.map(d => [d.label, d.value, `${Math.round((d.value / (totalLeads || 1)) * 100)}%`]) }}
          empty={sourceData.length === 0}
          emptyMessage="No leads yet."
          height={180}
          fluid
        >
          <BarList items={sourceData} showShare />
        </ChartCard>

        <ChartCard
          title="Lead pipeline"
          description="Leads at each status"
          value={`${dashboard.conversionRate ?? 0}%`}
          valueCaption="conversion rate"
          table={{ columns: ["Status", "Leads"], rows: statusData.map(d => [d.label, d.value]) }}
          empty={statusData.length === 0}
          emptyMessage="No leads yet."
          height={180}
          fluid
        >
          <BarList items={statusData} sort={false} color="var(--chart-2)" />
        </ChartCard>
      </div>
    </div>
  );
};

export default CrmDashboard;
