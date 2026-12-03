import React, { useEffect, useState } from "react";
import { Search, History, Loader } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { fetchLiveAttendanceAction } from "@/features/attendance/attendanceActions";

const AttendancePanel: React.FC = () => {
  const dispatch = useAppDispatch();
  const { events, loading } = useAppSelector((state) => state.attendance);
  const [attendanceSearch, setAttendanceSearch] = useState("");

  useEffect(() => {
    dispatch(fetchLiveAttendanceAction());
    const interval = setInterval(() => {
      dispatch(fetchLiveAttendanceAction());
    }, 5000);
    return () => clearInterval(interval);
  }, [dispatch]);

  const filteredEvents = events.filter((e: any) => e.memberName?.toLowerCase().includes(attendanceSearch.toLowerCase()));

  return (
    <div className="page-container">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h2 className="page-title">Live Attendance</h2>
          <p className="page-subtitle">Real-time biometric check-ins</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="pulse-indicator">
            <div className="pulse-dot"></div>
          </div>
          <span className="text-[0.875rem] text-[color:var(--text-secondary)] font-medium">Live Feed Active</span>
        </div>
      </div>

      <div className="gym-card py-3 px-4 mb-5 flex items-center gap-2.5">
        <Search size={16} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
        <input className="[border:none] [outline:none] [background:transparent] text-[0.9rem] text-[color:var(--text-primary)] w-full"
          value={attendanceSearch}
          onChange={e => setAttendanceSearch(e.target.value)}
          placeholder="Search attendance by member name…"
        />
      </div>

      <div className="gym-card p-0 overflow-hidden">
        <div className="py-4 px-5 [border-bottom:1px_solid_var(--border-color)] [background:var(--bg-secondary)] flex items-center gap-2.5">
          <History size={18} style={{ color: "var(--primary)" }} />
          <h3 className="text-[1rem] font-bold text-[color:var(--text-primary)]">Recent Scans</h3>
          {loading && events.length === 0 && <Loader size={16} style={{ animation: "spin 1s linear infinite", marginLeft: "auto", color: "var(--primary)" }} />}
        </div>
        <div className="max-h-[calc(100vh_-_300px)] overflow-y-auto">
          {filteredEvents.length === 0 ? (
            <div className="p-10 text-center text-[color:var(--text-muted)]">
              No recent attendance records found.
            </div>
          ) : (
            filteredEvents.map((record: any, index: number) => {
              let statusColor = "#10b981";
              let statusBg = "rgba(16,185,129,0.1)";
              let statusLabel = "Success";

              if (record.status !== "SUCCESS") {
                statusColor = "#ef4444";
                statusBg = "rgba(239,68,68,0.1)";
                statusLabel = record.status.replace(/_/g, ' ');
              }

              return (
                <div className="py-4 px-5 [border-bottom:1px_solid_var(--border-color)] flex items-center justify-between [animation:slideIn_0.3s_ease_forwards]" key={index}>
                  <div className="flex items-center gap-4">
                    <div className="checkin-avatar [background:var(--primary-light)] text-[color:var(--primary)]">
                      {record.avatar || "??"}
                    </div>
                    <div>
                      <h4 className="m-0 text-[0.95rem] font-semibold text-[color:var(--text-primary)]">{record.memberName}</h4>
                      <p className="mt-1 mr-0 mb-0 ml-0 text-[0.8rem] text-[color:var(--text-muted)]">{record.time}</p>
                    </div>
                  </div>
                  <span className="text-[0.75rem] font-semibold py-1 px-2.5 rounded-xl" style={{ color: statusColor, background: statusBg }}>
                    {statusLabel}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default AttendancePanel;
