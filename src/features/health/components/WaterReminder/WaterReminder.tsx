import React, { useState, useEffect } from 'react';
import { Droplets, BellRing, BellOff, Clock, Check, GlassWater } from 'lucide-react';

const INTERVAL_OPTIONS = [
  { label: "Never", value: 0 },
  { label: "15 min", value: 15 },
  { label: "30 min", value: 30 },
  { label: "45 min", value: 45 },
  { label: "1 hour", value: 60 },
  { label: "2 hours", value: 120 },
  { label: "3 hours", value: 180 },
  { label: "4 hours", value: 240 },
  { label: "5 hours", value: 300 }
];

const WaterReminder: React.FC = () => {
  const [startTime, setStartTime] = useState<string>("08:00");
  const [endTime, setEndTime] = useState<string>("22:00");
  const [intervalMin, setIntervalMin] = useState<number>(0);
  
  const [activeSchedule, setActiveSchedule] = useState<{ start: string; end: string; interval: number } | null>(null);
  const [todayTimeline, setTodayTimeline] = useState<{ time: string; passed: boolean }[]>([]);
  
  const [intakeCount, setIntakeCount] = useState<number>(0);
  const [intakeGoal, setIntakeGoal] = useState<number>(12); // Default to 12 glasses
  
  const [remindersEnabled, setRemindersEnabled] = useState<boolean>(false);
  const [errors, setErrors] = useState<{ start?: string; end?: string }>({});

  useEffect(() => {
    // Load state from localStorage on mount
    const saved = localStorage.getItem("water_reminder_schedule");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setActiveSchedule(parsed);
        setStartTime(parsed.start);
        setEndTime(parsed.end);
        setIntervalMin(parsed.interval);
        setRemindersEnabled(parsed.enabled !== false);
        if (parsed.enabled !== false && parsed.interval > 0) {
          generateTimeline(parsed.start, parsed.end, parsed.interval);
        }
      } catch (e) {
        console.error("Error parsing saved schedule");
      }
    }

    const savedIntake = localStorage.getItem("water_intake_data");
    if (savedIntake) {
      try {
        const parsed = JSON.parse(savedIntake);
        // Reset if it's a new day
        const todayStr = new Date().toISOString().split("T")[0];
        if (parsed.date === todayStr) {
          setIntakeCount(parsed.count || 0);
          setIntakeGoal(parsed.goal || 12);
        } else {
          // New day!
          setIntakeCount(0);
          setIntakeGoal(parsed.goal || 12);
          localStorage.setItem("water_intake_data", JSON.stringify({ date: todayStr, count: 0, goal: parsed.goal || 12 }));
        }
      } catch (e) {}
    } else {
      const todayStr = new Date().toISOString().split("T")[0];
      localStorage.setItem("water_intake_data", JSON.stringify({ date: todayStr, count: 0, goal: 12 }));
    }
    
    // Auto-update timeline passed state every minute and check for day rollover
    const interval = setInterval(() => {
      setTodayTimeline(prev => [...prev].map(t => ({
        ...t,
        passed: isTimePassed(t.time)
      })));

      const todayStr = new Date().toISOString().split("T")[0];
      const savedIntake = localStorage.getItem("water_intake_data");
      if (savedIntake) {
        try {
          const parsed = JSON.parse(savedIntake);
          if (parsed.date !== todayStr) {
            setIntakeCount(0);
            localStorage.setItem("water_intake_data", JSON.stringify({ date: todayStr, count: 0, goal: parsed.goal || 12 }));
          }
        } catch(e){}
      }
    }, 60000);
    
    return () => clearInterval(interval);
  }, []);

  const saveIntake = (newCount: number) => {
    setIntakeCount(newCount);
    const todayStr = new Date().toISOString().split("T")[0];
    localStorage.setItem("water_intake_data", JSON.stringify({ date: todayStr, count: newCount, goal: intakeGoal }));
  };

  const handleDrinkWater = () => {
    const todayStr = new Date().toISOString().split("T")[0];
    const savedIntake = localStorage.getItem("water_intake_data");
    let currentCount = intakeCount;
    if (savedIntake) {
      try {
        const parsed = JSON.parse(savedIntake);
        if (parsed.date !== todayStr) {
          currentCount = 0; // Reset before adding if it's a new day
        }
      } catch(e){}
    }
    saveIntake(currentCount + 1);
  };

  const isTimePassed = (timeStr: string) => {
    const now = new Date();
    const currentMins = now.getHours() * 60 + now.getMinutes();
    
    const [h, m] = timeStr.split(":").map(Number);
    const targetMins = h * 60 + m;
    
    return currentMins >= targetMins;
  };

  const generateTimeline = (start: string, end: string, interval: number) => {
    if (interval === 0) {
      setTodayTimeline([]);
      return [];
    }

    const times: string[] = [];
    const timelineData: { time: string; passed: boolean }[] = [];
    
    const [startH, startM] = start.split(":").map(Number);
    const [endH, endM] = end.split(":").map(Number);
    
    const startMins = startH * 60 + startM;
    let endMins = endH * 60 + endM;
    
    if (endMins <= startMins) {
      endMins += 24 * 60; // Roll over to next day
    }

    // Generate times for the next 7 days
    for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
      let currTotalMins = startMins;
      
      while (currTotalMins <= endMins) {
        const h = Math.floor(currTotalMins / 60) % 24;
        const m = currTotalMins % 60;
        
        const timeStr = `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
        const isNextDayOffset = currTotalMins >= 24 * 60 ? 1 : 0;
        
        const targetDate = new Date();
        targetDate.setDate(targetDate.getDate() + dayOffset + isNextDayOffset);
        targetDate.setHours(h, m, 0, 0);
        
        // Only populate visual timeline for today (dayOffset 0)
        if (dayOffset === 0) {
          timelineData.push({
            time: timeStr,
            passed: isNextDayOffset === 0 ? isTimePassed(timeStr) : false
          });
        }
        
        times.push(targetDate.toISOString());
        currTotalMins += interval;
      }
    }
    
    setTodayTimeline(timelineData);
    return times;
  };

  const notifyServiceWorker = (times: string[]) => {
    if ("serviceWorker" in navigator && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({
        type: "SCHEDULE_REMINDERS",
        times
      });
    }
  };

  const cancelServiceWorkerReminders = () => {
    if ("serviceWorker" in navigator && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({
        type: "CANCEL_REMINDERS"
      });
    }
  };

  const handleSetReminder = async () => {
    setErrors({});
    if (intervalMin !== 0) {
      if (!startTime || !endTime) {
        setErrors({
          start: !startTime ? "Required" : undefined,
          end: !endTime ? "Required" : undefined
        });
        return;
      }
      if (startTime === endTime) {
        setErrors({ end: "End time must be different from Start time" });
        return;
      }
    }

    if (intervalMin === 0) {
      // Cancel
      setActiveSchedule({ start: startTime, end: endTime, interval: 0 });
      setRemindersEnabled(false);
      localStorage.setItem("water_reminder_schedule", JSON.stringify({ start: startTime, end: endTime, interval: 0, enabled: false }));
      cancelServiceWorkerReminders();
      setTodayTimeline([]);
      return;
    }

    // Request permission
    if ("Notification" in window) {
      let perm = Notification.permission;
      if (perm === "default") {
        perm = await Notification.requestPermission();
      }
      
      if (perm === "denied") {
        alert("Notifications are blocked! Please enable them in your browser settings to use Water Reminders.");
        return;
      }

      if (perm === "granted") {
        const schedule = { start: startTime, end: endTime, interval: intervalMin, enabled: true };
        setActiveSchedule(schedule);
        setRemindersEnabled(true);
        localStorage.setItem("water_reminder_schedule", JSON.stringify(schedule));
        
        const scheduledDates = generateTimeline(startTime, endTime, intervalMin);
        notifyServiceWorker(scheduledDates);
      }
    } else {
      alert("Your browser does not support notifications.");
    }
  };

  const toggleMasterSwitch = () => {
    const nextState = !remindersEnabled;
    setRemindersEnabled(nextState);
    
    if (activeSchedule) {
      const updated = { ...activeSchedule, enabled: nextState };
      localStorage.setItem("water_reminder_schedule", JSON.stringify(updated));
      
      if (nextState) {
        const scheduledDates = generateTimeline(activeSchedule.start, activeSchedule.end, activeSchedule.interval);
        notifyServiceWorker(scheduledDates);
      } else {
        cancelServiceWorkerReminders();
      }
    }
  };

  const getIntervalLabel = (val: number) => {
    const opt = INTERVAL_OPTIONS.find(o => o.value === val);
    return opt ? opt.label : `${val} min`;
  };

  return (
    <div className="[background:var(--bg-card)] [border:1px_solid_var(--border-color)] rounded-[20px] overflow-hidden [box-shadow:0_4px_12px_rgba(0,0,0,0.03)]">
      {/* Header */}
      <div className="flex justify-between items-center py-6 px-8 [background:var(--bg-secondary)] [border-bottom:1px_solid_var(--border-color)]">
        <div className="flex items-center gap-4">
          <div className="[background:rgba(14,165,233,0.1)] text-[#0ea5e9] p-3 rounded-xl">
            <Droplets size={24} />
          </div>
          <div>
            <h3 className="text-[1.3rem] font-extrabold text-[color:var(--text-primary)] m-0">Water Reminder</h3>
            <p className="text-[0.85rem] text-[color:var(--text-muted)] mt-1 mr-0 mb-0 ml-0">Stay hydrated throughout the day</p>
          </div>
        </div>
        
        {activeSchedule && activeSchedule.interval > 0 && (
          <div className="flex items-center gap-3">
            <span className="text-[0.85rem] font-semibold" style={{ color: remindersEnabled ? "var(--text-primary)" : "var(--text-muted)" }}>
              {remindersEnabled ? "Reminders On" : "Reminders Off"}
            </span>
            <label className="switch">
              <input type="checkbox" checked={remindersEnabled} onChange={toggleMasterSwitch} />
              <span className="slider" style={{ background: remindersEnabled ? "#0ea5e9" : undefined }} />
            </label>
          </div>
        )}
      </div>

      <div className="p-8 flex flex-col gap-8">
        
        {/* Top Section: Intake Tracker */}
        <div className="flex gap-6 flex-wrap items-center justify-between [background:var(--bg-secondary)] p-6 rounded-2xl [border:1px_solid_var(--border-color)]">
          <div className="flex items-center gap-5">
            <div className="relative w-[80px] h-[80px] flex items-center justify-center [background:var(--bg-card)] rounded-[50%] [box-shadow:0_4px_12px_rgba(14,165,233,0.15)] [border:2px_solid_#0ea5e9]">
              <GlassWater size={36} color="#0ea5e9" />
              <div className="absolute -bottom-2.5 [background:#0ea5e9] text-white py-0.5 px-2 rounded-[10px] text-[0.75rem] font-extrabold">
                {Math.round((intakeCount / intakeGoal) * 100)}%
              </div>
            </div>
            <div>
              <h4 className="mt-0 mr-0 mb-1 ml-0 text-[1.2rem] font-extrabold">{intakeCount} / {intakeGoal} Glasses</h4>
              <p className="m-0 text-[0.85rem] text-[color:var(--text-secondary)] font-medium">Goal: {intakeGoal} glasses today</p>
            </div>
          </div>
          
          <button className="flex items-center gap-2 [background:#0ea5e9] text-white [border:none] py-3 px-6 rounded-xl font-bold text-[1rem] cursor-pointer [box-shadow:0_4px_12px_rgba(14,165,233,0.3)] [transition:transform_0.2s]" 
            onClick={handleDrinkWater}
            onMouseOver={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}
          >
            <Droplets size={20} /> I drank water 💧
          </button>
        </div>

        {/* Configuration Section */}
        <div className="flex flex-col gap-6">
          
          <div className="flex gap-5 flex-wrap">
            <div className="flex-1 min-w-[150px]">
              <label className="block text-[0.9rem] font-bold text-[color:var(--text-primary)] mb-2">Start Time</label>
              <input className="w-full py-3.5 px-4 rounded-xl [background:var(--bg-secondary)] text-[color:var(--text-primary)] text-[1rem] font-semibold [outline:none]" 
                type="time" 
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                style={{ border: `1px solid ${errors.start ? "var(--danger)" : "var(--border-color)"}` }}
              />
              {errors.start && <span className="text-[color:var(--danger)] text-[0.8rem] font-semibold mt-1 block">{errors.start}</span>}
            </div>

            <div className="flex-1 min-w-[150px]">
              <label className="block text-[0.9rem] font-bold text-[color:var(--text-primary)] mb-2">End Time</label>
              <input className="w-full py-3.5 px-4 rounded-xl [background:var(--bg-secondary)] text-[color:var(--text-primary)] text-[1rem] font-semibold [outline:none]" 
                type="time" 
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                style={{ border: `1px solid ${errors.end ? "var(--danger)" : "var(--border-color)"}` }}
              />
              {errors.end && <span className="text-[color:var(--danger)] text-[0.8rem] font-semibold mt-1 block">{errors.end}</span>}
            </div>
          </div>

          <div>
            <label className="block text-[0.9rem] font-bold text-[color:var(--text-primary)] mb-3">Reminder Interval</label>
            <div className="flex flex-wrap gap-2.5">
              {INTERVAL_OPTIONS.map(opt => {
                const isSelected = intervalMin === opt.value;
                return (
                  <button className="py-2.5 px-4 rounded-[20px] font-semibold text-[0.9rem] cursor-pointer [transition:all_0.2s]"
                    key={opt.value}
                    onClick={() => {
                      setIntervalMin(opt.value);
                      if (errors.start || errors.end) setErrors({});
                    }}
                    style={{ background: isSelected ? "#0ea5e9" : "var(--bg-secondary)", color: isSelected ? "white" : "var(--text-primary)", border: `1px solid ${isSelected ? "#0ea5e9" : "var(--border-color)"}`, boxShadow: isSelected ? "0 4px 12px rgba(14, 165, 233, 0.2)" : "none" }}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex items-center gap-4 mt-2">
            <button className="flex-1 flex items-center justify-center gap-2 [background:var(--primary)] text-white [border:none] p-4 rounded-xl font-bold text-[1.05rem] cursor-pointer [box-shadow:0_4px_12px_rgba(99,102,241,0.25)] [transition:transform_0.2s]" 
              onClick={handleSetReminder}
              onMouseOver={e => e.currentTarget.style.transform = "translateY(-2px)"}
              onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              {intervalMin === 0 ? <><BellOff size={20} /> Turn Off Reminders</> : <><BellRing size={20} /> Set Reminder Schedule</>}
            </button>
          </div>
          
        </div>

        {/* Timeline Visualization */}
        {activeSchedule && remindersEnabled && intervalMin > 0 && todayTimeline.length > 0 && (
          <div className="mt-4 [border-top:1px_dashed_var(--border-color)] pt-8">
            <div className="flex items-center justify-between mb-5">
              <h4 className="m-0 text-[1.1rem] font-extrabold">Today's Schedule</h4>
              <span className="text-[0.85rem] text-[color:var(--text-muted)] font-semibold flex items-center gap-1.5">
                <Clock size={14} /> Every {getIntervalLabel(activeSchedule.interval)}
              </span>
            </div>
            
            <div className="flex gap-3 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none]">
              {todayTimeline.map((item, idx) => {
                const isPassed = item.passed;
                const isNext = !isPassed && (idx === 0 || todayTimeline[idx - 1].passed);

                return (
                  <div className="min-w-[80px] flex flex-col items-center gap-2" key={idx} style={{ opacity: isPassed ? 0.5 : 1 }}>
                    <div className="w-[40px] h-[40px] rounded-[50%] flex items-center justify-center" style={{ background: isPassed ? "var(--bg-secondary)" : isNext ? "#0ea5e9" : "var(--bg-card)", border: `2px solid ${isPassed ? "var(--border-color)" : isNext ? "#0ea5e9" : "var(--border-color)"}`, color: isPassed ? "var(--text-muted)" : isNext ? "white" : "var(--text-primary)", boxShadow: isNext ? "0 4px 12px rgba(14, 165, 233, 0.3)" : "none" }}>
                      {isPassed ? <Check size={20} /> : <Droplets size={20} />}
                    </div>
                    <span className="text-[0.8rem]" style={{ fontWeight: isNext ? 800 : 600, color: isNext ? "#0ea5e9" : "var(--text-secondary)" }}>
                      {item.time}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WaterReminder;
