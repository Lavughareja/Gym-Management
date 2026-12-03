import React, { useState, useEffect } from "react";
import { Activity, Dumbbell, BarChart3, LayoutDashboard, CreditCard, ClipboardList, ShieldCheck, BookOpen, UserCheck, Bell } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { getTodayAttendanceApi, getMemberAttendanceHistoryApi } from "@/features/attendance/attendanceApi";
import { getWorkoutsApi, createWorkoutApi, logWorkoutApi, getWorkoutReportApi, deleteWorkoutApi } from "@/features/workouts/workoutApi";
import { getMeApi } from "@/features/members/memberApi";
import { getPlansApi } from "@/features/plans/planApi";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import { showSnackbar } from "@/components/GlobalSnackbar/snackbarSlice";
import { getWeeklyStatsApi, getStreakStatsApi, completeChallengeApi } from "@/features/members/memberApi";
import { getLatestBmiReportApi, uploadBmiReportApi } from "@/features/health/bmiApi";
import { getMemberDietHistoryApi, generateDietPlanApi, generateDietPlanFromWorkoutApi } from "@/features/health/dietApi";
import { fetchMemberPtInfoAction, fetchPtWorkoutPlansAction, fetchPtDietPlansAction, fetchPtMeasurementsAction } from "@/features/pt/ptActions";
import { DEFAULT_WORKOUTS, MEMBER_PANEL_ROUTES, getMemberPanelFromPath } from "./memberDashboardData";
import { fetchSubscriptionAction } from "@/features/subscription/subscriptionSlice";
import type { Tab } from "./memberDashboardData";

/**
 * All state, data loading and handlers for the member dashboard.
 * Panels read these through MemberDashboardContext.
 */
