import React, { useState, useEffect } from "react";
import { BookOpen, Video, Play, X, Dumbbell, Clock, ChevronLeft, Loader, Zap, CheckSquare, BarChart3 } from "lucide-react";
import { getWorkoutCategoriesApi, getWorkoutCategoryApi } from "@/features/workouts/workoutLibraryApi";

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

interface Category {
  _id: string;
  name: string;
  coverImage: string;
  description: string;
  videoCount: number;
}

interface VideoItem {
  _id: string;
  title: string;
  videoUrl: string;
  thumbnailUrl: string;
  bodyPart: string;
  musclesTargeted: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  durationSecs: number;
  description: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

const DIFF_STYLE: Record<string, { bg: string; text: string }> = {
  beginner:     { bg: "rgba(34, 197, 94, 0.15)", text: "#22c55e" },
  intermediate: { bg: "rgba(245, 158, 11, 0.15)", text: "#f59e0b" },
  advanced:     { bg: "rgba(239, 68, 68, 0.15)", text: "#ef4444" },
};

const fmtDuration = (secs: number) => {
  if (!secs) return null;
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return m > 0 ? `${m}m${s > 0 ? ` ${s}s` : ""}` : `${s}s`;
};

// Converts a YouTube watch URL to an embed URL
const toEmbedUrl = (url: string) => {
  if (!url) return url;
  // Already embed
  if (url.includes("youtube.com/embed/") || url.includes("youtu.be/embed/")) return url;
  // youtube.com/watch?v=
  const ytMatch = url.match(/[?&]v=([^&]+)/);
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  // youtu.be/ID
  const shortMatch = url.match(/youtu\.be\/([^?]+)/);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;
  // youtube.com/shorts/ID
  const shortsMatch = url.match(/youtube\.com\/shorts\/([^?&]+)/);
  if (shortsMatch) return `https://www.youtube.com/embed/${shortsMatch[1]}`;
  return url;
};

// ─────────────────────────────────────────────────────────────────────────────
// WorkoutLibraryPage
// ─────────────────────────────────────────────────────────────────────────────

const WorkoutLibraryPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCat, setSelectedCat] = useState<Category | null>(null);
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [videosLoading, setVideosLoading] = useState(false);
  const [playingVideo, setPlayingVideo] = useState<VideoItem | null>(null);

  // New states for the top panel
  const todayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const [selectedDay, setSelectedDay] = useState(todayName);
  const [selectedPlanItem, setSelectedPlanItem] = useState("");
  
  // Calculate current week's dates
  const weekDays = React.useMemo(() => {
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const now = new Date();
    const currentDay = now.getDay();
    const distanceToMonday = currentDay === 0 ? -6 : 1 - currentDay;
    
    const mondayDate = new Date(now);
    mondayDate.setDate(now.getDate() + distanceToMonday);
    
    return days.map((dayName, index) => {
      const d = new Date(mondayDate);
      d.setDate(mondayDate.getDate() + index);
      const dateStr = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
      return { dayName, dateStr };
    });
  }, []);

  const WORKOUT_PLAN: Record<string, string[]> = {
    "Monday": ["Chest", "Triceps"],
    "Tuesday": ["Back", "Biceps"],
    "Wednesday": ["Legs"],
    "Thursday": ["Shoulders", "Abs"],
    "Friday": ["Arms", "Forearms"],
    "Saturday": ["Cardio"],
    "Sunday": ["Rest"]
  };

  // Reset plan item when day changes
  useEffect(() => {
    setSelectedPlanItem("");
    setSelectedCat(null);
    setVideos([]);
  }, [selectedDay]);

  const handlePlanSelection = (item: string) => {
    setSelectedPlanItem(item);
    if (!item || item === "Rest") {
      setSelectedCat(null);
      setVideos([]);
      return;
    }
    
    // Try to find a category that matches 'item' loosely
    const match = categories.find(c => 
      c.name.toLowerCase().includes(item.toLowerCase()) || 
      item.toLowerCase().includes(c.name.toLowerCase())
    );
    
    if (match) {
      loadCategory(match);
    } else {
      // Create a dummy category to show "No Exercises Yet"
      setSelectedCat({
        _id: "dummy-" + item,
        name: item,
        coverImage: "",
        description: `Workout videos for ${item} are not uploaded yet.`,
        videoCount: 0
      });
      setVideos([]);
    }
  };

  const loadCategories = async () => {
    setLoading(true);
    try {
      const res = await getWorkoutCategoriesApi();
      setCategories(res.data.categories || []);
    } catch {
      // silent fail — backend might not have any yet
    } finally {
      setLoading(false);
    }
  };

  const loadCategory = async (cat: Category) => {
    setSelectedCat(cat);
    setVideosLoading(true);
    try {
      const res = await getWorkoutCategoryApi(cat._id);
      setVideos(res.data.videos || []);
    } catch {
      setVideos([]);
    } finally {
      setVideosLoading(false);
    }
  };

  useEffect(() => { loadCategories(); }, []);

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="page-container">
      {/* Header */}
      <header className="page-header flex items-center gap-3 mb-6">
        {selectedCat && (
          <button className="[background:var(--bg-secondary)] [border:1px_solid_var(--border-color)] rounded-lg p-2 cursor-pointer flex text-[color:var(--text-secondary)]"
            onClick={() => { setSelectedCat(null); setVideos([]); }}
          >
            <ChevronLeft size={18} />
          </button>
        )}
        <div>
          <h2 className="page-title flex items-center gap-2">
            <BookOpen size={22} color="var(--primary)" />
            {selectedCat ? selectedCat.name : "Workout Videos"}
          </h2>
          <p className="page-subtitle">
            {selectedCat
              ? `${videos.length} exercise${videos.length !== 1 ? "s" : ""} — click to watch`
              : "Browse workout categories curated by your gym"}
          </p>
        </div>
      </header>

      {/* ── Daily Planner Panel ────────────────────────────────────────────── */}
      <div className="flex flex-wrap justify-between items-center mb-6 [background:var(--bg-primary)] py-4 px-5 rounded-2xl [border:1px_solid_var(--border-color)] [box-shadow:0_2px_8px_rgba(0,0,0,0.02)] gap-4">
        {/* Left Side: Days */}
        <div className="hide-scrollbar flex gap-2 overflow-x-auto pb-1 [flex:1_1_auto]">
          {weekDays.map(({ dayName, dateStr }) => (
            <button className="py-2 px-4 rounded-xl [border:none] cursor-pointer [transition:all_0.2s] whitespace-nowrap flex flex-col items-center justify-center min-w-[90px]"
              key={dayName}
              onClick={() => setSelectedDay(dayName)}
              style={{ background: selectedDay === dayName ? "var(--primary)" : "var(--bg-secondary)", color: selectedDay === dayName ? "#fff" : "var(--text-secondary)" }}
            >
              <span className="font-semibold text-[14px]">{dayName}</span>
              <span className="text-[11px] mt-0.5" style={{ opacity: selectedDay === dayName ? 0.9 : 0.6 }}>{dateStr}</span>
            </button>
          ))}
        </div>

        {/* Right Side: Category Dropdown */}
        <div className="shrink-0 flex items-center gap-3">
          <span className="text-[14px] font-semibold text-[color:var(--text-secondary)]">
            Workout for {selectedDay}:
          </span>
          <div className="relative">
            <select className="pt-2.5 pr-9 pb-2.5 pl-4 rounded-xl [border:1px_solid_var(--border-color)] [background:var(--bg-secondary)] text-[color:var(--text-primary)] font-semibold text-[14px] [appearance:none] [outline:none] cursor-pointer min-w-[180px]"
              value={selectedPlanItem}
              onChange={(e) => handlePlanSelection(e.target.value)}
            >
              <option value="">Select Workout...</option>
              {WORKOUT_PLAN[selectedDay].map(workout => (
                <option key={workout} value={workout}>{workout}</option>
              ))}
            </select>
            {/* Custom dropdown arrow */}
            <div className="absolute right-3 top-[50%] [transform:translateY(-50%)] pointer-events-none text-[color:var(--text-muted)]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* ── Category grid ──────────────────────────────────────────────────── */}
      {!selectedCat && (
        loading ? (
          <div className="flex justify-center p-15">
            <Loader size={32} color="var(--primary)" style={{ animation: "spin 1s linear infinite" }} />
          </div>
        ) : categories.length === 0 ? (
          <div className="gym-card text-center py-15 px-5">
            <BookOpen size={48} style={{ color: "var(--border-color)", margin: "0 auto 16px" }} />
            <h3 className="text-[1.2rem] font-bold mb-2">Workout Videos Coming Soon</h3>
            <p className="text-[color:var(--text-muted)]">Your gym admin is preparing workout content.</p>
          </div>
        ) : (
          <div className="grid [grid-template-columns:repeat(auto-fill,minmax(230px,1fr))] gap-4.5">
            {categories.map((cat) => (
              <div
                key={cat._id}
                onClick={() => loadCategory(cat)}
                className="workout-cat-card rounded-2xl overflow-hidden cursor-pointer [background:var(--bg-primary)] [border:1px_solid_var(--border-color)] [box-shadow:0_2px_8px_rgba(0,0,0,0.06)] [transition:transform_0.15s,box-shadow_0.15s]"
              >
                <div className="h-[140px] overflow-hidden relative">
                  <img className="w-full h-full object-cover"
                    src={cat.coverImage}
                    alt={cat.name}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400";
                    }}
                  />
                  {/* Play overlay */}
                  <div className="cat-hover-overlay absolute inset-0 [background:rgba(0,0,0,0.25)] flex items-center justify-center opacity-0 [transition:opacity_0.2s]">
                    <div className="[background:rgba(255,255,255,0.9)] rounded-[50%] p-3">
                      <Play size={20} fill="#0f172a" color="#0f172a" />
                    </div>
                  </div>
                </div>
                <div className="py-3.5 px-4">
                  <div className="text-[1rem] font-bold text-[color:var(--text-primary)] mb-1">{cat.name}</div>
                  <div className="text-[0.8rem] text-[color:var(--text-muted)] flex items-center gap-1">
                    <Video size={12} /> {cat.videoCount} exercise{cat.videoCount !== 1 ? "s" : ""}
                  </div>
                  {cat.description && (
                    <div className="text-[0.8rem] text-[color:var(--text-secondary)] mt-1.5 leading-[1.4]">
                      {cat.description}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {/* ── Video list ─────────────────────────────────────────────────────── */}
      {selectedCat && (
        videosLoading ? (
          <div className="flex justify-center p-15">
            <Loader size={32} color="var(--primary)" style={{ animation: "spin 1s linear infinite" }} />
          </div>
        ) : videos.length === 0 ? (
          <div className="gym-card text-center py-15 px-5">
            <Video size={48} style={{ color: "var(--border-color)", margin: "0 auto 16px" }} />
            <h3 className="text-[1.2rem] font-bold mb-2">No Exercises Yet</h3>
            <p className="text-[color:var(--text-muted)]">Check back later, more content is coming.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3.5">
            {videos.map((v, idx) => {
              const diff = DIFF_STYLE[v.difficulty] || DIFF_STYLE.beginner;
              const dur = fmtDuration(v.durationSecs);
              return (
                <div
                  key={v._id}
                  className="gym-card flex items-start gap-6 p-6 [transition:all_0.2s]"
                >
                  {/* Thumbnail / index */}
                  {v.thumbnailUrl ? (
                    <div className="relative shrink-0 w-[180px] h-[180px] rounded-2xl overflow-hidden [background:#000] cursor-pointer" 
                      onClick={() => setPlayingVideo(v)}
                    >
                      <img className="w-full h-full object-cover"
                        src={v.thumbnailUrl}
                        alt={v.title}
                        onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-[48px] h-[48px] [background:var(--bg-card)] rounded-[50%] flex items-center justify-center [box-shadow:0_4px_12px_rgba(0,0,0,0.15)]">
                          <Play size={24} fill="currentColor" className="text-primary" style={{ marginLeft: 3 }} />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="w-[180px] h-[180px] rounded-2xl [background:var(--bg-secondary)] [border:1px_solid_var(--border-color)] flex items-center justify-center shrink-0 gap-1">
                      <span className="text-[1.2rem] font-bold text-[color:var(--text-muted)]">{idx + 1}</span>
                      <Play size={24} color="var(--primary)" />
                    </div>
                  )}

                  {/* Info */}
                  <div className="flex-1 flex flex-col">
                    <div className="text-[24px] font-extrabold text-[color:var(--text-primary)] mb-5 capitalize">
                      {v.title}
                    </div>

                    {/* Stats row */}
                    <div className="flex flex-wrap gap-3 mb-5 items-center">
                      {/* Muscle Group */}
                      <div className="flex gap-2.5 py-2 px-3 [background:rgba(59,130,246,0.12)] rounded-xl items-center">
                        <div className="text-primary"><Dumbbell size={16} /></div>
                        <div>
                          <div className="text-[11px] font-bold text-primary mb-0.5">Muscle Group</div>
                          <div className="text-[13px] font-semibold text-[color:var(--text-primary)] capitalize">{v.bodyPart}</div>
                        </div>
                      </div>

                      {/* Primary Muscle */}
                      {v.musclesTargeted?.length > 0 && (
                        <div className="flex gap-2.5 py-2 px-3 [background:rgba(34,197,94,0.12)] rounded-xl items-center">
                          <div className="text-[#22c55e]"><CheckSquare size={16} /></div>
                          <div>
                            <div className="text-[11px] font-bold text-[#22c55e] mb-0.5">Primary Muscle</div>
                            <div className="text-[13px] font-semibold text-[color:var(--text-primary)] capitalize">{v.musclesTargeted.join(", ")}</div>
                          </div>
                        </div>
                      )}

                      {/* Duration */}
                      {dur && (
                        <div className="flex gap-2.5 py-2 px-3 [background:var(--bg-secondary)] rounded-xl items-center">
                          <div className="text-[color:var(--text-muted)]"><Clock size={16} /></div>
                          <div>
                            <div className="text-[11px] font-bold text-[color:var(--text-muted)] mb-0.5">Duration</div>
                            <div className="text-[13px] font-semibold text-[color:var(--text-primary)]">{dur}</div>
                          </div>
                        </div>
                      )}

                      {/* Level */}
                      <div className="flex gap-2.5 py-2 px-3 rounded-xl items-center" style={{ background: diff.bg }}>
                        <div style={{ color: diff.text }}><BarChart3 size={16} /></div>
                        <div>
                          <div className="text-[11px] font-bold mb-0.5" style={{ color: diff.text }}>Level</div>
                          <div className="text-[13px] font-semibold capitalize" style={{ color: diff.text }}>{v.difficulty}</div>
                        </div>
                      </div>

                      <div className="flex-1"></div>

                      {/* Watch button */}
                      <button className="py-2.5 px-5 rounded-[10px] bg-primary text-[#fff] [border:none] text-[14px] font-semibold flex items-center gap-2 cursor-pointer [box-shadow:0_4px_12px_rgba(59,130,246,0.25)]" 
                        onClick={() => setPlayingVideo(v)}
                      >
                        <Play size={16} fill="#fff" /> Watch Exercise
                      </button>
                    </div>

                    {/* Description */}
                    {v.description && (
                      <div className="text-[14px] text-[color:var(--text-secondary)] leading-[1.6]">
                        {v.description}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )
      )}

      {/* ── Video Player Modal ──────────────────────────────────────────────── */}
      {playingVideo && (
        <div className="fixed inset-0 [background:rgba(0,0,0,0.75)] z-2000 flex items-center justify-center p-5"
          onClick={() => setPlayingVideo(null)}
        >
          <div className="[background:var(--bg-primary)] rounded-[20px] w-full max-w-[720px] overflow-hidden [box-shadow:0_32px_80px_rgba(0,0,0,0.4)] max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Video player */}
            <div className="relative pt-[56.25%] [background:#000]">
              {playingVideo.videoUrl.includes("youtube") || playingVideo.videoUrl.includes("youtu.be") ? (
                <iframe className="absolute inset-0 w-full h-full [border:none]"
                  src={toEmbedUrl(playingVideo.videoUrl)}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video className="absolute inset-0 w-full h-full"
                  src={playingVideo.videoUrl}
                  controls
                  autoPlay
                />
              )}
              <button className="absolute top-3 right-3 [background:rgba(0,0,0,0.6)] [border:none] rounded-[50%] text-[#fff] w-[36px] h-[36px] flex items-center justify-center cursor-pointer z-10"
                onClick={() => setPlayingVideo(null)}
              >
                <X size={18} />
              </button>
            </div>

            {/* Info */}
            <div className="pt-5 pr-6 pb-6 pl-6">
              <h3 className="text-[1.2rem] font-extrabold text-[color:var(--text-primary)] mb-2.5">
                {playingVideo.title}
              </h3>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="text-[12px] font-semibold py-1 px-3 rounded-[20px] [background:var(--bg-secondary)] [border:1px_solid_var(--border-color)] flex items-center gap-1.25">
                  <Dumbbell size={12} color="var(--primary)" /> {playingVideo.bodyPart}
                </span>
                {fmtDuration(playingVideo.durationSecs) && (
                  <span className="text-[12px] font-semibold py-1 px-3 rounded-[20px] [background:var(--bg-secondary)] [border:1px_solid_var(--border-color)] flex items-center gap-1.25">
                    <Clock size={12} /> {fmtDuration(playingVideo.durationSecs)}
                  </span>
                )}
                <span className="text-[12px] font-semibold py-1 px-3 rounded-[20px]" style={{ background: DIFF_STYLE[playingVideo.difficulty]?.bg || "var(--bg-subtle)", color: DIFF_STYLE[playingVideo.difficulty]?.text || "var(--text-secondary)" }}>
                  {playingVideo.difficulty}
                </span>
              </div>

              {playingVideo.musclesTargeted?.length > 0 && (
                <div className="mb-3">
                  <div className="text-[12px] font-bold text-[color:var(--text-secondary)] uppercase tracking-[0.05em] mb-1.5 flex items-center gap-1.5">
                    <Zap size={13} color="var(--primary)" /> Muscles Targeted
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {playingVideo.musclesTargeted.map((m) => (
                      <span className="text-[12px] font-semibold py-1 px-3 rounded-[20px] [background:var(--primary-light)] text-[color:var(--primary)]" key={m}>{m}</span>
                    ))}
                  </div>
                </div>
              )}

              {playingVideo.description && (
                <div>
                  <div className="text-[12px] font-bold text-[color:var(--text-secondary)] uppercase tracking-[0.05em] mb-1.5">
                    Description
                  </div>
                  <p className="text-[14px] text-[color:var(--text-primary)] leading-[1.7] m-0">
                    {playingVideo.description}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        .workout-cat-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.1) !important; }
        .workout-cat-card:hover .cat-hover-overlay { opacity: 1 !important; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default WorkoutLibraryPage;
