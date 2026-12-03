import { Activity, BarChart3, Loader } from "lucide-react";
import { useMemberDashboardContext } from "../MemberDashboardContext";

export function ReportsPanel() {
  const {
    reportType,
    setReportType,
    reportDate,
    setReportDate,
    downloadReportCSV,
    loadingReport,
    reportData,
  } = useMemberDashboardContext();
  return (
    <div className="page-container">
      <header className="page-header flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="page-title">Workout Reports</h2>
          <p className="page-subtitle">Analyze your training volume</p>
        </div>
        <div className="flex gap-3 flex-wrap">
          <select className="form-input w-[140px] cursor-pointer" value={reportType} onChange={e => setReportType(e.target.value as any)}>
            <option value="daily">Daily Report</option>
            <option value="monthly">Monthly Report</option>
            <option value="yearly">Yearly Report</option>
          </select>
          <input type={reportType === "yearly" ? "number" : reportType === "monthly" ? "month" : "date"} className="form-input w-[160px]" value={reportDate} onChange={e => setReportDate(e.target.value)} />
          <button className="btn-blue-outline" onClick={downloadReportCSV}>Download CSV</button>
        </div>
      </header>

      {loadingReport ? <div className="flex justify-center p-10">
          <Loader size={32} className="[animation:spin_1s_linear_infinite] text-[color:var(--primary)]" />
        </div> : !reportData || reportData.totalDuration === 0 ? <div className="gym-card text-center py-15 px-5">
          <BarChart3 size={48} className="text-[color:var(--border-color)] mt-0 mr-auto mb-4 ml-auto" />
          <h3 className="text-[1.2rem] font-bold mb-2">No data available</h3>
          <p className="text-[color:var(--text-muted)]">You haven't logged any workouts for this period.</p>
        </div> : <div>
          <div className="gym-card mb-6 py-6 px-8 [background:linear-gradient(135deg,var(--primary),#1e40af)] text-[#fff] flex items-center justify-between">
            <div>
              <h4 className="text-[rgba(255,255,255,0.8)] font-semibold text-[0.95rem] mb-1">Total Training Time</h4>
              <div className="text-[2.5rem] font-extrabold">{reportData.totalDuration} <span className="text-[1.2rem] font-semibold opacity-80">mins</span></div>
            </div>
            <Activity size={48} className="opacity-20" />
          </div>

          <div className="grid [grid-template-columns:repeat(auto-fill,minmax(300px,1fr))] gap-5">
            {Object.entries(reportData.report || {}).map(([bodyPart, data]: [string, any]) => <div key={bodyPart} className="gym-card">
                <div className="flex justify-between items-center mb-4 [border-bottom:1px_solid_var(--border-color)] pb-3">
                  <h4 className="font-bold text-[1.1rem] flex items-center gap-2">
                    <div className="w-[12px] h-[12px] rounded-[50%] [background:var(--primary)]"></div>
                    {bodyPart}
                  </h4>
                  <span className="font-extrabold text-[color:var(--primary)]">{data.totalMinutes} min</span>
                </div>
                <div className="flex flex-col gap-3">
                  {Object.entries(data.workouts).map(([name, mins]: [string, any]) => <div key={name} className="flex justify-between items-center text-[0.95rem]">
                      <span className="text-[color:var(--text-secondary)]">{name}</span>
                      <span className="font-semibold">{mins} m</span>
                    </div>)}
                </div>
              </div>)}
          </div>

          {reportType !== "daily" && reportData.logs && reportData.logs.length > 0 && <div className="mt-8">
              <h3 className="text-[1.2rem] font-bold mb-4">Day-wise Breakdown</h3>
              <div className="flex flex-col gap-4">
                {Object.entries(reportData.logs.reduce((acc: any, log: any) => {
            if (!acc[log.date]) acc[log.date] = [];
            acc[log.date].push(log);
            return acc;
          }, {})).sort((a: any, b: any) => b[0].localeCompare(a[0])).map(([date, logs]: [string, any]) => <div key={date} className="gym-card py-4 px-5">
                      <h4 className="text-[1rem] font-bold text-[color:var(--primary)] [border-bottom:1px_solid_var(--border-color)] pb-2 mb-3">
                        {new Date(date).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric"
              })}
                      </h4>
                      <div className="flex flex-col gap-2">
                        {logs.map((log: any, idx: number) => <div key={idx} className="flex justify-between items-center text-[0.95rem]">
                            <span className="text-[color:var(--text-primary)]">
                              {log.workoutName} <span className="text-[color:var(--text-muted)] text-[0.8rem] ml-1">({log.bodyPart})</span>
                            </span>
                            <span className="font-semibold">{log.duration} m</span>
                          </div>)}
                      </div>
                    </div>)}
              </div>
            </div>}
        </div>}
    </div>
  );
}
