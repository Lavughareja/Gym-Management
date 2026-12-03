import { Loader, ChevronRight, CheckCircle2 } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useMemberDashboardContext } from "../MemberDashboardContext";
import ChartCard from "@/components/charts/ChartCard";
import ChartTooltip from "@/components/charts/ChartTooltip";
import { SERIES, gridProps, xAxisProps, yAxisProps, areaProps, cursorLine } from "@/components/charts/chartTheme";

const weekday = (val: string) => new Date(val).toLocaleDateString(undefined, { weekday: "short" });

export function OverviewPanel() {
  const {
    userName,
    profile,
    prevMonth,
    selectedDate,
    nextMonth,
    loadingAttendance,
    firstDay,
    daysInMonth,
    currentYear,
    currentMonth,
    attendedDates,
    selectedDateString,
    setSelectedDate,
    selectedDateLogs,
    weeklyStats,
  } = useMemberDashboardContext();
  const weekDays: { gymMinutes?: number; workoutMinutes?: number }[] = weeklyStats?.dailyData ?? [];
  const weekGymMinutes = weekDays.reduce((s, d) => s + (d.gymMinutes ?? 0), 0);
  const weekWorkoutMinutes = weekDays.reduce((s, d) => s + (d.workoutMinutes ?? 0), 0);

  return (
    <div className="page-container">
      <header className="page-header">
        <div>
          <h2 className="page-title">Welcome back, {userName.split(" ")[0]} 💪</h2>
          <p className="page-subtitle">Track your progress and crush your goals!</p>
        </div>
      </header>

      <div className="flex flex-col gap-5">
        {profile?.planEndDate && <div className="gym-card [background:var(--primary-light)] [border:1px_solid_var(--primary)]">
            <h3 className="text-[1.2rem] font-bold text-[color:var(--primary)] mb-2">My Active Plan</h3>
            <div className="flex justify-between items-center">
              <div>
                <div className="text-[1.1rem] font-semibold">{profile.planId ? profile.planId.name : "Gym Membership"}</div>
                <div className="text-[0.875rem] text-[color:var(--text-secondary)]">Expires on: {new Date(profile.planEndDate).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric"
              })}</div>
              </div>
              <div className="[background:var(--primary)] text-[#fff] py-1.5 px-3 rounded-2xl text-[0.8rem] font-semibold">Active</div>
            </div>
          </div>}

        <div className="flex flex-wrap gap-5 items-start">
          {/* Calendar side */}
          <div className="[flex:1_1_350px] flex flex-col gap-5">
            <div className="gym-card">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-[1.2rem] font-bold">Attendance Calendar</h3>
                <div className="flex items-center gap-3">
                  <button onClick={prevMonth} className="[background:none] [border:none] cursor-pointer text-[color:var(--text-primary)]"><ChevronRight size={20} className="[transform:rotate(180deg)]" /></button>
                  <span className="font-semibold text-[0.9rem]">{selectedDate.toLocaleString('default', {
                    month: 'short',
                    year: 'numeric'
                  })}</span>
                  <button onClick={nextMonth} className="[background:none] [border:none] cursor-pointer text-[color:var(--text-primary)]"><ChevronRight size={20} /></button>
                </div>
              </div>
              
              {loadingAttendance ? <div className="flex justify-center p-5">
                  <Loader size={24} className="[animation:spin_1s_linear_infinite] text-[color:var(--primary)]" />
                </div> : <div className="grid [grid-template-columns:repeat(7,1fr)] gap-1">
                  {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => <div key={day} className="text-center font-semibold text-[0.75rem] text-[color:var(--text-secondary)] mb-1">{day}</div>)}
                  
                  {Array.from({
                length: firstDay
              }).map((_, i) => <div key={`empty-${i}`} />)}
                  
                  {Array.from({
                length: daysInMonth
              }).map((_, i) => {
                const day = i + 1;
                const dateObj = new Date(currentYear, currentMonth, day);
                const localDate = new Date(dateObj.getTime() - dateObj.getTimezoneOffset() * 60000).toISOString().split("T")[0];
                const isAttended = attendedDates.has(localDate);
                const isSelected = selectedDateString === localDate;
                const isPastOrToday = new Date().toISOString().split("T")[0] >= localDate;
                let bg = "var(--bg-secondary)";
                let color = "var(--text-primary)";
                if (isAttended) {
                  bg = "rgba(16,185,129,0.15)";
                  color = "#10b981";
                } else if (isPastOrToday) {
                  bg = "rgba(239,68,68,0.15)";
                  color = "var(--danger)";
                }
                return <div key={day} onClick={() => setSelectedDate(dateObj)} style={{
                  background: bg,
                  color: color,
                  border: isSelected ? "2px solid var(--primary)" : "1px solid transparent"
                }} className="py-2 px-0 flex items-center justify-center rounded-md font-semibold cursor-pointer text-[0.85rem]">
                        {day}
                      </div>;
              })}
                </div>}
            </div>

            {selectedDateLogs.length > 0 && <div className="gym-card">
                <h3 className="text-[1.1rem] font-bold mb-3">Logs for {selectedDate.toLocaleDateString('en-GB')}</h3>
                <div className="flex flex-col gap-2">
                  {selectedDateLogs.map((a: any, i) => <div key={i} className="flex justify-between [background:var(--bg-secondary)] py-2.5 px-3 rounded-lg [border:1px_solid_var(--border-color)]">
                      <div className="flex items-center gap-2.5">
                        <div className="[background:var(--primary-light)] p-1.5 rounded-md text-[color:var(--primary)]">
                          <CheckCircle2 size={16} />
                        </div>
                        <div>
                          <span className="font-semibold text-[color:var(--text-primary)] block text-[0.9rem]">
                            {i === 0 ? "Check In" : i === selectedDateLogs.length - 1 ? "Check Out" : "Log"}
                          </span>
                          <span className="text-[0.8rem] text-[color:var(--text-secondary)]">{a.time}</span>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <span style={{
                    color: a.status === "SUCCESS" ? "#10b981" : "var(--danger)",
                    background: a.status === "SUCCESS" ? "rgba(16,185,129,0.1)" : "rgba(239,68,68,0.1)"
                  }} className="text-[0.75rem] font-bold py-0.5 px-1.5 rounded-[10px]">
                          {a.status}
                        </span>
                      </div>
                    </div>)}
                </div>
              </div>}
          </div>

          {/* Weekly Stats side */}
          {weeklyStats && <ChartCard
              className="[flex:2_1_500px]"
              title="Weekly overview"
              description="Minutes in the gym and minutes training, last 7 days"
              value={`${weekGymMinutes.toLocaleString("en-IN")} min`}
              valueCaption={`in the gym · ${weekWorkoutMinutes.toLocaleString("en-IN")} min training`}
              legend={[{ label: "Gym time", color: SERIES[0] }, { label: "Workout time", color: SERIES[1] }]}
              table={{
                columns: ["Day", "Gym time (min)", "Workout time (min)"],
                rows: (weeklyStats.dailyData || []).map((d: any) => [weekday(d.date), d.gymMinutes ?? 0, d.workoutMinutes ?? 0])
              }}
              empty={!weeklyStats.dailyData?.length}
              height={240}
              footer={<div className="border-t border-[color:var(--border-color)] pt-4">
              <h4 className="text-[14px] font-semibold mb-3 text-[color:var(--text-primary)]">Muscle group trends <span className="font-normal text-[color:var(--text-secondary)]">vs last week</span></h4>
              {weeklyStats.trends.length === 0 ? <div className="text-[0.9rem] text-[color:var(--text-muted)]">No trend data available yet.</div> : <div className="grid [grid-template-columns:repeat(auto-fill,minmax(180px,1fr))] gap-3">
                  {weeklyStats.trends.map((t: any) => <div key={t.bodyPart} className="[background:var(--bg-secondary)] p-3 rounded-xl [border:1px_solid_var(--border-color)]">
                      <div className="text-[0.85rem] text-[color:var(--text-secondary)] mb-1 font-semibold">{t.bodyPart}</div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-[1.1rem] font-bold">{t.currentWeekMins}m</span>
                        {t.status === 'gain' ? <span className="text-[#10b981] text-[0.75rem] font-semibold flex items-center">
                            <ChevronRight size={14} className="[transform:rotate(-90deg)]" /> +{t.currentWeekMins - t.lastWeekMins}m
                          </span> : t.status === 'loss' ? <span className="text-[color:var(--danger)] text-[0.75rem] font-semibold flex items-center">
                            <ChevronRight size={14} className="[transform:rotate(90deg)]" /> {t.currentWeekMins - t.lastWeekMins}m
                          </span> : <span className="text-[color:var(--text-muted)] text-[0.75rem] font-semibold">No change</span>}
                      </div>
                    </div>)}
                </div>}
              </div>}
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyStats.dailyData} margin={{ top: 4, right: 4, left: -8, bottom: 0 }}>
                  <CartesianGrid {...gridProps} />
                  <XAxis dataKey="date" tickFormatter={weekday} {...xAxisProps} />
                  <YAxis {...yAxisProps} />
                  <Tooltip content={<ChartTooltip labelFormatter={l => weekday(String(l))} valueFormatter={v => `${v} min`} />} cursor={cursorLine} />
                  <Area dataKey="gymMinutes" name="Gym time" {...areaProps(SERIES[0])} />
                  <Area dataKey="workoutMinutes" name="Workout time" {...areaProps(SERIES[1])} />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>}
        </div>
      </div>
    </div>
  );
}
