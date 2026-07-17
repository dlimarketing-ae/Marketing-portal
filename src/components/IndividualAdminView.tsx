import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Users, 
  ChevronRight, 
  MoreHorizontal, 
  SlidersHorizontal,
  ChevronDown,
  TrendingUp,
  CircleDot,
  Edit2,
  Save,
  Check,
  UserPlus,
  RefreshCw,
  Plus,
  Lock,
  ChevronUp
} from "lucide-react";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  BarChart, 
  Bar, 
  Cell
} from "recharts";

interface AdminUser {
  profile: string;
  name: string;
  avatar: string;
  role?: string;
  avatarUrl?: string;
  metrics?: any;
}

interface IndividualAdminViewProps {
  theme?: "dark" | "light";
  currentProfile?: string;
}

export default function IndividualAdminView({ theme = "dark", currentProfile = "nabeel" }: IndividualAdminViewProps) {
  const isDark = theme === "dark";

  // Dynamic admin data from server
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [selectedProfile, setSelectedProfile] = useState<string>(currentProfile);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Editor Panel state
  const [showEditor, setShowEditor] = useState(false);
  const [editorRole, setEditorRole] = useState("");
  const [editorAvatarUrl, setEditorAvatarUrl] = useState("");
  const [editorInterviews, setEditorInterviews] = useState(65);
  const [editorHired, setEditorHired] = useState(45);
  const [editorProjectTime, setEditorProjectTime] = useState(78);
  const [editorTotalReq, setEditorTotalReq] = useState(78);
  const [editorAssigned, setEditorAssigned] = useState(56);
  const [editorCompleted, setEditorCompleted] = useState(203);
  const [editorSalesGrowth, setEditorSalesGrowth] = useState(70.8);
  const [editorNumSales, setEditorNumSales] = useState(2343);
  const [editorRevenue, setEditorRevenue] = useState(30.9);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Fetch admin profiles and metrics from backend
  const fetchAdmins = async (silent = false) => {
    if (!silent) setIsLoading(true);
    try {
      const res = await fetch("/api/admins");
      const result = await res.json();
      if (result.success && Array.isArray(result.data)) {
        setAdmins(result.data);
        setError(null);
      } else {
        setError("Failed to retrieve team rosters.");
      }
    } catch (err) {
      setError("Network error synchronizing dashboard.");
    } finally {
      if (!silent) setIsLoading(false);
    }
  };

  // Synchronize on load and short-poll every 4 seconds for real-time updates
  useEffect(() => {
    fetchAdmins();
    const interval = setInterval(() => {
      fetchAdmins(true);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Set default selected profile once loaded
  useEffect(() => {
    if (admins.length > 0 && !admins.some(a => a.profile === selectedProfile)) {
      setSelectedProfile(admins[0].profile);
    }
  }, [admins]);

  // Find active admin details
  const activeAdmin = admins.find(a => a.profile === selectedProfile) || admins[0];

  // Initialize editor inputs when active admin changes
  useEffect(() => {
    if (activeAdmin) {
      setEditorRole(activeAdmin.role || "Designer");
      setEditorAvatarUrl(activeAdmin.avatarUrl || "");
      if (activeAdmin.metrics) {
        setEditorInterviews(activeAdmin.metrics.interviewsPct || 65);
        setEditorHired(activeAdmin.metrics.hiredPct || 45);
        setEditorProjectTime(activeAdmin.metrics.projectTimePct || 78);
        setEditorTotalReq(activeAdmin.metrics.totalRequests || 78);
        setEditorAssigned(activeAdmin.metrics.assignedRequests || 56);
        setEditorCompleted(activeAdmin.metrics.completedRequests || 203);
        setEditorSalesGrowth(activeAdmin.metrics.salesGrowth || 70.8);
        setEditorNumSales(activeAdmin.metrics.numSales || 2343);
        setEditorRevenue(activeAdmin.metrics.totalRevenue || 30.9);
      }
    }
  }, [activeAdmin]);

  // Save metrics to server
  const handleSaveMetrics = async () => {
    if (!activeAdmin) return;
    setIsSaving(true);
    setSaveSuccess(false);
    try {
      const res = await fetch(`/api/admins/${activeAdmin.profile}/metrics`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          role: editorRole,
          avatarUrl: editorAvatarUrl,
          metrics: {
            interviewsPct: Number(editorInterviews),
            hiredPct: Number(editorHired),
            projectTimePct: Number(editorProjectTime),
            totalRequests: Number(editorTotalReq),
            assignedRequests: Number(editorAssigned),
            completedRequests: Number(editorCompleted),
            salesGrowth: Number(editorSalesGrowth),
            numSales: Number(editorNumSales),
            totalRevenue: Number(editorRevenue)
          }
        })
      });
      const result = await res.json();
      if (result.success) {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 2000);
        // Refresh local state immediately
        fetchAdmins(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading && admins.length === 0) {
    return (
      <div className="flex items-center justify-center py-20">
        <RefreshCw className="text-purple-500 animate-spin mr-2" size={20} />
        <span className="text-sm font-mono text-slate-500">Synchronizing team telemetry...</span>
      </div>
    );
  }

  if (!activeAdmin) {
    return (
      <div className="p-8 text-center text-slate-400">
        No administrative specialist dashboards are currently available.
      </div>
    );
  }

  // Extracted metrics & fallback
  const metrics = activeAdmin.metrics || {
    interviewsPct: 65,
    hiredPct: 45,
    projectTimePct: 78,
    totalRequests: 78,
    assignedRequests: 56,
    completedRequests: 203,
    salesGrowth: 70.8,
    numSales: 2343,
    totalRevenue: 30.9,
    performanceData: [
      { month: "May", value: 38 },
      { month: "Jun", value: 28 },
      { month: "Jul", value: 34 },
      { month: "Aug", value: 31, isHighlighted: true },
      { month: "Sep", value: 24 },
      { month: "Oct", value: 29 },
      { month: "Nov", value: 37 },
      { month: "Dec", value: 21 }
    ],
    requestGraphData: [
      { name: "Day 1", value: 18 },
      { name: "Day 2", value: 24 },
      { name: "Day 3", value: 20 },
      { name: "Day 4", value: 27 },
      { name: "Day 5", value: 22 },
      { name: "Day 6", value: 28 },
      { name: "Day 7", value: 23 },
      { name: "Day 8", value: 25 },
      { name: "Day 9", value: 20 },
      { name: "Day 10", value: 26 },
      { name: "Day 11", value: 22 }
    ],
    teamProgressNabeel: 2487,
    teamProgressShahin: 1828,
    teamProgressPending: 1463,
    requestsByCompany: [22, 45, 15, 65, 30, 85, 40, 75, 50, 95, 35],
    teamCompletedPct: 64,
    teamCompletedTickets: 6418,
    sparklineData: [
      { name: "a", value: 10 },
      { name: "b", value: 15 },
      { name: "c", value: 8 },
      { name: "d", value: 14 },
      { name: "e", value: 11 },
      { name: "f", value: 19 },
      { name: "g", value: 15 },
      { name: "h", value: 22 }
    ],
    adminOtherCollected: 12561
  };

  return (
    <div className="space-y-6 text-left w-full relative">
      
      {/* ==================== TEAM MATE PROFILE SELECTOR TABS ==================== */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-purple-950/10">
        <div className="flex flex-wrap items-center gap-2">
          {admins.map((admin) => {
            const isSelected = admin.profile === selectedProfile;
            return (
              <button
                key={admin.profile}
                onClick={() => setSelectedProfile(admin.profile)}
                className={`flex items-center gap-2.5 px-4 py-2 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-purple-600 border-purple-500 text-white shadow-md shadow-purple-600/10"
                    : isDark 
                      ? "bg-[#0f0a1f] border-purple-950/30 text-slate-400 hover:text-slate-200" 
                      : "bg-white border-purple-100 text-[#5d5674] hover:bg-purple-50"
                }`}
              >
                {admin.avatarUrl ? (
                  <img src={admin.avatarUrl} alt={admin.name} className="w-5 h-5 rounded-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${
                    isSelected ? "bg-white/20 text-white" : "bg-purple-500/20 text-purple-400"
                  }`}>{admin.avatar}</div>
                )}
                <span>{admin.name}</span>
                {admin.profile === currentProfile && (
                  <span className="text-[9px] uppercase px-1.5 py-0.2 bg-black/25 text-purple-200 rounded-full font-extrabold">You</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Action Button: Edit Active Admin Data */}
        <button
          onClick={() => setShowEditor(!showEditor)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold border transition-colors cursor-pointer ${
            showEditor 
              ? "bg-amber-500/15 border-amber-500/30 text-amber-500 hover:bg-amber-500/20" 
              : isDark 
                ? "bg-purple-950/20 border-purple-900/35 text-purple-400 hover:bg-purple-950/35" 
                : "bg-purple-50 border-purple-100 text-purple-700 hover:bg-purple-100"
          }`}
        >
          {showEditor ? <ChevronUp size={13} /> : <Edit2 size={13} />}
          <span>{showEditor ? "Collapse Metric Tuner" : "Tune Dashboard Metrics"}</span>
        </button>
      </div>

      {/* ==================== COLLAPSIBLE METRIC EDITOR DRAWER ==================== */}
      <AnimatePresence>
        {showEditor && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`border rounded-2xl overflow-hidden p-5 space-y-4 shadow-sm ${
              isDark ? "bg-[#0b081a] border-purple-950/40" : "bg-[#fcfbfc] border-purple-100"
            }`}
          >
            <div>
              <h4 className={`text-sm font-bold flex items-center gap-1.5 ${isDark ? "text-white" : "text-purple-950"}`}>
                <SlidersHorizontal size={15} className="text-purple-500" />
                Tune Specialist Telemetry: <span className="text-purple-500">{activeAdmin.name}</span>
              </h4>
              <p className="text-[10px] text-slate-500 mt-0.5">As an administrator, modify current workspace targets, assignment metrics, and design velocities below. Updates materialize instantly across endpoints.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
              
              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Design Role Title</label>
                <input 
                  type="text" 
                  value={editorRole} 
                  onChange={(e) => setEditorRole(e.target.value)} 
                  className={`w-full p-2.5 rounded-xl border text-xs focus:outline-none focus:border-purple-500 ${
                    isDark ? "bg-[#130f24] border-purple-950/50 text-slate-200" : "bg-white border-purple-100"
                  }`} 
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Photo URL</label>
                <input 
                  type="text" 
                  value={editorAvatarUrl} 
                  onChange={(e) => setEditorAvatarUrl(e.target.value)} 
                  placeholder="https://images.unsplash.com/..."
                  className={`w-full p-2.5 rounded-xl border text-xs focus:outline-none focus:border-purple-500 ${
                    isDark ? "bg-[#130f24] border-purple-950/50 text-slate-200" : "bg-white border-purple-100"
                  }`} 
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Total Requests</label>
                <input 
                  type="number" 
                  value={editorTotalReq} 
                  onChange={(e) => setEditorTotalReq(Number(e.target.value))} 
                  className={`w-full p-2.5 rounded-xl border text-xs focus:outline-none focus:border-purple-500 ${
                    isDark ? "bg-[#130f24] border-purple-950/50 text-slate-200" : "bg-white border-purple-100"
                  }`} 
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Assigned Briefs</label>
                <input 
                  type="number" 
                  value={editorAssigned} 
                  onChange={(e) => setEditorAssigned(Number(e.target.value))} 
                  className={`w-full p-2.5 rounded-xl border text-xs focus:outline-none focus:border-purple-500 ${
                    isDark ? "bg-[#130f24] border-purple-950/50 text-slate-200" : "bg-white border-purple-100"
                  }`} 
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Completed Briefs</label>
                <input 
                  type="number" 
                  value={editorCompleted} 
                  onChange={(e) => setEditorCompleted(Number(e.target.value))} 
                  className={`w-full p-2.5 rounded-xl border text-xs focus:outline-none focus:border-purple-500 ${
                    isDark ? "bg-[#130f24] border-purple-950/50 text-slate-200" : "bg-white border-purple-100"
                  }`} 
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Sales Growth (%)</label>
                <input 
                  type="number" 
                  step="0.1"
                  value={editorSalesGrowth} 
                  onChange={(e) => setEditorSalesGrowth(Number(e.target.value))} 
                  className={`w-full p-2.5 rounded-xl border text-xs focus:outline-none focus:border-purple-500 ${
                    isDark ? "bg-[#130f24] border-purple-950/50 text-slate-200" : "bg-white border-purple-100"
                  }`} 
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Number of Sales</label>
                <input 
                  type="number" 
                  value={editorNumSales} 
                  onChange={(e) => setEditorNumSales(Number(e.target.value))} 
                  className={`w-full p-2.5 rounded-xl border text-xs focus:outline-none focus:border-purple-500 ${
                    isDark ? "bg-[#130f24] border-purple-950/50 text-slate-200" : "bg-white border-purple-100"
                  }`} 
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Total Revenue ($k)</label>
                <input 
                  type="number" 
                  step="0.1"
                  value={editorRevenue} 
                  onChange={(e) => setEditorRevenue(Number(e.target.value))} 
                  className={`w-full p-2.5 rounded-xl border text-xs focus:outline-none focus:border-purple-500 ${
                    isDark ? "bg-[#130f24] border-purple-950/50 text-slate-200" : "bg-white border-purple-100"
                  }`} 
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Project Time Target (%)</label>
                <input 
                  type="number" 
                  value={editorProjectTime} 
                  onChange={(e) => setEditorProjectTime(Number(e.target.value))} 
                  className={`w-full p-2.5 rounded-xl border text-xs focus:outline-none focus:border-purple-500 ${
                    isDark ? "bg-[#130f24] border-purple-950/50 text-slate-200" : "bg-white border-purple-100"
                  }`} 
                />
              </div>

            </div>

            <div className="flex items-center gap-3 pt-2 justify-end">
              {saveSuccess && (
                <span className="text-xs text-emerald-500 flex items-center gap-1 font-bold animate-pulse">
                  <Check size={14} /> Telemetry Updated!
                </span>
              )}
              <button
                onClick={handleSaveMetrics}
                disabled={isSaving}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 text-white font-extrabold text-[10px] uppercase tracking-wider rounded-xl cursor-pointer shadow-sm transition-colors"
              >
                <Save size={13} />
                <span>{isSaving ? "Publishing..." : "Save Metrics"}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* ==================== TOP HEADER METRICS ROW ==================== */}
      <div className={`border rounded-2xl p-4.5 flex flex-col xl:flex-row xl:items-center justify-between gap-6 transition-all duration-300 ${
        isDark ? "bg-[#0c0817] border-purple-950/40" : "bg-white border-purple-100 shadow-sm"
      }`}>
        
        {/* Progress pills container */}
        <div className="flex flex-wrap items-center gap-6 xl:gap-8">
          
          {/* Progress Pill 1: Interviews */}
          <div className="flex items-center gap-3">
            <span className={`text-[11px] font-bold uppercase tracking-wider ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>
              Interviews
            </span>
            <div className={`relative w-28 h-6.5 rounded-full p-1 flex items-center transition-all ${
              isDark ? "bg-purple-950/20" : "bg-purple-50"
            }`}>
              <div 
                className="h-full bg-purple-600 rounded-full transition-all duration-1000 flex items-center justify-end pr-2" 
                style={{ width: `${metrics.interviewsPct || 65}%` }}
              >
                <span className="text-[9px] font-bold text-white leading-none">{metrics.interviewsPct || 65}%</span>
              </div>
            </div>
          </div>

          {/* Progress Pill 2: Hired */}
          <div className="flex items-center gap-3">
            <span className={`text-[11px] font-bold uppercase tracking-wider ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>
              Hired
            </span>
            <div className={`relative w-28 h-6.5 rounded-full p-1 flex items-center transition-all ${
              isDark ? "bg-purple-950/20" : "bg-purple-50"
            }`}>
              <div 
                className="h-full bg-fuchsia-500 rounded-full transition-all duration-1000 flex items-center justify-end pr-2" 
                style={{ width: `${metrics.hiredPct || 45}%` }}
              >
                <span className="text-[9px] font-bold text-white leading-none">{metrics.hiredPct || 45}%</span>
              </div>
            </div>
          </div>

          {/* Progress Pill 3: Project time (Diagonal Striped style!) */}
          <div className="flex items-center gap-3">
            <span className={`text-[11px] font-bold uppercase tracking-wider ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>
              Project time
            </span>
            <div className={`relative w-36 h-6.5 rounded-full p-1 flex items-center transition-all ${
              isDark ? "bg-purple-950/20" : "bg-purple-50"
            }`}>
              <div 
                className="h-full rounded-full transition-all duration-1000 flex items-center justify-end pr-2 overflow-hidden relative" 
                style={{ 
                  width: `${metrics.projectTimePct || 78}%`,
                  backgroundImage: "linear-gradient(45deg, #a855f7 25%, #8b5cf6 25%, #8b5cf6 50%, #a855f7 50%, #a855f7 75%, #8b5cf6 75%, #8b5cf6)",
                  backgroundSize: "16px 16px"
                }}
              >
                <span className="text-[9px] font-bold text-white leading-none z-10">{metrics.projectTimePct || 78}%</span>
              </div>
            </div>
          </div>

          {/* Output Selector Dropdown */}
          <div className="flex items-center gap-1.5">
            <span className={`text-[11px] font-bold uppercase tracking-wider ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>
              Output
            </span>
            <button className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors ${
              isDark 
                ? "bg-purple-950/10 border-purple-900/40 text-purple-400 hover:bg-purple-950/20" 
                : "bg-purple-50/50 border-purple-100 text-[#5d5674] hover:bg-purple-100/50"
            }`}>
              <span>This week</span>
              <ChevronDown size={11} />
            </button>
          </div>

        </div>

        {/* Right Stats Columns */}
        <div className="flex items-center gap-6 sm:gap-8 self-end xl:self-auto pt-3 xl:pt-0 border-t xl:border-t-0 border-dashed border-purple-900/20">
          
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isDark ? "bg-purple-950/25" : "bg-purple-50"}`}>
              <Users size={15} className="text-purple-500" />
            </div>
            <div>
              <span className={`text-[10px] uppercase tracking-wider block font-bold ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                Total request
              </span>
              <span className={`text-lg font-bold font-sans ${isDark ? "text-white" : "text-[#1e1b29]"}`}>{metrics.totalRequests || 78}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isDark ? "bg-purple-950/25" : "bg-purple-50"}`}>
              <Users size={15} className="text-purple-400" />
            </div>
            <div>
              <span className={`text-[10px] uppercase tracking-wider block font-bold ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                Assigned
              </span>
              <span className={`text-lg font-bold font-sans ${isDark ? "text-white" : "text-[#1e1b29]"}`}>{metrics.assignedRequests || 56}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isDark ? "bg-purple-950/25" : "bg-purple-50"}`}>
              <Users size={15} className="text-purple-500" />
            </div>
            <div>
              <span className={`text-[10px] uppercase tracking-wider block font-bold ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                Completed
              </span>
              <span className={`text-lg font-bold font-sans ${isDark ? "text-white" : "text-[#1e1b29]"}`}>{metrics.completedRequests || 203}</span>
            </div>
          </div>

        </div>

      </div>

      {/* ==================== MAIN ROW: 3 COLUMNS ==================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Column 1: Portrait Profile Card (3/12 cols) */}
        <div className="lg:col-span-3 flex">
          <div className={`w-full rounded-3xl overflow-hidden relative min-h-[300px] flex flex-col justify-end p-5 group shadow-xs border ${
            isDark ? "border-purple-950/40 bg-[#0c0817]" : "border-purple-100 bg-white"
          }`}>
            {/* Portrait Image Background */}
            <div className="absolute inset-0 z-0">
              <img 
                src={activeAdmin.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"} 
                alt={`${activeAdmin.name} profile`}
                className="w-full h-full object-cover grayscale-15 brightness-95 contrast-105 group-hover:scale-103 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Vignette Overlay in Deep Purple hue */}
              <div className="absolute inset-0 bg-gradient-to-t from-purple-950/90 via-purple-950/40 to-transparent" />
            </div>

            {/* Profile Info Overlay */}
            <div className="relative z-10 flex items-end justify-between">
              <div>
                <h4 className="text-xl font-bold text-white tracking-wide leading-tight">{activeAdmin.name}</h4>
                <p className="text-[10px] font-bold text-purple-300 uppercase tracking-widest mt-0.5">{activeAdmin.role || "Designer"}</p>
              </div>

              {/* Pill badge button at bottom right */}
              <div className="w-12 h-6 rounded-full bg-purple-600/80 backdrop-blur-md flex items-center justify-center text-white border border-white/10 hover:bg-purple-600 transition-colors cursor-pointer">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        {/* Column 2: Performance Overview (6/12 cols) */}
        <div className="lg:col-span-6 flex">
          <div className={`w-full rounded-3xl p-5 flex flex-col justify-between relative shadow-xs border ${
            isDark ? "bg-[#0c0817] border-purple-950/40" : "bg-white border-purple-100"
          }`}>
            
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <h4 className={`text-sm font-semibold tracking-tight ${isDark ? "text-slate-100" : "text-[#1e1b29]"}`}>
                Performance Overview
              </h4>
              <button className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                isDark 
                  ? "bg-purple-950/15 border-purple-900/40 text-purple-400" 
                  : "bg-[#fbfafd] border-purple-100 text-[#5d5674]"
              }`}>
                <span>This Week</span>
                <ChevronDown size={11} />
              </button>
            </div>

            {/* Recharts Bar Chart */}
            <div className="h-56 w-full text-[10px] relative mt-2">
              
              {/* Absolute Tooltip Overlay matching the uploaded image exactly */}
              <div className="absolute left-[33%] md:left-[36%] top-4 z-10 bg-white/95 dark:bg-[#0c0817]/95 border border-purple-500/30 backdrop-blur-md rounded-2xl p-3.5 shadow-xl w-38 pointer-events-none">
                <p className={`text-[10px] font-bold tracking-wider ${isDark ? "text-slate-400" : "text-slate-500"}`}>August 2026</p>
                <div className="space-y-1.5 mt-2">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-[10px] text-slate-500 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                      Total Sales
                    </span>
                    <span className={`text-[10px] font-bold ${isDark ? "text-slate-200" : "text-[#1e1b29]"}`}>{metrics.numSales || 2343}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-[10px] text-purple-500 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                      Total Revenue
                    </span>
                    <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400">${metrics.totalRevenue || 30.9}k</span>
                  </div>
                </div>
              </div>

              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={metrics.performanceData || []} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "rgba(139, 92, 246, 0.05)" : "#f3f0fc"} />
                  <XAxis dataKey="month" stroke="#94a3b8" tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} tickFormatter={(val) => `${val}k`} />
                  <Bar dataKey="value" radius={[12, 12, 0, 0]} maxBarSize={30}>
                    {(metrics.performanceData || []).map((entry: any, index: number) => {
                      const highlighted = entry.isHighlighted;
                      return (
                        <Cell 
                          key={`cell-${index}`} 
                          fill={
                            highlighted 
                              ? "url(#highlightGrad)" 
                              : isDark ? "rgba(139, 92, 246, 0.12)" : "rgba(139, 92, 246, 0.06)"
                          }
                          className="transition-all duration-300"
                        />
                      );
                    })}
                  </Bar>
                  
                  <defs>
                    <linearGradient id="highlightGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>

              {/* Decorative Dot floating above August highlighted bar */}
              <div 
                className="absolute w-2 h-2 rounded-full bg-blue-500 border-2 border-white dark:border-[#0c0817] shadow-md transition-all animate-pulse"
                style={{ left: "43.7%", top: "22%" }}
              />

            </div>

          </div>
        </div>

        {/* Column 3: Completion overview (3/12 cols) */}
        <div className="lg:col-span-3 flex">
          <div className={`w-full rounded-3xl p-5 flex flex-col justify-between relative shadow-xs border ${
            isDark ? "bg-[#0c0817] border-purple-950/40" : "bg-white border-purple-100"
          }`}>
            
            {/* Header */}
            <div className="flex items-center justify-between mb-2">
              <h4 className={`text-sm font-semibold tracking-tight ${isDark ? "text-slate-100" : "text-[#1e1b29]"}`}>
                Completion overview
              </h4>
              <button className={`p-1.5 rounded-lg transition-colors ${
                isDark ? "text-slate-400 hover:bg-purple-950/20" : "text-slate-500 hover:bg-slate-50"
              }`}>
                <MoreHorizontal size={14} />
              </button>
            </div>

            {/* Semicircular Speedometer Dashboard Dial Arc */}
            <div className="relative h-32 flex items-center justify-center mt-3 overflow-hidden">
              <svg className="w-48 h-24 transform translate-y-2" viewBox="0 0 100 50">
                <path
                  d="M 10 50 A 40 40 0 0 1 90 50"
                  fill="none"
                  stroke={isDark ? "rgba(139, 92, 246, 0.08)" : "rgba(139, 92, 246, 0.05)"}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="2 3"
                />
                <path
                  d="M 10 50 A 40 40 0 0 1 76 16"
                  fill="none"
                  stroke="url(#speedometerGrad)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="2.5 1.5"
                />
                <defs>
                  <linearGradient id="speedometerGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="50%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="absolute inset-0 flex flex-col justify-end items-center pb-2">
                <span className={`text-2xl font-black font-sans leading-none tracking-tight ${isDark ? "text-white" : "text-[#1e1b29]"}`}>
                  {metrics.salesGrowth || 70.8}%
                </span>
                <span className={`text-[9px] font-bold uppercase tracking-widest mt-1 ${isDark ? "text-purple-400" : "text-purple-600"}`}>
                  Sales Growth
                </span>
              </div>
            </div>

            {/* Stats list rows underneath dial */}
            <div className="space-y-2 mt-4 pt-4 border-t border-dashed border-purple-900/10">
              
              <div className={`p-2.5 rounded-xl flex items-center justify-between border ${
                isDark ? "bg-black/40 border-purple-950/20" : "bg-purple-50/20 border-purple-100"
              }`}>
                <div>
                  <span className={`text-[9px] block font-bold uppercase tracking-wider ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                    Number of Sales
                  </span>
                  <span className={`text-sm font-extrabold font-sans block mt-0.5 ${isDark ? "text-slate-200" : "text-[#1e1b29]"}`}>
                    {metrics.numSales ? Number(metrics.numSales).toLocaleString() : "2,343"}
                  </span>
                </div>
                <div className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-500 text-[8px] font-bold leading-none uppercase tracking-wide">
                  45% ↗
                </div>
              </div>

              <div className={`p-2.5 rounded-xl flex items-center justify-between border ${
                isDark ? "bg-black/40 border-purple-950/20" : "bg-purple-50/20 border-purple-100"
              }`}>
                <div>
                  <span className={`text-[9px] block font-bold uppercase tracking-wider ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                    Total Revenue
                  </span>
                  <span className={`text-sm font-extrabold font-sans block mt-0.5 ${isDark ? "text-slate-200" : "text-[#1e1b29]"}`}>
                    ${metrics.totalRevenue || 30.9}k
                  </span>
                </div>
                <div className={`px-2 py-0.5 rounded-full text-[8px] font-bold leading-none uppercase tracking-wide border ${
                  isDark ? "bg-purple-950/20 border-purple-800/40 text-purple-400" : "bg-purple-50 border-purple-200 text-purple-700"
                }`}>
                  4.5% ↗
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* ==================== BOTTOM ROW: MULTI-GRID ASSETS ==================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Box 1: request graph (5/12 cols) */}
        <div className="lg:col-span-5 flex">
          <div className={`w-full rounded-3xl p-5 flex flex-col justify-between shadow-xs border ${
            isDark ? "bg-[#0c0817] border-purple-950/40" : "bg-white border-purple-100"
          }`}>
            
            <div className="flex items-center justify-between mb-4">
              <h4 className={`text-sm font-semibold tracking-tight ${isDark ? "text-slate-100" : "text-[#1e1b29]"}`}>
                request graph
              </h4>
              <button className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-colors ${
                isDark 
                  ? "bg-purple-950/15 border-purple-900/40 text-purple-400 hover:bg-purple-950/25" 
                  : "bg-purple-50/50 border-purple-100 text-[#5d5674] hover:bg-purple-100/50"
              }`}>
                <span>filter</span>
              </button>
            </div>

            {/* Smooth Wavy area chart */}
            <div className="h-44 w-full text-[10px] -ml-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={metrics.requestGraphData || []} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "rgba(139, 92, 246, 0.04)" : "#f3f0fc"} />
                  <XAxis dataKey="name" hide />
                  <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} domain={[10, 40]} tickFormatter={(v) => `${v} k`} />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#8b5cf6" 
                    strokeWidth={2.5} 
                    fill="url(#waveGrad)" 
                  />
                  <defs>
                    <linearGradient id="waveGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.25} />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </div>

          </div>
        </div>

        {/* Box 2: team progress Concentric Rings (3.5/12 cols) */}
        <div className="lg:col-span-3.5 flex">
          <div className={`w-full rounded-3xl p-5 flex flex-col justify-between shadow-xs border ${
            isDark ? "bg-[#0c0817] border-purple-950/40" : "bg-white border-purple-100"
          }`}>
            
            <div className="flex items-center justify-between mb-2">
              <h4 className={`text-sm font-semibold tracking-tight ${isDark ? "text-slate-100" : "text-[#1e1b29]"}`}>
                team progress
              </h4>
              <button className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase border transition-colors ${
                isDark 
                  ? "bg-purple-950/15 border-purple-900/40 text-purple-400" 
                  : "bg-purple-50/50 border-purple-100 text-[#5d5674]"
              }`}>
                <span>Today</span>
                <ChevronDown size={10} />
              </button>
            </div>

            {/* Concentric Circle Rings */}
            <div className="relative h-32 flex items-center justify-center my-3">
              <svg className="w-28 h-28 transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="transparent" stroke={isDark ? "rgba(139, 92, 246, 0.05)" : "rgba(139, 92, 246, 0.03)"} strokeWidth="6" />
                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#8b5cf6" strokeWidth="6" strokeLinecap="round" strokeDasharray="251.2" strokeDashoffset="65" />

                <circle cx="50" cy="50" r="31" fill="transparent" stroke={isDark ? "rgba(217, 70, 239, 0.05)" : "rgba(217, 70, 239, 0.03)"} strokeWidth="6" />
                <circle cx="50" cy="50" r="31" fill="transparent" stroke="#d946ef" strokeWidth="6" strokeLinecap="round" strokeDasharray="194.7" strokeDashoffset="75" />

                <circle cx="50" cy="50" r="22" fill="transparent" stroke={isDark ? "rgba(59, 130, 246, 0.05)" : "rgba(59, 130, 246, 0.03)"} strokeWidth="6" />
                <circle cx="50" cy="50" r="22" fill="transparent" stroke="#3b82f6" strokeWidth="6" strokeLinecap="round" strokeDasharray="138.2" strokeDashoffset="45" />
              </svg>

              <div className="absolute inset-0 flex flex-col justify-center items-center">
                <span className={`text-[17px] font-black font-sans leading-none ${isDark ? "text-slate-100" : "text-[#1e1b29]"}`}>
                  9,829
                </span>
                <span className="text-[7.5px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                  Products Sales
                </span>
                <span className="px-1.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 text-[8px] font-bold leading-none mt-1">
                  +5.34%
                </span>
              </div>
            </div>

            {/* Legend list below rings */}
            <div className="space-y-1.5 mt-2 text-[10px]">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-semibold text-slate-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                  Nabeel
                </span>
                <div className="flex items-center gap-1.5">
                  <span className={`font-mono font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>{metrics.teamProgressNabeel || 2487}</span>
                  <span className="text-emerald-400 font-semibold text-[8px]">+1.8%</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-semibold text-slate-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500" />
                  shahin
                </span>
                <div className="flex items-center gap-1.5">
                  <span className={`font-mono font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>{metrics.teamProgressShahin || 1828}</span>
                  <span className="text-emerald-400 font-semibold text-[8px]">+2.3%</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-semibold text-slate-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  pending
                </span>
                <div className="flex items-center gap-1.5">
                  <span className={`font-mono font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>{metrics.teamProgressPending || 1463}</span>
                  <span className="text-rose-500 font-semibold text-[8px]">-1.04%</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Box 3: Requests by Company Equalizer (3.5/12 cols) */}
        <div className="lg:col-span-3.5 flex">
          <div className={`w-full rounded-3xl p-5 flex flex-col justify-between shadow-xs border ${
            isDark ? "bg-[#0c0817] border-purple-950/40" : "bg-white border-purple-100"
          }`}>
            
            <div className="flex items-center justify-between mb-4">
              <h4 className={`text-sm font-semibold tracking-tight ${isDark ? "text-slate-100" : "text-[#1e1b29]"}`}>
                Requests by Company
              </h4>
              <button className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase border transition-colors ${
                isDark 
                  ? "bg-purple-950/15 border-purple-900/40 text-purple-400" 
                  : "bg-purple-50/50 border-purple-100 text-[#5d5674]"
              }`}>
                <span>filter</span>
              </button>
            </div>

            {/* Custom Soundwave Equalizer Bars */}
            <div className="relative h-28 flex items-end justify-between px-1.5 mb-1">
              <div 
                className="absolute z-10 bg-purple-600 border border-purple-400 text-white font-extrabold text-[8px] tracking-wider uppercase px-1.5 py-0.5 rounded-md leading-none shadow-md"
                style={{ right: "8%", bottom: "80%" }}
              >
                6h 23m
              </div>

              {(metrics.requestsByCompany || [22, 45, 15, 65, 30, 85, 40, 75, 50, 95, 35]).map((h: number, i: number) => {
                const isSpecial = i === 9; // Highlight 10th bar
                return (
                  <div 
                    key={i} 
                    className="w-1.5 rounded-full transition-all duration-300 relative" 
                    style={{ 
                      height: `${h}%`,
                      backgroundColor: isSpecial 
                        ? "#8b5cf6" 
                        : isDark ? "rgba(139, 92, 246, 0.16)" : "rgba(139, 92, 246, 0.08)"
                    }}
                  />
                );
              })}
            </div>

          </div>
        </div>

      </div>

      {/* ==================== BOTTOM DECORATIVE CARDS BLOCK ==================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Box 4: Pending solid purple badge */}
        <div className="lg:col-span-3 flex">
          <div className="w-full rounded-3xl bg-purple-500 hover:bg-purple-600 text-white p-6 flex flex-col justify-end min-h-[140px] shadow-sm transition-all duration-300">
            <h5 className="text-[28px] font-light font-serif tracking-wide leading-none select-none text-purple-100">
              pending
            </h5>
          </div>
        </div>

        {/* Box 5: team completed Circular Progress Arc */}
        <div className="lg:col-span-4.5 flex">
          <div className={`w-full rounded-3xl p-5 flex items-center justify-between gap-6 shadow-xs border ${
            isDark ? "bg-[#0c0817] border-purple-950/40" : "bg-white border-purple-100"
          }`}>
            
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <h4 className={`text-sm font-semibold tracking-tight ${isDark ? "text-slate-100" : "text-[#1e1b29]"}`}>
                  team completed
                </h4>
                <button className={`p-1 rounded-md border transition-colors ${
                  isDark ? "border-purple-900/40 text-slate-500 hover:text-purple-400" : "border-purple-100 text-slate-400 hover:text-purple-600"
                }`}>
                  <SlidersHorizontal size={11} />
                </button>
              </div>

              <div className="space-y-1">
                <span className={`text-[9px] font-bold uppercase tracking-widest block ${isDark ? "text-slate-500" : "text-[#7c7198]"}`}>
                  {metrics.teamCompletedPct || 64}% of 8k Tickets
                </span>
                <span className={`text-3xl font-black font-sans leading-none block ${isDark ? "text-white" : "text-[#1e1b29]"}`}>
                  {(metrics.teamCompletedTickets || 6418).toLocaleString()}
                </span>
                <span className="text-[10px] font-bold text-slate-400 block tracking-wider">
                  Tickets
                </span>
              </div>
            </div>

            <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="transparent" stroke={isDark ? "rgba(139, 92, 246, 0.05)" : "rgba(139, 92, 246, 0.03)"} strokeWidth="6" />
                <circle 
                  cx="50" 
                  cy="50" 
                  r="40" 
                  fill="transparent" 
                  stroke="#3b82f6" 
                  strokeWidth="6" 
                  strokeLinecap="round" 
                  strokeDasharray="251.2" 
                  strokeDashoffset={251.2 - (251.2 * (metrics.teamCompletedPct || 64)) / 100} 
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={`text-xs font-mono font-black ${isDark ? "text-slate-300" : "text-[#1e1b29]"}`}>
                  {metrics.teamCompletedPct || 64}%
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Box 6: team Mates Cards Sparkline */}
        <div className="lg:col-span-4.5 flex">
          <div className="w-full flex flex-col justify-between gap-4">
            
            <span className={`text-[10px] font-bold uppercase tracking-widest block -mb-1 ${isDark ? "text-slate-500" : "text-[#5c5573]"}`}>
              team Mates
            </span>

            {/* Card 1: Admin Current */}
            <div className="p-4 rounded-2.5xl bg-blue-600 text-white flex items-center justify-between gap-4 shadow-md overflow-hidden relative min-h-[64px]">
              <div className="space-y-1.5 z-10 text-left">
                <span className="text-[8px] font-bold uppercase tracking-widest text-blue-100 block">Admin (Current)</span>
                <span className="text-xl font-extrabold font-sans leading-none block">{(metrics.adminOtherCollected ? (metrics.adminOtherCollected * 23.6 / 1000).toFixed(2) : "296.56")}K</span>
                <span className="text-[9px] font-semibold text-blue-100 block">20% Last month</span>
              </div>
              
              <div className="w-24 h-11 shrink-0 z-10 mr-1 opacity-90">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={metrics.sparklineData || []}>
                    <Area type="monotone" dataKey="value" stroke="#ffffff" strokeWidth={2} fill="rgba(255, 255, 255, 0.15)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Card 2: Admin Other */}
            <div className={`p-4 rounded-2.5xl flex items-center justify-between gap-4 border transition-all min-h-[64px] text-left ${
              isDark ? "bg-[#0c0817] border-purple-950/40 hover:border-purple-500/20" : "bg-white border-purple-100 hover:border-purple-300"
            }`}>
              <div className="space-y-1">
                <span className={`text-[8px] font-bold uppercase tracking-widest block ${isDark ? "text-slate-500" : "text-slate-400"}`}>Admin (other)</span>
                <span className={`text-xl font-extrabold font-sans leading-none block ${isDark ? "text-slate-100" : "text-[#1e1b29]"}`}>
                  {(metrics.adminOtherCollected ? (metrics.adminOtherCollected / 1000).toFixed(3) : "20.985")}K
                </span>
                <span className={`text-[9px] font-semibold block ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  Collected ${(metrics.adminOtherCollected || 12561).toLocaleString()}
                </span>
              </div>

              <button className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors ${
                isDark 
                  ? "bg-purple-950/10 border-purple-900/40 text-slate-400 hover:text-white hover:bg-purple-600" 
                  : "bg-slate-50 border-purple-100 text-[#5d5674] hover:text-white hover:bg-purple-600"
              }`}>
                <ChevronRight size={14} />
              </button>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