export function useMemberDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const {
    user
  } = useAppSelector(state => state.auth);
  const ptState = useAppSelector(s => s.pt);
  // The gym's plan decides which member modules exist
  const subscription = useAppSelector(s => s.subscription);
  useEffect(() => {
    dispatch(fetchSubscriptionAction());
  }, [dispatch]);
  const {
    branding
  } = useSelector((state: RootState) => state.whiteLabel);
  const localUserStr = localStorage.getItem("dashUser");
  const localUser = localUserStr ? JSON.parse(localUserStr) : null;
  const userName = (user as any)?.fullName || localUser?.ownerName || "Member";
  const gymName = localUser?.gymId?.name || "GymInvite Gym";
  const activeTab = getMemberPanelFromPath(location.pathname);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarDietExpanded, setSidebarDietExpanded] = useState(false);
  const [sidebarHealthExpanded, setSidebarHealthExpanded] = useState(false);
  const [healthMonitorSection, setHealthMonitorSection] = useState<"bmi" | "calories" | "water" | "health_kit">("bmi");
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark-theme"));
  const [showChangePassword, setShowChangePassword] = useState(false);
  useEffect(() => {
    if (location.pathname === "/member" || location.pathname === "/member/") {
      navigate("/member/overview", {
        replace: true
      });
      return;
    }
    const parts = location.pathname.split("/");
    if (parts.length > 3) {
      const subPath = parts[3];
      if (activeTab === "health_monitor") {
        if (subPath === "bmi") setHealthMonitorSection("bmi");else if (subPath === "calories") setHealthMonitorSection("calories");else if (subPath === "water-reminder") setHealthMonitorSection("water");else if (subPath === "health-kit") setHealthMonitorSection("health_kit");
        setSidebarHealthExpanded(true);
      } else if (activeTab === "diet") {
        if (subPath === "normal") setExpandedMainSections({
          normalDiet: true,
          aiDiet: false
        });else if (subPath === "premium") setExpandedMainSections({
          normalDiet: false,
          aiDiet: true
        });
        setSidebarDietExpanded(true);
      }
    }
  }, [location.pathname, activeTab, navigate]);
  const goToPanel = (id: string, subId?: string) => {
    let path = MEMBER_PANEL_ROUTES[id] || "/member/overview";
    if (subId) {
      path = `${path}/${subId}`;
    }
    navigate(path);
    setSidebarOpen(false);
  };
  const handleLogout = async () => {
    const {
      removeFcmToken
    } = await import("@/services/firebase");
    await removeFcmToken().catch(() => {});
    const {
      logoutAction
    } = await import("@/features/auth/authActions");
    await dispatch(logoutAction());
    localStorage.removeItem("dashUser");
    navigate("/login", {
      replace: true
    });
  };
  const [attendance, setAttendance] = useState<any[]>([]);
  const [attendanceHistory, setAttendanceHistory] = useState<any[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [loadingAttendance, setLoadingAttendance] = useState(false);
  const [weeklyStats, setWeeklyStats] = useState<{
    dailyData: any[];
    trends: any[];
  } | null>(null);
  const [streakStats, setStreakStats] = useState<{
    currentStreak: number;
    milestones: any[];
  } | null>(null);
  const [workouts, setWorkouts] = useState<any[]>([]);
  const [loadingWorkouts, setLoadingWorkouts] = useState(false);
  const [showAddWorkout, setShowAddWorkout] = useState(false);
  const [newWorkout, setNewWorkout] = useState({
    name: "",
    bodyPart: "Chest"
  });
  const [workoutToDelete, setWorkoutToDelete] = useState<any>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletedDefaults, setDeletedDefaults] = useState<string[]>(() => {
    const saved = localStorage.getItem("deletedDefaults");
    return saved ? JSON.parse(saved) : [];
  });
  const [activeWorkout, setActiveWorkout] = useState<any | null>(() => {
    const saved = localStorage.getItem("activeWorkout");
    return saved ? JSON.parse(saved) : null;
  });
  const [workoutStartTime, setWorkoutStartTime] = useState<Date | null>(() => {
    const saved = localStorage.getItem("workoutStartTime");
    return saved ? new Date(saved) : null;
  });
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [customCategories, setCustomCategories] = useState<string[]>([]);
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [reportType, setReportType] = useState<"daily" | "monthly" | "yearly">("daily");
  const [reportDate, setReportDate] = useState<string>(new Date().toISOString().split("T")[0]);
  const [reportData, setReportData] = useState<any>(null);
  const [loadingReport, setLoadingReport] = useState(false);
  const [plans, setPlans] = useState<any[]>([]);
  const [loadingPlans, setLoadingPlans] = useState(false);
  const [dietPlans, setDietPlans] = useState<any[]>([]);
  const [latestBmiPhoto, setLatestBmiPhoto] = useState<any>(null);
  const [loadingDiet, setLoadingDiet] = useState(false);
  const [uploadingBmi, setUploadingBmi] = useState(false);
  const [isGeneratingDiet, setIsGeneratingDiet] = useState(false);
  const [selectedDietDay, setSelectedDietDay] = useState(1);
  const [selectedGenericDay, setSelectedGenericDay] = useState(1);
  const [expandedMainSections, setExpandedMainSections] = useState({
    normalDiet: true,
    aiDiet: false
  });
  const [expandedDietMeals, setExpandedDietMeals] = useState<Record<string, boolean>>({});
  const toggleDietMeal = (key: string) => {
    setExpandedDietMeals(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };
  const [dietGoal, setDietGoal] = useState("Weight Loss");
  const [showAiModal, setShowAiModal] = useState(false);
  const [isGeneratingWorkoutDiet, setIsGeneratingWorkoutDiet] = useState(false);
  const [workoutDietGoal, setWorkoutDietGoal] = useState("Weight Loss");
  const [memberAge, setMemberAge] = useState<number | "">("");
  const [memberHeight, setMemberHeight] = useState<number | "">("");
  const [memberWeight, setMemberWeight] = useState<number | "">("");
  const [profile, setProfile] = useState<any>(null);
  const [ptDate, setPtDate] = useState<string>(new Date().toISOString().split("T")[0]);
  const handlePtDateChange = (newDate: string) => {
    setPtDate(newDate);
    if (profile?._id) {
      dispatch(fetchPtWorkoutPlansAction(profile._id, newDate));
      dispatch(fetchPtDietPlansAction(profile._id, newDate));
      dispatch(fetchPtMeasurementsAction(profile._id, newDate));
    }
  };
  const [dailyChallenges, setDailyChallenges] = useState([{
    id: 1,
    text: "Complete a workout session today",
    xp: 10,
    completed: false
  }, {
    id: 2,
    text: "Generate a Diet Plan",
    xp: 20,
    completed: false
  }, {
    id: 3,
    text: "Maintain a 30-day streak",
    xp: 80,
    completed: false
  }]);
  const [generatedDietPlanToday, setGeneratedDietPlanToday] = useState(false);
  useEffect(() => {
    fetchProfile();
    if (activeTab === "overview") {
      fetchAttendance();
    } else if (activeTab === "workouts") {
      fetchWorkouts();
    } else if (activeTab === "reports") {
      fetchReport();
    } else if (activeTab === "plans") {
      fetchPlans();
    } else if (activeTab === "diet") {
      fetchDietData();
    } else if (activeTab === "pt" && profile?._id) {
      dispatch(fetchPtWorkoutPlansAction(profile._id, ptDate));
      dispatch(fetchPtDietPlansAction(profile._id, ptDate));
      dispatch(fetchPtMeasurementsAction(profile._id, ptDate));
    }
  }, [activeTab, reportType, reportDate, profile?._id]);
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (activeWorkout && workoutStartTime) {
      interval = setInterval(() => {
        setElapsedSeconds(Math.floor((new Date().getTime() - workoutStartTime.getTime()) / 1000));
      }, 1000);
    } else {
      setElapsedSeconds(0);
    }
    return () => clearInterval(interval);
  }, [activeWorkout, workoutStartTime]);
  const formatTime = (totalSeconds: number) => {
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor(totalSeconds % 3600 / 60);
    const s = totalSeconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };
  const fetchProfile = async () => {
    try {
      const res = await getMeApi();
      setProfile(res.data.user);
      // Fetch PT info right after getting the member ID
      if (res.data.user?._id) {
        dispatch(fetchMemberPtInfoAction(res.data.user._id));
      }
    } catch (err) {
      console.error(err);
    }
  };
  const fetchAttendance = async () => {
    setLoadingAttendance(true);
    try {
      const resAtt = await getTodayAttendanceApi();
      if (resAtt.data?.attendance) {
        setAttendance(resAtt.data.attendance);
      }
    } catch (err) {
      console.error("Attendance fetch error", err);
      setAttendance([{
        id: 1,
        time: "07:30 AM",
        status: "SUCCESS"
      }, {
        id: 2,
        time: "09:00 AM",
        status: "SUCCESS"
      }]);
    }
    try {
      const historyRes = await getMemberAttendanceHistoryApi();
      if (historyRes.data?.attendance) {
        setAttendanceHistory(historyRes.data.attendance);
      }
    } catch (err) {
      console.error("History fetch error", err);
    }
    try {
      const resStats = await getWeeklyStatsApi();
      if (resStats.data) {
        setWeeklyStats(resStats.data);
      }
    } catch (err) {
      console.error("Weekly stats fetch error", err);
    }
    try {
      const resStreak = await getStreakStatsApi();
      if (resStreak.data) {
        setStreakStats(resStreak.data);
      }
    } catch (err) {
      console.error("Streak stats fetch error", err);
    }
    setLoadingAttendance(false);
  };
  const fetchWorkouts = async () => {
    setLoadingWorkouts(true);
    try {
      const res = await getWorkoutsApi();
      const customWorkouts = res.data.workouts || [];
      const mergedWorkouts = [...DEFAULT_WORKOUTS.filter(dw => !deletedDefaults.includes(dw._id))];
      for (const cw of customWorkouts) {
        if (!mergedWorkouts.some(dw => dw.name.toLowerCase() === cw.name.toLowerCase() && dw.bodyPart === cw.bodyPart)) {
          mergedWorkouts.push(cw);
        }
      }
      setWorkouts(mergedWorkouts);
    } catch (err) {
      console.error(err);
      setWorkouts(DEFAULT_WORKOUTS.filter(dw => !deletedDefaults.includes(dw._id)));
    } finally {
      setLoadingWorkouts(false);
    }
  };
  const fetchPlans = async () => {
    setLoadingPlans(true);
    try {
      const res = await getPlansApi();
      setPlans(res.data.plans || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingPlans(false);
    }
  };
  const fetchDietData = async () => {
    if (!profile?._id) return;
    setLoadingDiet(true);
    try {
      const [dietRes, bmiRes] = await Promise.all([getMemberDietHistoryApi(profile._id), getLatestBmiReportApi(profile._id)]);
      setDietPlans(dietRes.data.dietPlans || []);
      setLatestBmiPhoto(bmiRes.data.report || null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingDiet(false);
    }
  };
  const handleDownloadReport = async (url: string) => {
    try {
      if (url.includes('cloudinary.com')) {
        const parts = url.split('/upload/');
        if (parts.length === 2) {
          const downloadUrl = `${parts[0]}/upload/fl_attachment/${parts[1]}`;
          const link = document.createElement('a');
          link.href = downloadUrl;
          link.download = '';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          return;
        }
      }
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = url.split('/').pop() || 'report';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Download failed", error);
      window.open(url, '_blank');
    }
  };
  const handleUploadBmi = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    if (!profile?._id) return;
    const file = e.target.files[0];
    const formData = new FormData();
    formData.append("image", file);
    formData.append("memberId", profile._id);
    formData.append("goal", dietGoal);
    setUploadingBmi(true);
    try {
      await uploadBmiReportApi(formData);
      dispatch(showSnackbar({
        message: "BMI Report uploaded successfully!",
        type: "success"
      }));
      fetchDietData();
    } catch (err: any) {
      const msg = err?.response?.data?.message || "Failed to upload BMI Report";
      dispatch(showSnackbar({
        message: msg,
        type: "error"
      }));
    } finally {
      setUploadingBmi(false);
    }
  };
  const handleGenerateDiet = async (bmiReportId: string) => {
    if ((profile?.aiCredits || 0) < 1) {
      dispatch(showSnackbar({
        message: "Not enough AI credits! Please purchase credits first.",
        type: "error"
      }));
      setShowAiModal(true);
      return;
    }
    setIsGeneratingDiet(true);
    try {
      const res = await generateDietPlanApi({
        bmiReportId,
        goal: dietGoal
      });
      dispatch(showSnackbar({
        message: "Diet Plan Generated!",
        type: "success"
      }));
      // Update credits locally
      if (res.data.remainingCredits !== undefined) {
        setProfile((prev: any) => ({
          ...prev,
          aiCredits: res.data.remainingCredits
        }));
      }
      setGeneratedDietPlanToday(true);
      fetchDietData();
    } catch (err: any) {
      dispatch(showSnackbar({
        message: err?.response?.data?.message || "Failed to generate diet plan",
        type: "error"
      }));
    } finally {
      setIsGeneratingDiet(false);
    }
  };
  const handleGenerateWorkoutDiet = async () => {
    if (!memberAge || !memberHeight || !memberWeight) {
      dispatch(showSnackbar({
        message: "Please fill in age, height, and weight.",
        type: "error"
      }));
      return;
    }
    if ((profile?.aiCredits || 0) < 1) {
      dispatch(showSnackbar({
        message: "Not enough AI credits! Please purchase credits first.",
        type: "error"
      }));
      setShowAiModal(true);
      return;
    }
    setIsGeneratingWorkoutDiet(true);
    try {
      const res = await generateDietPlanFromWorkoutApi({
        age: Number(memberAge),
        height: Number(memberHeight),
        weight: Number(memberWeight),
        goal: workoutDietGoal
      });
      dispatch(showSnackbar({
        message: "Workout Diet Plan Generated!",
        type: "success"
      }));
      if (res.data.remainingCredits !== undefined) {
        setProfile((prev: any) => ({
          ...prev,
          aiCredits: res.data.remainingCredits
        }));
      }
      setGeneratedDietPlanToday(true);
      fetchDietData();
    } catch (err: any) {
      dispatch(showSnackbar({
        message: err?.response?.data?.message || "Failed to generate diet plan",
        type: "error"
      }));
    } finally {
      setIsGeneratingWorkoutDiet(false);
    }
  };
  const handleCreateWorkout = async () => {
    if (!newWorkout.name.trim()) {
      dispatch(showSnackbar({
        message: "Please enter a workout name",
        type: "error"
      }));
      return;
    }
    try {
      await createWorkoutApi(newWorkout);
      dispatch(showSnackbar({
        message: "Workout created!",
        type: "success"
      }));
      setShowAddWorkout(false);
      setNewWorkout({
        name: "",
        bodyPart: "Chest"
      });
      fetchWorkouts();
    } catch (err: any) {
      const msg = err?.response?.data?.message || "Failed to create workout";
      dispatch(showSnackbar({
        message: msg,
        type: "error"
      }));
    }
  };
  const handleDeleteWorkout = async () => {
    if (!workoutToDelete) return;
    if (workoutToDelete._id.startsWith("def_")) {
      const updated = [...deletedDefaults, workoutToDelete._id];
      setDeletedDefaults(updated);
      localStorage.setItem("deletedDefaults", JSON.stringify(updated));
      dispatch(showSnackbar({
        message: "Workout deleted successfully",
        type: "success"
      }));
      setWorkoutToDelete(null);
      // We don't necessarily need to call fetchWorkouts from backend here, 
      // but let's just manually update state for instant feedback.
      setWorkouts(prev => prev.filter(w => w._id !== workoutToDelete._id));
      return;
    }
    try {
      await deleteWorkoutApi(workoutToDelete._id);
      dispatch(showSnackbar({
        message: "Workout deleted successfully",
        type: "success"
      }));
      fetchWorkouts();
    } catch (err: any) {
      const msg = err?.response?.data?.message || "Failed to delete workout";
      dispatch(showSnackbar({
        message: msg,
        type: "error"
      }));
    } finally {
      setWorkoutToDelete(null);
    }
  };
  const handleStartWorkout = (workout: any) => {
    setActiveWorkout(workout);
    const startTime = new Date();
    setWorkoutStartTime(startTime);
    localStorage.setItem("activeWorkout", JSON.stringify(workout));
    localStorage.setItem("workoutStartTime", startTime.toISOString());
  };
  const handleStopWorkout = async () => {
    if (!activeWorkout || !workoutStartTime) return;
    const endTime = new Date();
    const durationMs = endTime.getTime() - workoutStartTime.getTime();
    const durationMins = Math.max(1, Math.round(durationMs / 60000));
    try {
      await logWorkoutApi({
        workoutName: activeWorkout.name,
        bodyPart: activeWorkout.bodyPart,
        date: workoutStartTime.toISOString().split("T")[0],
        startTime: workoutStartTime.toTimeString().split(" ")[0].slice(0, 5),
        endTime: endTime.toTimeString().split(" ")[0].slice(0, 5),
        duration: durationMins
      });
      dispatch(showSnackbar({
        message: `Logged ${durationMins} min of ${activeWorkout.name}`,
        type: "success"
      }));
      setActiveWorkout(null);
      setWorkoutStartTime(null);
      setElapsedSeconds(0);
      localStorage.removeItem("activeWorkout");
      localStorage.removeItem("workoutStartTime");
    } catch (err) {
      dispatch(showSnackbar({
        message: "Failed to log workout",
        type: "error"
      }));
    }
  };
  const fetchReport = async () => {
    setLoadingReport(true);
    try {
      let formattedDate = reportDate;
      if (reportType === "monthly") formattedDate = reportDate.slice(0, 7);
      if (reportType === "yearly") formattedDate = reportDate.slice(0, 4);
      const res = await getWorkoutReportApi(reportType, formattedDate);
      setReportData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingReport(false);
    }
  };
  const downloadReportCSV = () => {
    if (!reportData || reportData.totalDuration === 0) {
      dispatch(showSnackbar({
        message: "No data to download",
        type: "info"
      }));
      return;
    }
    let csvContent = "data:text/csv;charset=utf-8,";
    if (reportType === "daily") {
      csvContent += "Category,Workout Name,Minutes Logged\r\n";
      Object.entries(reportData.report || {}).forEach(([bodyPart, data]: [string, any]) => {
        Object.entries(data.workouts).forEach(([name, mins]: [string, any]) => {
          csvContent += `"${bodyPart}","${name}","${mins}"\r\n`;
        });
      });
    } else {
      csvContent += "Date,Category,Workout Name,Minutes Logged\r\n";
      const logs = reportData.logs || [];
      const sortedLogs = [...logs].sort((a: any, b: any) => b.date.localeCompare(a.date));
      sortedLogs.forEach((log: any) => {
        csvContent += `"${log.date}","${log.bodyPart}","${log.workoutName}","${log.duration}"\r\n`;
      });
    }
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `workout_report_${reportType}_${reportDate}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    if (next) {
      document.documentElement.classList.add("dark-theme");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark-theme");
      localStorage.setItem("theme", "light");
    }
  };
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };
  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };
  const currentYear = selectedDate.getFullYear();
  const currentMonth = selectedDate.getMonth();
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
  const prevMonth = () => {
    setSelectedDate(new Date(currentYear, currentMonth - 1, 1));
  };
  const nextMonth = () => {
    setSelectedDate(new Date(currentYear, currentMonth + 1, 1));
  };
  const attendedDates = new Set(attendanceHistory.map(a => a.date));
  const selectedDateString = selectedDate.toISOString().split("T")[0];
  const selectedDateLogs = attendanceHistory.filter(a => a.date === selectedDateString).sort((a, b) => a.time.localeCompare(b.time));
  const handleCompleteChallenge = async (challengeId: number, xp: number) => {
    try {
      const res = await completeChallengeApi({
        xp
      });
      dispatch(showSnackbar({
        message: `+${xp} XP Earned!`,
        type: "success"
      }));
      setProfile((prev: any) => ({
        ...prev,
        xp: res.data.xp,
        level: res.data.level
      }));
      setDailyChallenges(prev => prev.map(c => c.id === challengeId ? {
        ...c,
        completed: true
      } : c));
    } catch (err: any) {
      dispatch(showSnackbar({
        message: "Failed to claim XP",
        type: "error"
      }));
    }
  };
  const currentLevel = profile?.level || 1;
  const currentXp = profile?.xp || 0;
  const nextLevelXp = currentLevel * 500;
  const progressPercent = Math.min(100, currentXp / nextLevelXp * 100);
  const allNavItems: {
    id: Tab;
    label: string;
    icon: React.FC<{
      size?: number;
    }>;
  }[] = [{
    id: "overview",
    label: "Overview",
    icon: LayoutDashboard as any
  }, {
    id: "my_plan",
    label: "My Plan & Invoices",
    icon: CreditCard as any
  }, {
    id: "health_monitor",
    label: "Health Monitor",
    icon: ClipboardList as any
  }, {
    id: "workouts",
    label: "Workouts",
    icon: Dumbbell as any
  }, {
    id: "library",
    label: "Workout Video",
    icon: BookOpen as any
  }, {
    id: "reports",
    label: "Reports",
    icon: BarChart3 as any
  }, {
    id: "diet",
    label: "My Diet",
    icon: Activity as any
  }, {
    id: "plans",
    label: "Gym Plans",
    icon: CreditCard as any
  }, {
    id: "challenges",
    label: "Challenges",
    icon: ShieldCheck as any
  }, {
    id: "events",
    label: "Announcements",
    icon: Bell as any
  }, {
    id: "pt" as Tab,
    label: "Personal Trainer",
    icon: UserCheck as any
  }];
  // Hide modules the gym's plan does not include (diet: BMI & diet feature; PT: personal training)
  const memberTabFeature: Partial<Record<string, "health" | "pt">> = { diet: "health", pt: "pt" };
  const navItems = allNavItems.filter(item => {
    const feature = memberTabFeature[item.id];
    return !feature || !subscription.loaded || subscription.features.includes(feature);
  });
  const downloadDietPDF = () => {
    const element = document.getElementById('diet-plan-container');
    // Render with light theme tokens so the PDF is readable even in dark mode
    element?.classList.add("pdf-export");
    if (!element) return;
    const loadHtml2Pdf = () => new Promise(resolve => {
      if ((window as any).html2pdf) return resolve((window as any).html2pdf);
      const script = document.createElement("script");
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
      script.onload = () => resolve((window as any).html2pdf);
      document.body.appendChild(script);
    });
    loadHtml2Pdf().then((html2pdf: any) => {
      const opt = {
        margin: 10,
        filename: 'My_7_Day_Diet_Plan.pdf',
        image: {
          type: 'jpeg',
          quality: 0.98
        },
        html2canvas: {
          scale: 2,
          useCORS: true
        },
        jsPDF: {
          unit: 'mm',
          format: 'a4',
          orientation: 'portrait'
        }
      };
      html2pdf().set(opt).from(element).save().then(() => element?.classList.remove("pdf-export"), () => element?.classList.remove("pdf-export"));
    });
  };

  return {
    navigate,
    location,
    dispatch,
    user,
    ptState,
    branding,
    localUserStr,
    localUser,
    userName,
    gymName,
    activeTab,
    sidebarOpen,
    setSidebarOpen,
    sidebarDietExpanded,
    setSidebarDietExpanded,
    sidebarHealthExpanded,
    setSidebarHealthExpanded,
    healthMonitorSection,
    setHealthMonitorSection,
    isDark,
    setIsDark,
    showChangePassword,
    setShowChangePassword,
    goToPanel,
    handleLogout,
    attendance,
    setAttendance,
    attendanceHistory,
    setAttendanceHistory,
    selectedDate,
    setSelectedDate,
    loadingAttendance,
    setLoadingAttendance,
    weeklyStats,
    setWeeklyStats,
    streakStats,
    setStreakStats,
    workouts,
    setWorkouts,
    loadingWorkouts,
    setLoadingWorkouts,
    showAddWorkout,
    setShowAddWorkout,
    newWorkout,
    setNewWorkout,
    workoutToDelete,
    setWorkoutToDelete,
    showDeleteModal,
    setShowDeleteModal,
    deletedDefaults,
    setDeletedDefaults,
    activeWorkout,
    setActiveWorkout,
    workoutStartTime,
    setWorkoutStartTime,
    elapsedSeconds,
    setElapsedSeconds,
    customCategories,
    setCustomCategories,
    showAddCategory,
    setShowAddCategory,
    newCategoryName,
    setNewCategoryName,
    reportType,
    setReportType,
    reportDate,
    setReportDate,
    reportData,
    setReportData,
    loadingReport,
    setLoadingReport,
    plans,
    setPlans,
    loadingPlans,
    setLoadingPlans,
    dietPlans,
    setDietPlans,
    latestBmiPhoto,
    setLatestBmiPhoto,
    loadingDiet,
    setLoadingDiet,
    uploadingBmi,
    setUploadingBmi,
    isGeneratingDiet,
    setIsGeneratingDiet,
    selectedDietDay,
    setSelectedDietDay,
    selectedGenericDay,
    setSelectedGenericDay,
    expandedMainSections,
    setExpandedMainSections,
    expandedDietMeals,
    setExpandedDietMeals,
    toggleDietMeal,
    dietGoal,
    setDietGoal,
    showAiModal,
    setShowAiModal,
    isGeneratingWorkoutDiet,
    setIsGeneratingWorkoutDiet,
    workoutDietGoal,
    setWorkoutDietGoal,
    memberAge,
    setMemberAge,
    memberHeight,
    setMemberHeight,
    memberWeight,
    setMemberWeight,
    profile,
    setProfile,
    ptDate,
    setPtDate,
    handlePtDateChange,
    dailyChallenges,
    setDailyChallenges,
    generatedDietPlanToday,
    setGeneratedDietPlanToday,
    formatTime,
    fetchProfile,
    fetchAttendance,
    fetchWorkouts,
    fetchPlans,
    fetchDietData,
    handleDownloadReport,
    handleUploadBmi,
    handleGenerateDiet,
    handleGenerateWorkoutDiet,
    handleCreateWorkout,
    handleDeleteWorkout,
    handleStartWorkout,
    handleStopWorkout,
    fetchReport,
    downloadReportCSV,
    toggleTheme,
    getDaysInMonth,
    getFirstDayOfMonth,
    currentYear,
    currentMonth,
    daysInMonth,
    firstDay,
    prevMonth,
    nextMonth,
    attendedDates,
    selectedDateString,
    selectedDateLogs,
    handleCompleteChallenge,
    currentLevel,
    currentXp,
    nextLevelXp,
    progressPercent,
    navItems,
    downloadDietPDF,
  };
}
