import { Target, ShieldCheck, Flame } from "lucide-react";
import { useMemberDashboardContext } from "../MemberDashboardContext";

export function ChallengesPanel() {
  const {
    currentLevel,
    currentXp,
    nextLevelXp,
    progressPercent,
    streakStats,
    dailyChallenges,
    attendance,
    generatedDietPlanToday,
    handleCompleteChallenge,
  } = useMemberDashboardContext();
  return (
    <div className="page-container">
      <header className="page-header mb-6">
        <div>
          <h2 className="page-title flex items-center gap-2.5">
            <ShieldCheck size={24} color="#6366f1" /> Challenges & Rewards
          </h2>
          <p className="page-subtitle">Complete tasks to earn XP and level up!</p>
        </div>
      </header>

      {/* Level Progress */}
      <div className="gym-card mb-6 py-6 px-8 [background:linear-gradient(135deg,#4f46e5,#3730a3)] text-[#fff] flex items-center justify-between relative overflow-hidden">
        <div className="absolute opacity-10 [transform:scale(2)] -right-7.5 -top-7.5">
          <ShieldCheck size={120} />
        </div>
        <div className="w-full z-1">
          <div className="flex justify-between items-end mb-3">
            <div>
              <span className="text-[0.9rem] opacity-80 font-semibold">Current Level</span>
              <h3 className="text-[2.5rem] font-extrabold m-0 leading-[1]">{currentLevel}</h3>
            </div>
            <div className="text-right">
              <span className="text-[1.2rem] font-bold">{currentXp}</span>
              <span className="opacity-70 text-[0.9rem]"> / {nextLevelXp} XP</span>
            </div>
          </div>
          <div className="w-full h-[12px] [background:rgba(0,0,0,0.2)] rounded-md overflow-hidden">
            <div style={{
            width: `${progressPercent}%`
          }} className="h-full [background:#f59e0b] [transition:width_0.5s_ease-out]" />
          </div>
          <p className="mt-3 mr-0 mb-0 ml-0 text-[0.85rem] opacity-80 font-medium">
            {nextLevelXp - currentXp} XP needed for Level {currentLevel + 1}
          </p>
        </div>
      </div>

      {streakStats && <div className="gym-card mb-6 [border:2px_solid_rgba(245,158,11,0.3)] relative overflow-hidden">
          <div className="absolute opacity-5 [transform:scale(3)] -right-5 -top-5"><Flame size={100} color="#f59e0b" /></div>
          <div className="flex justify-between items-center mb-5 z-1 relative">
            <div className="flex items-center gap-3">
              <div className="[background:rgba(245,158,11,0.1)] p-3 rounded-xl text-[#f59e0b]">
                <Flame size={24} />
              </div>
              <div>
                <h3 className="text-[1.2rem] font-extrabold m-0 text-[color:var(--text-primary)]">Daily Streak</h3>
                <p className="text-[0.85rem] text-[color:var(--text-secondary)] m-0">Keep showing up to unlock rewards!</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-[2rem] font-black text-[#f59e0b] leading-[1]">{streakStats.currentStreak || 0}</span>
              <span className="text-[0.9rem] text-[color:var(--text-muted)] ml-1.5 font-bold">Days</span>
            </div>
          </div>

          <div className="flex gap-3 overflow-x-auto overflow-y-hidden z-1 relative pt-2 pr-2 pb-4 pl-2">
            {streakStats.milestones?.map((m: any, i: number) => <div key={i} style={{
          background: m.achieved ? "var(--bg-card)" : "var(--bg-secondary)",
          border: `2px solid ${m.achieved ? "#f59e0b" : "var(--border-color)"}`,
          boxShadow: m.achieved ? "0 4px 12px rgba(245, 158, 11, 0.15)" : "none",
          opacity: m.achieved ? 1 : 0.5
        }} className="[flex:0_0_auto] w-[110px] py-4 px-3 rounded-2xl flex flex-col items-center justify-center gap-2 [transition:all_0.3s]">
                <div style={{
            background: m.achieved ? "linear-gradient(135deg, #fcd34d, #f59e0b)" : "var(--border-color)",
            color: m.achieved ? "white" : "var(--text-muted)"
          }} className="p-2.5 rounded-[50%] flex items-center justify-center w-[44px] h-[44px]">
                  <span className="text-[1.5rem] leading-[1]">
                    {m.name === "Bronze" ? "🥉" : m.name === "Silver" ? "🥈" : m.name === "Gold" ? "🥇" : m.name === "Platinum" ? "🏆" : m.name === "Diamond" ? "💎" : m.name === "Champion" ? "👑" : "🏅"}
                  </span>
                </div>
                <div className="text-center">
                  <div style={{
              color: m.achieved ? "var(--text-primary)" : "var(--text-muted)"
            }} className="text-[0.8rem] font-extrabold">{m.name}</div>
                  <div className="text-[0.7rem] font-semibold text-[color:var(--text-secondary)]">{m.target} Days</div>
                </div>
              </div>)}
          </div>
        </div>}

      {/* Daily Challenges */}
      <div className="gym-card mb-6">
        <h3 className="text-[1.2rem] font-bold mb-4 flex items-center gap-2">
          <Target size={20} color="var(--primary)" /> Daily Challenges
        </h3>
        <div className="flex flex-col gap-3">
          {dailyChallenges.map(c => {
          const isEligible = c.id === 1 ? attendance.length > 0 : c.id === 2 ? generatedDietPlanToday : c.id === 3 ? (streakStats?.currentStreak || 0) >= 30 : false;
          const btnDisabled = c.completed || !isEligible;
          return <div key={c.id} style={{
            opacity: c.completed ? 0.6 : 1
          }} className="flex justify-between items-center [background:var(--bg-secondary)] py-4 px-5 rounded-xl [border:1px_solid_var(--border-color)]">
                <div>
                  <h4 style={{
                color: c.completed ? "var(--text-muted)" : "var(--text-primary)"
              }} className="mt-0 mr-0 mb-1 ml-0 text-[1rem] font-bold">{c.text}</h4>
                  <span className="text-[#f59e0b] font-bold text-[0.85rem]">+{c.xp} XP</span>
                  {!c.completed && !isEligible && <span className="text-[color:var(--text-muted)] text-[0.75rem] ml-3">Not completed yet</span>}
                </div>
                <button className={`${c.completed ? "btn-blue-outline" : "btn-blue"} py-2 px-4 rounded-lg`} disabled={btnDisabled} onClick={() => handleCompleteChallenge(c.id, c.xp)} style={{
              opacity: btnDisabled ? 0.5 : 1,
              cursor: btnDisabled ? "not-allowed" : "pointer",
              border: c.completed ? "1px solid var(--border-color)" : ""
            }}>
                  {c.completed ? "Claimed" : "Claim"}
                </button>
              </div>;
        })}
        </div>
      </div>
    </div>
  );
}
