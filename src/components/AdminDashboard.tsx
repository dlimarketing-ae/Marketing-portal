import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  LogOut,
  Clock,
  Search,
  Filter,
  Eye,
  CheckCircle,
  AlertCircle,
  FileText,
  User,
  Mail,
  Building,
  Briefcase,
  Download,
  Calendar,
  Save,
  Bell,
  Check,
  ChevronRight,
  ClipboardList,
  UserPlus,
  AlertTriangle,
  Plus,
  Trash2,
  Edit3,
  BarChart3,
  Columns,
  Settings,
  Key,
  Building2,
  UserCheck,
  Printer,
  FileCode,
  Sparkles,
  RefreshCw,
  Users,
  MoreHorizontal,
  Volume2,
  VolumeX,
  Image,
  Upload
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
  Cell,
  PieChart,
  Pie,
  Legend
} from "recharts";
import { MarketingRequest, AdminProfile, AppNotification, CompanyBrand, AppSettings } from "../types";
import IndividualAdminView from "./IndividualAdminView";

interface AdminDashboardProps {
  currentProfile: AdminProfile;
  onLogout: () => void;
  requests: MarketingRequest[];
  notifications: AppNotification[];
  onUpdateRequest: (id: string, updatedFields: Partial<MarketingRequest>) => Promise<any> | any;
  onMarkNotificationsRead: () => void;
  onViewRequest: (requestId: string) => void;
  activeRequestId: string | null;
  setActiveRequestId: (id: string | null) => void;
  onRefreshAll?: () => void;
  theme?: "dark" | "light";
}

interface AdminUserObj {
  profile: string;
  name: string;
  avatar: string;
  password?: string;
  role?: string;
  avatarUrl?: string;
}

export default function AdminDashboard({
  currentProfile,
  onLogout,
  requests,
  notifications,
  onUpdateRequest,
  onMarkNotificationsRead,
  onViewRequest,
  activeRequestId,
  setActiveRequestId,
  onRefreshAll,
  theme = "dark"
}: AdminDashboardProps) {
  const isDark = theme === "dark";
  // Navigation Sidebar tab selection
  const [activeTab, setActiveTab] = useState<"dashboard" | "requests" | "my-works" | "kanban" | "guidelines" | "admins" | "profile" | "settings">("dashboard");

  // Sound and floating alert states for new requests
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem("admin_notif_sound");
    return saved !== "false";
  });
  const [showNewRequestAlert, setShowNewRequestAlert] = useState(false);
  const [latestNewRequest, setLatestNewRequest] = useState<MarketingRequest | null>(null);
  const [prevRequestsCount, setPrevRequestsCount] = useState<number | null>(null);
  const [assignmentEmailSuccess, setAssignmentEmailSuccess] = useState<string | null>(null);

  const handleAssignClick = async (targetReqId: string, assignedToProfile: string | null) => {
    try {
      const result = await onUpdateRequest(targetReqId, { assignedTo: assignedToProfile });
      if (result && result.emailSentToSuperAdmin) {
        setAssignmentEmailSuccess(`📧 Copy of assignment successfully emailed to muhammed.shahin@dli.ae along with files & details!`);
        setTimeout(() => setAssignmentEmailSuccess(null), 8000);
      }
    } catch (err) {
      console.error("Assignment update failed:", err);
    }
  };

  useEffect(() => {
    localStorage.setItem("admin_notif_sound", String(soundEnabled));
  }, [soundEnabled]);

  const playChimeSound = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      const playNote = (freq: number, start: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.12, start + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + duration);
      };
      
      playNote(523.25, ctx.currentTime, 0.8); // C5
      playNote(659.25, ctx.currentTime + 0.1, 0.8); // E5
      playNote(783.99, ctx.currentTime + 0.2, 0.8); // G5
      playNote(1046.50, ctx.currentTime + 0.3, 1.0); // C6
    } catch (err) {
      console.error("Audio chime playback failed:", err);
    }
  };

  useEffect(() => {
    if (prevRequestsCount !== null && requests.length > prevRequestsCount) {
      const newestReq = requests[0];
      if (newestReq) {
        setLatestNewRequest(newestReq);
        setShowNewRequestAlert(true);
        if (soundEnabled) {
          playChimeSound();
        }
      }
    }
    setPrevRequestsCount(requests.length);
  }, [requests, soundEnabled]);
  const [dashboardSubView, setDashboardSubView] = useState<"overview" | "individual">("individual");

  // Admins List loaded dynamically from Backend
  const [adminsList, setAdminsList] = useState<AdminUserObj[]>([]);
  const [allCompanies, setAllCompanies] = useState<CompanyBrand[]>([]);
  const [systemSettings, setSystemSettings] = useState<AppSettings | null>(null);

  // Profile Editor Modal States
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileVerifyPassword, setProfileVerifyPassword] = useState("");
  const [profileNewName, setProfileNewName] = useState("");
  const [profileNewAvatar, setProfileNewAvatar] = useState("");
  const [profileNewAvatarUrl, setProfileNewAvatarUrl] = useState("");
  const [profileNewRole, setProfileNewRole] = useState("");
  const [profileNewPassword, setProfileNewPassword] = useState("");
  const [isProfileVerified, setIsProfileVerified] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [profileSuccess, setProfileSuccess] = useState<string | null>(null);

  // New Admin Creator Form States
  const [newAdminProfile, setNewAdminProfile] = useState("");
  const [newAdminName, setNewAdminName] = useState("");
  const [newAdminAvatar, setNewAdminAvatar] = useState("");
  const [newAdminPassword, setNewAdminPassword] = useState("");
  const [adminCreateError, setAdminCreateError] = useState<string | null>(null);
  const [adminCreateSuccess, setAdminCreateSuccess] = useState<string | null>(null);

  // Brand Guidelines Creator/Editor States
  const [isGuidelineFormOpen, setIsGuidelineFormOpen] = useState(false);
  const [guidelineId, setGuidelineId] = useState<string | null>(null); // null means adding
  const [guidelineName, setGuidelineName] = useState("");
  const [guidelineLogo, setGuidelineLogo] = useState("");
  const [guidelineText, setGuidelineText] = useState("");
  const [guidelineLogoZipName, setGuidelineLogoZipName] = useState("");
  const [guidelineLogoZipContent, setGuidelineLogoZipContent] = useState("");
  const [guidelineGuidelinesPdfName, setGuidelineGuidelinesPdfName] = useState("");
  const [guidelineGuidelinesPdfContent, setGuidelineGuidelinesPdfContent] = useState("");
  const [guidelineError, setGuidelineError] = useState<string | null>(null);
  const [guidelineSuccess, setGuidelineSuccess] = useState<string | null>(null);

  // App Settings Editor States
  const [settingsName, setSettingsName] = useState("");
  const [settingsLogoSvg, setSettingsLogoSvg] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactOffice, setContactOffice] = useState("");
  const [contactNotes, setContactNotes] = useState("");
  const [settingsSuccess, setSettingsSuccess] = useState<string | null>(null);

  // Dashboard Date/Department/Assignee/Company Filters
  const [dashboardDateFilter, setDashboardDateFilter] = useState<"all" | "today" | "week" | "month" | "custom">("all");
  const [dashboardStartDate, setDashboardStartDate] = useState("");
  const [dashboardEndDate, setDashboardEndDate] = useState("");
  const [dashboardDeptFilter, setDashboardDeptFilter] = useState("All");
  const [dashboardAssigneeFilter, setDashboardAssigneeFilter] = useState("All");
  const [dashboardCompanyFilter, setDashboardCompanyFilter] = useState("All");

  // Client requests list filters (Under requests Tab)
  const [requestsSearch, setRequestsSearch] = useState("");
  const [requestsStatus, setRequestsStatus] = useState("All");
  const [requestsDept, setRequestsDept] = useState("All");
  const [requestsAssignee, setRequestsAssignee] = useState("All");
  const [requestsPriorityOnly, setRequestsPriorityOnly] = useState(false);
  const [requestsDateFilter, setRequestsDateFilter] = useState<"all" | "today" | "week" | "month" | "custom">("all");
  const [requestsStartDate, setRequestsStartDate] = useState("");
  const [requestsEndDate, setRequestsEndDate] = useState("");
  const [requestsPriorityFilter, setRequestsPriorityFilter] = useState<"all" | "high" | "standard">("all");

  // My Works list filters (Under My Works Tab)
  const [myWorksSearch, setMyWorksSearch] = useState("");
  const [myWorksDateFilter, setMyWorksDateFilter] = useState<"all" | "today" | "week" | "month" | "custom">("all");
  const [myWorksStartDate, setMyWorksStartDate] = useState("");
  const [myWorksEndDate, setMyWorksEndDate] = useState("");
  const [myWorksPriorityFilter, setMyWorksPriorityFilter] = useState<"all" | "high" | "standard">("all");
  const [myWorksStatusFilter, setMyWorksStatusFilter] = useState<"All" | "Pending" | "In Progress" | "On Hold" | "Completed">("All");
  const [myWorksAssigneeFilter, setMyWorksAssigneeFilter] = useState<string>("self");

  // Team Status (Kanban) filters
  const [kanbanDateFilter, setKanbanDateFilter] = useState<"all" | "today" | "week" | "month" | "custom">("all");
  const [kanbanStartDate, setKanbanStartDate] = useState("");
  const [kanbanEndDate, setKanbanEndDate] = useState("");

  // Executive PDF Report Dialog Modal States
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [reportType, setReportType] = useState<"daily" | "weekly" | "monthly">("monthly");
  const [teamCompletedFilter, setTeamCompletedFilter] = useState<"all" | "week" | "month">("all");
  const [requestGraphFilter, setRequestGraphFilter] = useState<"week" | "month">("week");

  // Selected Request Notes editing states
  const [internalNotes, setInternalNotes] = useState("");
  const [isSavingNotes, setIsSavingNotes] = useState(false);
  const [notesSavedFeedback, setNotesSavedFeedback] = useState(false);

  const activeRequest = requests.find((r) => r.id === activeRequestId) || null;

  // Sync state with selected request
  useEffect(() => {
    if (activeRequest) {
      setInternalNotes(activeRequest.notes || "");
    } else {
      setInternalNotes("");
    }
    setNotesSavedFeedback(false);
  }, [activeRequestId, activeRequest]);

  // Load all support databases (admins, companies, settings)
  const loadDashboardDatabases = async () => {
    try {
      const adminRes = await fetch("/api/admins");
      const adminData = await adminRes.json();
      if (adminData.success) setAdminsList(adminData.data);

      const compRes = await fetch("/api/companies");
      const compData = await compRes.json();
      if (compData.success) setAllCompanies(compData.data);

      const settRes = await fetch("/api/settings");
      const settData = await settRes.json();
      if (settData.success && settData.data) {
        setSystemSettings(settData.data);
        setSettingsName(settData.data.softwareName);
        setSettingsLogoSvg(settData.data.softwareLogoSvg);
        setContactEmail(settData.data.contactInfo?.email || "");
        setContactPhone(settData.data.contactInfo?.phone || "");
        setContactOffice(settData.data.contactInfo?.office || "");
        setContactNotes(settData.data.contactInfo?.notes || "");
      }
    } catch (err) {
      console.error("Failed to load dashboard databases:", err);
    }
  };

  useEffect(() => {
    loadDashboardDatabases();
  }, []);

  const loggedInAdminUser = adminsList.find((a) => a.profile === currentProfile) || {
    profile: currentProfile,
    name: currentProfile,
    avatar: currentProfile.charAt(0)
  };

  // Open active profile manager with presets
  const handleOpenProfileEditor = () => {
    setProfileVerifyPassword("");
    setProfileNewName(loggedInAdminUser.name);
    setProfileNewAvatar(loggedInAdminUser.avatar);
    setProfileNewAvatarUrl(loggedInAdminUser.avatarUrl || "");
    setProfileNewRole(loggedInAdminUser.role || "Creative Administrator");
    setProfileNewPassword("");
    setIsProfileVerified(false);
    setProfileError(null);
    setProfileSuccess(null);
    setIsProfileModalOpen(true);
  };

  // Verify profile password
  const handleVerifyProfilePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError(null);

    fetch("/api/admins")
      .then((res) => res.json())
      .then((res) => {
        if (res.success) {
          const matched = res.data.find(
            (a: any) => a.profile === currentProfile && a.password === profileVerifyPassword
          );
          if (matched) {
            setIsProfileVerified(true);
          } else {
            setProfileError("Incorrect profile password. Please try again.");
          }
        }
      });
  };

  // Update Admin profile (Name, Avatar, Password, Role, AvatarUrl)
  const handleSaveProfileChanges = async () => {
    try {
      const response = await fetch(`/api/admins/${currentProfile}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: profileNewName,
          avatar: profileNewAvatar,
          avatarUrl: profileNewAvatarUrl,
          role: profileNewRole,
          password: profileNewPassword || undefined
        })
      });
      const res = await response.json();
      if (res.success) {
        setProfileSuccess("Profile updated successfully!");
        setTimeout(() => {
          setIsProfileModalOpen(false);
          loadDashboardDatabases();
          if (onRefreshAll) onRefreshAll();
        }, 1500);
      } else {
        setProfileError(res.error || "Failed to update profile.");
      }
    } catch (err) {
      setProfileError("A network error occurred.");
    }
  };

  // Register New Admin
  const handleCreateAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminCreateError(null);
    setAdminCreateSuccess(null);

    if (!newAdminProfile || !newAdminName || !newAdminAvatar || !newAdminPassword) {
      setAdminCreateError("All fields are mandatory.");
      return;
    }

    try {
      const response = await fetch("/api/admins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          profile: newAdminProfile.toLowerCase().trim(),
          name: newAdminName,
          avatar: newAdminAvatar,
          password: newAdminPassword
        })
      });
      const result = await response.json();
      if (result.success) {
        setAdminCreateSuccess(`Administrator '${newAdminName}' registered successfully!`);
        setNewAdminProfile("");
        setNewAdminName("");
        setNewAdminAvatar("");
        setNewAdminPassword("");
        loadDashboardDatabases();
      } else {
        setAdminCreateError(result.error || "Failed to create administrator.");
      }
    } catch (err) {
      setAdminCreateError("A network error occurred.");
    }
  };

  // Brand Guideline Database Handlers
  const handleOpenAddGuideline = () => {
    setGuidelineId(null);
    setGuidelineName("");
    setGuidelineLogo(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="w-12 h-12 text-[#e53e51]">
  <circle cx="50" cy="50" r="40" stroke="currentColor" stroke-width="4" fill="none" />
  <text x="50" y="55" font-family="sans-serif" font-size="20" font-weight="bold" fill="currentColor" text-anchor="middle">LOGO</text>
</svg>`);
    setGuidelineText(`BRAND DETAILS
==============================
Colors: Primary Red, Slate Dark
Typography: Inter, JetBrains Mono
Slogan: Execute Creativity Seamlessly`);
    setGuidelineLogoZipName("");
    setGuidelineLogoZipContent("");
    setGuidelineGuidelinesPdfName("");
    setGuidelineGuidelinesPdfContent("");
    setGuidelineError(null);
    setGuidelineSuccess(null);
    setIsGuidelineFormOpen(true);
  };

  const handleOpenEditGuideline = (company: CompanyBrand) => {
    setGuidelineId(company.id);
    setGuidelineName(company.name);
    setGuidelineLogo(company.logoContent);
    setGuidelineText(company.guidelines);
    setGuidelineLogoZipName(company.logoZipName || "");
    setGuidelineLogoZipContent(company.logoZipContent || "");
    setGuidelineGuidelinesPdfName(company.guidelinesPdfName || "");
    setGuidelineGuidelinesPdfContent(company.guidelinesPdfContent || "");
    setGuidelineError(null);
    setGuidelineSuccess(null);
    setIsGuidelineFormOpen(true);
  };

  const handleGuidelineSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGuidelineError(null);
    setGuidelineSuccess(null);

    const payload = {
      name: guidelineName,
      logoContent: guidelineLogo,
      guidelines: guidelineText,
      logoZipName: guidelineLogoZipName,
      logoZipContent: guidelineLogoZipContent,
      guidelinesPdfName: guidelineGuidelinesPdfName,
      guidelinesPdfContent: guidelineGuidelinesPdfContent
    };

    try {
      let response;
      if (guidelineId) {
        // Update
        response = await fetch(`/api/companies/${guidelineId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      } else {
        // Create
        response = await fetch("/api/companies", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
      }

      const result = await response.json();
      if (result.success) {
        setGuidelineSuccess(`Successfully saved guidelines for ${guidelineName}!`);
        setTimeout(() => {
          setIsGuidelineFormOpen(false);
          loadDashboardDatabases();
          if (onRefreshAll) onRefreshAll();
        }, 1200);
      } else {
        setGuidelineError(result.error || "Failed to submit brand asset.");
      }
    } catch (err) {
      setGuidelineError("A network error occurred.");
    }
  };

  const handleDeleteGuideline = async (id: string, name: string) => {
    if (!confirm(`Are you absolutely sure you want to delete brand assets for ${name}?`)) return;
    try {
      const response = await fetch(`/api/companies/${id}`, {
        method: "DELETE"
      });
      const result = await response.json();
      if (result.success) {
        loadDashboardDatabases();
        if (onRefreshAll) onRefreshAll();
      }
    } catch (err) {
      console.error("Failed to delete guideline:", err);
    }
  };

  // Software branding settings handlers
  const handleSaveSoftwareBranding = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsSuccess(null);
    try {
      const response = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          softwareName: settingsName,
          softwareLogoSvg: settingsLogoSvg,
          contactInfo: {
            email: contactEmail,
            phone: contactPhone,
            office: contactOffice,
            notes: contactNotes
          }
        })
      });
      const result = await response.json();
      if (result.success) {
        setSettingsSuccess("Software branding and contact settings updated globally!");
        loadDashboardDatabases();
        setTimeout(() => setSettingsSuccess(null), 3000);
        // Refresh full layout logo
        window.dispatchEvent(new Event("storage"));
      }
    } catch (err) {
      console.error("Failed to save branding:", err);
    }
  };

  // Delete administrative profile (restricted to owner shahin)
  const handleDeleteAdmin = async (profileToDelete: string) => {
    if (profileToDelete === "shahin") return;
    if (window.confirm(`Are you sure you want to delete administrator @${profileToDelete}?`)) {
      try {
        const response = await fetch(`/api/admins/${profileToDelete}`, {
          method: "DELETE"
        });
        const result = await response.json();
        if (result.success) {
          loadDashboardDatabases();
        } else {
          alert(result.error || "Failed to delete admin profile.");
        }
      } catch (err) {
        console.error("Error deleting admin:", err);
      }
    }
  };

  // Internal Notes and details update
  const handleSaveNotes = async () => {
    if (!activeRequest) return;
    setIsSavingNotes(true);
    try {
      await onUpdateRequest(activeRequest.id, { notes: internalNotes });
      setNotesSavedFeedback(true);
      setTimeout(() => setNotesSavedFeedback(false), 2000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSavingNotes(false);
    }
  };

  const [isUploadingCover, setIsUploadingCover] = useState(false);
  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!activeRequest || !e.target.files || !e.target.files.length) return;
    
    const file = e.target.files[0];
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file.");
      return;
    }

    setIsUploadingCover(true);
    try {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const coverImage = event.target?.result as string;
        await onUpdateRequest(activeRequest.id, { coverImage });
        setIsUploadingCover(false);
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error(err);
      setIsUploadingCover(false);
    }
  };

  const handleStatusChange = async (status: MarketingRequest["status"]) => {
    if (!activeRequest) return;
    await onUpdateRequest(activeRequest.id, { status });
  };

  // Helper file size conversion
  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + ["Bytes", "KB", "MB"][i];
  };

  // 1. FILTERING WORKFLOWS FOR DASHBOARD & GRAPHS
  const filteredDashboardRequests = requests.filter((req) => {
    // A. Date filter
    const reqDate = new Date(req.createdAt);
    const now = new Date();
    if (dashboardDateFilter === "today") {
      if (reqDate.toDateString() !== now.toDateString()) return false;
    } else if (dashboardDateFilter === "week") {
      const diffTime = Math.abs(now.getTime() - reqDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays > 7) return false;
    } else if (dashboardDateFilter === "month") {
      if (reqDate.getMonth() !== now.getMonth() || reqDate.getFullYear() !== now.getFullYear()) return false;
    } else if (dashboardDateFilter === "custom") {
      if (dashboardStartDate) {
        const start = new Date(dashboardStartDate);
        start.setHours(0, 0, 0, 0);
        if (reqDate < start) return false;
      }
      if (dashboardEndDate) {
        const end = new Date(dashboardEndDate);
        end.setHours(23, 59, 59, 999);
        if (reqDate > end) return false;
      }
    }

    // B. Dept filter
    if (dashboardDeptFilter !== "All" && req.department !== dashboardDeptFilter) return false;

    // C. Assignee filter
    if (dashboardAssigneeFilter !== "All") {
      if (dashboardAssigneeFilter === "Unassigned") {
        if (req.assignedTo) return false;
      } else if (req.assignedTo !== dashboardAssigneeFilter) return false;
    }

    // D. Company filter
    if (dashboardCompanyFilter !== "All" && req.companyName !== dashboardCompanyFilter) return false;

    return true;
  });

  // Unique departments, companies, assignees in current dataset for filters
  const uniqueDepartments = Array.from(new Set(requests.map((r) => r.department).filter(Boolean)));
  const uniqueCompanies = Array.from(new Set(requests.map((r) => r.companyName).filter(Boolean)));

  // KPI calculations for filtered data
  const dStats = {
    total: filteredDashboardRequests.length,
    pending: filteredDashboardRequests.filter((r) => r.status === "Pending").length,
    inProgress: filteredDashboardRequests.filter((r) => r.status === "In Progress").length,
    completed: filteredDashboardRequests.filter((r) => r.status === "Completed").length,
    highPriority: filteredDashboardRequests.filter((r) => r.priority).length,
    onHold: filteredDashboardRequests.filter((r) => r.status === "On Hold").length
  };

  // 2. CHART DATA FORMULATION
  // A. Status Pie Chart data
  const statusPieData = [
    { name: "Pending", value: dStats.pending, color: "isDark ? '#c084fc' : '#7e22ce'" },
    { name: "In Progress", value: dStats.inProgress, color: "#00f0ff" },
    { name: "On Hold", value: dStats.onHold, color: "#64748b" },
    { name: "Completed", value: dStats.completed, color: "#10b981" }
  ].filter((item) => item.value > 0);

  // B. Company Bar Chart data
  const companyCountsMap: { [key: string]: number } = {};
  filteredDashboardRequests.forEach((r) => {
    companyCountsMap[r.companyName] = (companyCountsMap[r.companyName] || 0) + 1;
  });
  const companyChartData = Object.entries(companyCountsMap).map(([name, count]) => ({
    name,
    count
  })).sort((a, b) => b.count - a.count);

  // C. Daily/Weekly Trend Line chart data
  const trendMap: { [key: string]: number } = {};
  const completedTrendMap: { [key: string]: number } = {};
  
  const daysToInclude = requestGraphFilter === "week" ? 7 : 30;
  for (let i = daysToInclude - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
    trendMap[dateStr] = 0;
    completedTrendMap[dateStr] = 0;
  }

  filteredDashboardRequests.forEach((r) => {
    const dateStr = new Date(r.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" });
    if (trendMap[dateStr] !== undefined) {
      trendMap[dateStr]++;
      if (r.status === "Completed") {
        completedTrendMap[dateStr]++;
      }
    }
  });

  const trendChartData = Object.keys(trendMap).map((day) => ({
    day,
    volume: trendMap[day],
    completed: completedTrendMap[day] || 0
  }));

  // D. Department Bar chart data
  const deptCountsMap: { [key: string]: number } = {};
  filteredDashboardRequests.forEach((r) => {
    deptCountsMap[r.department] = (deptCountsMap[r.department] || 0) + 1;
  });
  const deptChartData = Object.entries(deptCountsMap).map(([name, count]) => ({
    name,
    count
  })).sort((a, b) => b.count - a.count);


  // 3. EXPORTS: CSV EXCEL GENERATOR
  const handleExportCSV = () => {
    const headers = ["Company Name", "Requester", "Email", "Department", "Scope of Work", "Work Type", "Created Date", "Priority", "Status", "Assigned Admin", "Admin Notes"];
    
    const rows = filteredDashboardRequests.map((req) => [
      req.companyName,
      req.name,
      req.email,
      req.department,
      req.position || "N/A",
      req.type,
      new Date(req.createdAt).toLocaleDateString(),
      req.priority ? "High" : "Standard",
      req.status,
      req.assignedTo || "Unassigned",
      req.notes || ""
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.map(val => `"${String(val).replace(/"/g, '""')}"`).join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `marketing_connect_report_${dashboardDateFilter}_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  // 4. FILTERING WORKFLOWS FOR REQUESTS VIEW (Under Requests Tab)
  const filteredRequestsList = requests.filter((req) => {
    // Moved from the request tab when someone is assigned
    if (req.assignedTo) return false;

    if (requestsSearch.trim()) {
      const s = requestsSearch.toLowerCase();
      if (
        !req.name.toLowerCase().includes(s) &&
        !req.companyName.toLowerCase().includes(s) &&
        !req.type.toLowerCase().includes(s) &&
        !req.id.toLowerCase().includes(s)
      ) return false;
    }

    if (requestsStatus !== "All" && req.status !== requestsStatus) return false;
    if (requestsDept !== "All" && req.department !== requestsDept) return false;
    
    // Priority based filtering
    if (requestsPriorityOnly && !req.priority) return false;
    if (requestsPriorityFilter === "high" && !req.priority) return false;
    if (requestsPriorityFilter === "standard" && req.priority) return false;

    // Date filters (Today/Day, Week, Month, Custom date-to-date)
    const reqDate = new Date(req.createdAt);
    const now = new Date();
    if (requestsDateFilter === "today") {
      if (reqDate.toDateString() !== now.toDateString()) return false;
    } else if (requestsDateFilter === "week") {
      const diffTime = Math.abs(now.getTime() - reqDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays > 7) return false;
    } else if (requestsDateFilter === "month") {
      if (reqDate.getMonth() !== now.getMonth() || reqDate.getFullYear() !== now.getFullYear()) return false;
    } else if (requestsDateFilter === "custom") {
      if (requestsStartDate || requestsEndDate) {
        reqDate.setHours(0, 0, 0, 0);
        if (requestsStartDate) {
          const start = new Date(requestsStartDate);
          start.setHours(0, 0, 0, 0);
          if (reqDate < start) return false;
        }
        if (requestsEndDate) {
          const end = new Date(requestsEndDate);
          end.setHours(23, 59, 59, 999);
          if (reqDate > end) return false;
        }
      }
    }

    return true;
  });

  // 5. FILTERING WORKFLOWS FOR MY WORKS VIEW (Under My Works Tab)
  const filteredMyWorksList = requests.filter((req) => {
    // Handle admin-based filtering (filtering by admin assignee)
    if (myWorksAssigneeFilter === "self") {
      if (req.assignedTo !== currentProfile) return false;
    } else if (myWorksAssigneeFilter === "all") {
      if (!req.assignedTo) return false;
    } else {
      if (req.assignedTo !== myWorksAssigneeFilter) return false;
    }

    if (myWorksSearch.trim()) {
      const s = myWorksSearch.toLowerCase();
      if (
        !req.name.toLowerCase().includes(s) &&
        !req.companyName.toLowerCase().includes(s) &&
        !req.type.toLowerCase().includes(s) &&
        !req.id.toLowerCase().includes(s)
      ) return false;
    }

    if (myWorksStatusFilter !== "All" && req.status !== myWorksStatusFilter) return false;
    
    // Priority based filtering
    if (myWorksPriorityFilter === "high" && !req.priority) return false;
    if (myWorksPriorityFilter === "standard" && req.priority) return false;

    // Date filters (Today/Day, Week, Month, Custom date-to-date)
    const reqDate = new Date(req.createdAt);
    const now = new Date();
    if (myWorksDateFilter === "today") {
      if (reqDate.toDateString() !== now.toDateString()) return false;
    } else if (myWorksDateFilter === "week") {
      const diffTime = Math.abs(now.getTime() - reqDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays > 7) return false;
    } else if (myWorksDateFilter === "month") {
      if (reqDate.getMonth() !== now.getMonth() || reqDate.getFullYear() !== now.getFullYear()) return false;
    } else if (myWorksDateFilter === "custom") {
      if (myWorksStartDate || myWorksEndDate) {
        reqDate.setHours(0, 0, 0, 0);
        if (myWorksStartDate) {
          const start = new Date(myWorksStartDate);
          start.setHours(0, 0, 0, 0);
          if (reqDate < start) return false;
        }
        if (myWorksEndDate) {
          const end = new Date(myWorksEndDate);
          end.setHours(23, 59, 59, 999);
          if (reqDate > end) return false;
        }
      }
    }

    return true;
  });

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 pb-20 items-start">
      
      {/* SIDEBAR NAVIGATION PANEL */}
      <div className={`w-full lg:w-64 border rounded-2xl p-5 shadow-sm shrink-0 space-y-6 transition-colors ${
        isDark ? "bg-[#0c0817] border-purple-950/40" : "bg-white border-purple-100"
      }`}>
        
        {/* Active Profile widget (Custom changed: just name, no description) */}
        <div 
          onClick={handleOpenProfileEditor}
          className={`p-3 border rounded-xl flex items-center gap-3 transition-all cursor-pointer group ${
            isDark 
              ? "bg-[#150f28] border-purple-900/30 hover:border-purple-500/30 hover:bg-[#191232]" 
              : "bg-[#fbfafd] border-purple-100 hover:border-purple-300 hover:bg-purple-50/50"
          }`}
          title="Click to change your admin name, avatar & password"
        >
          <div className={`w-10 h-10 text-xs font-bold rounded-full flex items-center justify-center border transition-all uppercase ${
            isDark
              ? "bg-purple-500/10 group-hover:bg-purple-600 text-purple-400 group-hover:text-white border-purple-500/20"
              : "bg-purple-100 group-hover:bg-purple-600 text-purple-700 group-hover:text-white border-purple-200"
          }`}>
            {loggedInAdminUser.avatar.substring(0, 2)}
          </div>
          <div className="min-w-0">
            <span className={`text-sm font-bold truncate block transition-colors capitalize ${
              isDark ? "text-slate-200 group-hover:text-purple-400" : "text-[#1e1b29] group-hover:text-purple-700"
            }`}>
              {loggedInAdminUser.name}
            </span>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="space-y-1">
          <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500 px-3.5 mb-2">Workspace</p>
          
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "dashboard"
                ? isDark ? "bg-purple-500/10 text-purple-400" : "bg-purple-100 text-purple-700"
                : isDark ? "text-slate-400 hover:bg-[#150f28] hover:text-slate-100" : "text-[#5d5674] hover:bg-purple-50/50 hover:text-purple-950"
            }`}
          >
            <BarChart3 size={15} />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => setActiveTab("requests")}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "requests"
                ? isDark ? "bg-purple-500/10 text-purple-400" : "bg-purple-100 text-purple-700"
                : isDark ? "text-slate-400 hover:bg-[#150f28] hover:text-slate-100" : "text-[#5d5674] hover:bg-purple-50/50 hover:text-purple-950"
            }`}
          >
            <div className="flex items-center gap-3">
              <ClipboardList size={15} />
              <span>Requests</span>
            </div>
            <span className="px-1.5 py-0.5 rounded-md text-[10px] bg-purple-500/20 text-purple-400 font-mono">
              {requests.filter(r => !r.assignedTo).length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("my-works")}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "my-works"
                ? isDark ? "bg-purple-500/10 text-purple-400" : "bg-purple-100 text-purple-700"
                : isDark ? "text-slate-400 hover:bg-[#150f28] hover:text-slate-100" : "text-[#5d5674] hover:bg-purple-50/50 hover:text-purple-950"
            }`}
          >
            <div className="flex items-center gap-3">
              <Briefcase size={15} />
              <span>My Works</span>
            </div>
            <span className="px-1.5 py-0.5 rounded-md text-[10px] bg-emerald-500/20 text-emerald-400 font-mono">
              {requests.filter(r => r.assignedTo === currentProfile).length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("kanban")}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "kanban"
                ? isDark ? "bg-purple-500/10 text-purple-400" : "bg-purple-100 text-purple-700"
                : isDark ? "text-slate-400 hover:bg-[#150f28] hover:text-slate-100" : "text-[#5d5674] hover:bg-purple-50/50 hover:text-purple-950"
            }`}
          >
            <Columns size={15} />
            <span>Team Status</span>
          </button>

          <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500 px-3.5 pt-4 mb-2">Systems</p>

          <button
            onClick={() => setActiveTab("guidelines")}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "guidelines"
                ? isDark ? "bg-purple-500/10 text-purple-400" : "bg-purple-100 text-purple-700"
                : isDark ? "text-slate-400 hover:bg-[#150f28] hover:text-slate-100" : "text-[#5d5674] hover:bg-purple-50/50 hover:text-purple-950"
            }`}
          >
            <Building2 size={15} />
            <span>Brand Guidelines</span>
          </button>

          <button
            onClick={() => setActiveTab("admins")}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "admins"
                ? isDark ? "bg-purple-500/10 text-purple-400" : "bg-purple-100 text-purple-700"
                : isDark ? "text-slate-400 hover:bg-[#150f28] hover:text-slate-100" : "text-[#5d5674] hover:bg-purple-50/50 hover:text-purple-950"
            }`}
          >
            <UserPlus size={15} />
            <span>Admin Users</span>
          </button>



          <button
            onClick={() => setActiveTab("settings")}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "settings"
                ? isDark ? "bg-purple-500/10 text-purple-400" : "bg-purple-100 text-purple-700"
                : isDark ? "text-slate-400 hover:bg-[#150f28] hover:text-slate-100" : "text-[#5d5674] hover:bg-purple-50/50 hover:text-purple-950"
            }`}
          >
            <Settings size={15} />
            <span>App Settings</span>
          </button>
        </div>

        {/* Logout at bottom */}
        <div className={`pt-6 border-t ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>
          <button
            onClick={onLogout}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              isDark 
                ? "text-slate-400 hover:text-purple-400 hover:bg-purple-500/5" 
                : "text-[#5d5674] hover:text-purple-700 hover:bg-purple-50"
            }`}
          >
            <LogOut size={15} />
            <span>Log Out</span>
          </button>
        </div>
      </div>


      {/* MAIN ADMIN VIEWPORTS */}
      <div className="flex-1 w-full space-y-6">
        {/* Top Greetings bar with Admin Name */}
        <div className={`border rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs ${
          isDark ? "bg-[#0c0817] border-purple-950/40" : "bg-white border-purple-100"
        }`}>
          <div>
            <h2 className={`text-lg font-bold tracking-tight ${isDark ? "text-slate-100" : "text-[#1e1b29]"}`}>
              Hello, {loggedInAdminUser.name}!
            </h2>
            <p className={`text-[10px] uppercase tracking-wider mt-0.5 ${isDark ? "text-slate-400" : "text-[#7c7198]"}`}>
              Welcome to your creative administration panel
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {/* Notification Sound Toggle */}
            <button
              onClick={() => {
                const newState = !soundEnabled;
                setSoundEnabled(newState);
                if (newState) {
                  playChimeSound();
                }
              }}
              className={`px-3 py-1.5 rounded-lg border flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer ${
                soundEnabled
                  ? isDark
                    ? "bg-purple-500/10 border-purple-500/30 text-purple-400 hover:bg-purple-500/20"
                    : "bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100"
                  : isDark
                  ? "bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-400"
                  : "bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-500"
              }`}
              title={soundEnabled ? "Mute notification sound" : "Unmute notification sound"}
            >
              {soundEnabled ? <Volume2 size={12} /> : <VolumeX size={12} />}
              <span>Sound: {soundEnabled ? "On" : "Muted"}</span>
            </button>

            <span className={`text-[10px] font-mono px-3 py-1.5 rounded-lg border uppercase ${
              isDark ? "bg-[#140e2b] border-purple-950/30 text-purple-400" : "bg-purple-50 border-purple-100 text-purple-700"
            }`}>
              Role: <strong>{loggedInAdminUser.profile === "shahin" ? "Super Admin" : "Creative Administrator"}</strong>
            </span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          
          {/* TAB 1: EXECUTIVE DASHBOARD */}
          {activeTab === "dashboard" && (
            <motion.div
              key="dashboard-tab"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="space-y-6 text-left"
            >
              {/* Header and Controls Toolbar */}
              <div className={`border rounded-2xl p-5 shadow-xs ${
                isDark ? "bg-[#0c0817] border-purple-950/40" : "bg-white border-purple-100"
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className={`text-xl font-light font-serif ${isDark ? "text-slate-100" : "text-[#1e1b29]"}`}>Analytical Executive Overview</h3>
                    <p className={`text-[10px] uppercase tracking-wider mt-0.5 ${isDark ? "text-slate-500" : "text-[#7c7198]"}`}>
                      Real-time submissions, queue telemetry & system-wide brand analytics
                    </p>
                  </div>
                  
                  {/* Export and PDF Actions */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleExportCSV}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                        isDark 
                          ? "border-purple-950/40 hover:border-purple-500 text-slate-300 hover:text-purple-400 bg-black"
                          : "border-purple-200 hover:border-purple-500 text-[#322354] hover:text-purple-700 bg-[#fbfafd]"
                      }`}
                      title="Export current data selection to CSV Excel"
                    >
                      <Download size={13} className={`${isDark ? "text-purple-400" : "text-purple-700"}`}/>
                      <span>Export CSV</span>
                    </button>
                    <button
                      onClick={() => setIsReportOpen(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-750 text-xs font-bold text-white transition-all cursor-pointer"
                    >
                      <Printer size={13} />
                      <span>Generate PDF</span>
                    </button>
                  </div>
                </div>

                {/* FILTERS TOOLBAR */}
                <div className={`pt-3 mt-3 border-t grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5 ${
                  isDark ? "border-purple-950/20" : "border-purple-100"
                }`}>
                  {/* Date Filter */}
                  <div className="space-y-1">
                    <label className={`text-[9px] font-bold uppercase tracking-wider block ${isDark ? "text-slate-500" : "text-[#7c7198]"}`}>Date Range</label>
                    <select
                      value={dashboardDateFilter}
                      onChange={(e) => setDashboardDateFilter(e.target.value as any)}
                      className={`w-full rounded-lg px-2.5 py-1.5 text-xs focus:outline-none transition-colors border ${
                        isDark
                          ? "bg-black border-purple-950/40 text-slate-200 focus:border-purple-500"
                          : "bg-[#fbfafd] border-purple-200 text-[#1e1b29] focus:border-purple-600"
                      }`}
                    >
                      <option value="all">All Time</option>
                      <option value="today">Today</option>
                      <option value="week">This Week (7d)</option>
                      <option value="month">This Month</option>
                      <option value="custom">Custom Range</option>
                    </select>
                  </div>

                  {dashboardDateFilter === "custom" && (
                    <>
                      <div className="space-y-1">
                        <label className={`text-[9px] font-bold uppercase tracking-wider block ${isDark ? "text-slate-500" : "text-[#7c7198]"}`}>Start Date</label>
                        <input
                          type="date"
                          value={dashboardStartDate}
                          onChange={(e) => setDashboardStartDate(e.target.value)}
                          className={`w-full rounded-lg px-2.5 py-1.5 text-xs focus:outline-none border ${
                            isDark
                              ? "bg-black border-purple-950/40 text-slate-200 focus:border-purple-500"
                              : "bg-[#fbfafd] border-purple-200 text-[#1e1b29] focus:border-purple-600"
                          }`}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className={`text-[9px] font-bold uppercase tracking-wider block ${isDark ? "text-slate-500" : "text-[#7c7198]"}`}>End Date</label>
                        <input
                          type="date"
                          value={dashboardEndDate}
                          onChange={(e) => setDashboardEndDate(e.target.value)}
                          className={`w-full rounded-lg px-2.5 py-1.5 text-xs focus:outline-none border ${
                            isDark
                              ? "bg-black border-purple-950/40 text-slate-200 focus:border-purple-500"
                              : "bg-[#fbfafd] border-purple-200 text-[#1e1b29] focus:border-purple-600"
                          }`}
                        />
                      </div>
                    </>
                  )}

                  {/* Company Filter */}
                  <div className="space-y-1">
                    <label className={`text-[9px] font-bold uppercase tracking-wider block ${isDark ? "text-slate-500" : "text-[#7c7198]"}`}>Company Brand</label>
                    <select
                      value={dashboardCompanyFilter}
                      onChange={(e) => setDashboardCompanyFilter(e.target.value)}
                      className={`w-full rounded-lg px-2.5 py-1.5 text-xs focus:outline-none transition-colors border ${
                        isDark
                          ? "bg-black border-purple-950/40 text-slate-200 focus:border-purple-500"
                          : "bg-[#fbfafd] border-purple-200 text-[#1e1b29] focus:border-purple-600"
                      }`}
                    >
                      <option value="All">All Companies</option>
                      {uniqueCompanies.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  {/* Department Filter */}
                  <div className="space-y-1">
                    <label className={`text-[9px] font-bold uppercase tracking-wider block ${isDark ? "text-slate-500" : "text-[#7c7198]"}`}>Department</label>
                    <select
                      value={dashboardDeptFilter}
                      onChange={(e) => setDashboardDeptFilter(e.target.value)}
                      className={`w-full rounded-lg px-2.5 py-1.5 text-xs focus:outline-none transition-colors border ${
                        isDark
                          ? "bg-black border-purple-950/40 text-slate-200 focus:border-purple-500"
                          : "bg-[#fbfafd] border-purple-200 text-[#1e1b29] focus:border-purple-600"
                      }`}
                    >
                      <option value="All">All Departments</option>
                      {uniqueDepartments.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  {/* Assignee Filter */}
                  <div className="space-y-1">
                    <label className={`text-[9px] font-bold uppercase tracking-wider block ${isDark ? "text-slate-500" : "text-[#7c7198]"}`}>Assignee</label>
                    <select
                      value={dashboardAssigneeFilter}
                      onChange={(e) => setDashboardAssigneeFilter(e.target.value)}
                      className={`w-full rounded-lg px-2.5 py-1.5 text-xs focus:outline-none transition-colors border ${
                        isDark
                          ? "bg-black border-purple-950/40 text-slate-200 focus:border-purple-500"
                          : "bg-[#fbfafd] border-purple-200 text-[#1e1b29] focus:border-purple-600"
                      }`}
                    >
                      <option value="All">All Personnel</option>
                      <option value="Unassigned">Unassigned Only</option>
                      {adminsList.map((admin) => (
                        <option key={admin.profile} value={admin.profile}>{admin.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* ----------------- REFERENCE TOP BANNER ROW ----------------- */}
              {(() => {
                const totalReqCount = requests.length;
                const assignedCount = requests.filter(r => r.assignedTo).length;
                const completedCount = requests.filter(r => r.status === "Completed").length;
                const pendingCount = requests.filter(r => r.status === "Pending").length;
                const inProgressCount = requests.filter(r => r.status === "In Progress").length;

                const interviewsPct = totalReqCount > 0 ? Math.round((pendingCount / totalReqCount) * 100) : 0;
                const hiredPct = totalReqCount > 0 ? Math.round((inProgressCount / totalReqCount) * 100) : 0;
                const projectTimePct = totalReqCount > 0 ? Math.round((completedCount / totalReqCount) * 100) : 0;

                return (
                  <div className={`border rounded-2xl p-5 flex flex-col xl:flex-row items-center justify-between gap-6 shadow-xs transition-colors ${
                    isDark ? "bg-[#0c0817] border-purple-950/40" : "bg-white border-purple-100"
                  }`}>
                    {/* Left: Progress capsule bars */}
                    <div className="w-full xl:w-auto flex-1 grid grid-cols-1 sm:grid-cols-3 xl:flex items-center gap-6 sm:gap-8">
                      {/* 1. Pending Progress */}
                      <div className="space-y-1.5 min-w-[130px]">
                        <p className={`text-[10px] uppercase font-bold tracking-wider ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>Pending Queue</p>
                        <div className={`w-full sm:w-32 h-7.5 rounded-full p-1 flex items-center relative overflow-hidden ${
                          isDark ? "bg-red-950/20" : "bg-red-50"
                        }`}>
                          <div 
                            style={{ width: `${interviewsPct}%` }}
                            className="h-full bg-red-500 rounded-full flex items-center justify-end pr-2 transition-all duration-1000"
                          >
                            <span className="text-[10px] font-bold text-white font-mono">{interviewsPct}%</span>
                          </div>
                        </div>
                      </div>

                      {/* 2. In Progress Progress */}
                      <div className="space-y-1.5 min-w-[130px]">
                        <p className={`text-[10px] uppercase font-bold tracking-wider ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>In Progress</p>
                        <div className={`w-full sm:w-32 h-7.5 rounded-full p-1 flex items-center relative overflow-hidden ${
                          isDark ? "bg-yellow-950/20" : "bg-yellow-50"
                        }`}>
                          <div 
                            style={{ width: `${hiredPct}%` }}
                            className="h-full bg-yellow-500 rounded-full flex items-center justify-end pr-2 transition-all duration-1000"
                          >
                            <span className="text-[10px] font-bold text-white font-mono">{hiredPct}%</span>
                          </div>
                        </div>
                      </div>

                      {/* 3. Project Delivery Progress (diagonal striped) */}
                      <div className="space-y-1.5 min-w-[150px]">
                        <p className={`text-[10px] uppercase font-bold tracking-wider ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>Project Delivery</p>
                        <div className={`w-full sm:w-36 h-7.5 rounded-full p-1 flex items-center relative overflow-hidden ${
                          isDark ? "bg-emerald-950/20" : "bg-emerald-50"
                        }`}>
                          <div 
                            style={{ 
                              width: `${projectTimePct}%`,
                              backgroundImage: "linear-gradient(45deg, rgba(255,255,255,0.15) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.15) 75%, transparent 75%, transparent)",
                              backgroundSize: "12px 12px"
                            }}
                            className="h-full bg-emerald-500 rounded-full flex items-center justify-end pr-2 transition-all duration-1000 animate-[pulse_3s_infinite]"
                          >
                            <span className="text-[10px] font-bold text-white font-mono">{projectTimePct}%</span>
                          </div>
                        </div>
                      </div>

                      {/* Dropdown in banner */}
                      <div className="space-y-1.5 pt-0 xl:pt-3">
                        <p className={`text-[9px] uppercase font-bold tracking-widest ${isDark ? "text-slate-500" : "text-[#7c7198]"}`}>Output</p>
                        <select
                          value={dashboardDateFilter}
                          onChange={(e) => setDashboardDateFilter(e.target.value as any)}
                          className={`rounded-lg px-2 py-1 text-[11px] font-bold tracking-wide focus:outline-none transition-colors border cursor-pointer ${
                            isDark
                              ? "bg-black border-purple-950/40 text-purple-400 focus:border-purple-500"
                              : "bg-[#fbfafd] border-purple-200 text-purple-700 focus:border-purple-600"
                          }`}
                        >
                          <option value="all">This week</option>
                          <option value="week">7 Days</option>
                          <option value="month">This Month</option>
                          <option value="today">Today</option>
                          <option value="custom">Custom Range</option>
                        </select>
                      </div>
                    </div>

                    {/* Right: Counters row */}
                    <div className="flex items-center gap-6 xl:gap-8 self-end xl:self-center">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-sky-500/10 flex items-center justify-center text-sky-400">
                          <Users size={16} />
                        </div>
                        <div>
                          <p className={`text-xl font-bold font-mono tracking-tight ${isDark ? "text-slate-100" : "text-[#1e1b29]"}`}>{totalReqCount}</p>
                          <p className={`text-[10px] font-light ${isDark ? "text-slate-500" : "text-[#7c7198]"}`}>Total request</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-400">
                          <UserCheck size={16} />
                        </div>
                        <div>
                          <p className={`text-xl font-bold font-mono tracking-tight ${isDark ? "text-slate-100" : "text-[#1e1b29]"}`}>{assignedCount}</p>
                          <p className={`text-[10px] font-light ${isDark ? "text-slate-500" : "text-[#7c7198]"}`}>Assigned</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400">
                          <Briefcase size={16} />
                        </div>
                        <div>
                          <p className={`text-xl font-bold font-mono tracking-tight ${isDark ? "text-slate-100" : "text-[#1e1b29]"}`}>{completedCount}</p>
                          <p className={`text-[10px] font-light ${isDark ? "text-slate-500" : "text-[#7c7198]"}`}>Completed</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* ----------------- EXECUTIVE BENTO GRID ROW 1 ----------------- */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                
                {/* 1. Profile Card (Lora Piterson style for current admin) */}
                <div 
                  onClick={handleOpenProfileEditor}
                  className={`relative rounded-2xl overflow-hidden group shadow-xs border transition-all flex flex-col justify-end min-h-[300px] lg:col-span-1 cursor-pointer hover:border-purple-500/50 ${
                    isDark ? "bg-[#0c0817] border-purple-950/40" : "bg-white border-purple-100"
                  }`}
                  title="Click to edit your team member profile info"
                >
                  {/* Decorative Glowing Backdrop */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent z-10" />
                  
                  {/* Hover edit banner overlay */}
                  <div className="absolute top-4 left-4 z-20 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-lg border border-white/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                    <Edit3 size={11} className={`${isDark ? "text-purple-300" : "text-purple-700"}`} />
                    <span>Edit Profile Info</span>
                  </div>

                  {/* Avatar Image / Fallback Photo */}
                  <img 
                    src={
                      loggedInAdminUser.avatarUrl && loggedInAdminUser.avatarUrl.startsWith("http")
                        ? loggedInAdminUser.avatarUrl
                        : loggedInAdminUser.profile === "nabeel"
                        ? "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop" // Beautiful professional Lora Piterson style
                        : "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop" // Professional male developer avatar
                    }
                    alt={loggedInAdminUser.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />

                  {/* Profile overlay details */}
                  <div className="relative z-20 p-5 space-y-1">
                    <h4 className="text-xl font-medium font-serif text-white tracking-wide capitalize">{loggedInAdminUser.name}</h4>
                    <p className="text-xs text-purple-300 font-light tracking-wide uppercase">
                      {loggedInAdminUser.role || (loggedInAdminUser.profile === "nabeel" ? "Senior Creative Visualiser" : "Creative Administrator")}
                    </p>
                    
                    {/* Visual Capsule decoration bottom-right */}
                    <div className="absolute bottom-5 right-5 w-10 h-6 bg-purple-500/40 backdrop-blur-md rounded-full border border-purple-400/30 flex items-center justify-center">
                      <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
                    </div>
                  </div>
                </div>

                {/* 2. Performance Overview Chart */}
                <div className={`border rounded-2xl p-5 shadow-xs transition-colors lg:col-span-2 flex flex-col justify-between ${
                  isDark ? "bg-[#0c0817] border-purple-950/40" : "bg-white border-purple-100"
                }`}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className={`text-sm font-semibold tracking-tight font-sans ${isDark ? "text-white" : "text-[#1e1b29]"}`}>Performance Overview</h4>
                      <p className={`text-[10px] uppercase tracking-wider ${isDark ? "text-slate-500" : "text-[#7c7198]"}`}>Monthly workload and processing rate</p>
                    </div>
                    <select
                      value={dashboardDateFilter}
                      onChange={(e) => setDashboardDateFilter(e.target.value as any)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold tracking-wide border cursor-pointer ${
                        isDark ? "bg-black border-purple-950/40 text-slate-300" : "bg-[#fbfafd] border-purple-200 text-[#1e1b29]"
                      }`}
                    >
                      <option value="all">All Time</option>
                      <option value="today">Today</option>
                      <option value="week">This Week</option>
                      <option value="month">This Month</option>
                      <option value="custom">Custom Range</option>
                    </select>
                  </div>

                  {/* Rounded bar chart with highlighted August bar exactly like reference */}
                  <div className="h-56 w-full text-xs">
                    {(() => {
                      const months = ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
                      const performanceData = months.map((month) => {
                        const monthRequests = requests.filter(r => {
                          const d = new Date(r.createdAt);
                          if (d.toLocaleString("en-US", { month: "short" }) !== month) return false;
                          
                          // Filter by Dept, Assignee, and Company for true team performance overview
                          if (dashboardDeptFilter !== "All" && r.department !== dashboardDeptFilter) return false;
                          if (dashboardAssigneeFilter !== "All") {
                            if (dashboardAssigneeFilter === "Unassigned") {
                              if (r.assignedTo) return false;
                            } else if (r.assignedTo !== dashboardAssigneeFilter) return false;
                          }
                          if (dashboardCompanyFilter !== "All" && r.companyName !== dashboardCompanyFilter) return false;

                          return true;
                        });
                        const totalCount = monthRequests.length;
                        const completedCount = monthRequests.filter(r => r.status === "Completed").length;
                        
                        return {
                          name: month,
                          value: totalCount,
                          totalCount,
                          completedCount,
                          isCurrent: month === "Aug" // highlight August exactly like reference image!
                        };
                      });

                      // Custom Tooltip component matching mockup exactly
                      const CustomBarTooltip = ({ active, payload }: any) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-white border border-slate-100 shadow-xl rounded-xl p-3.5 space-y-1.5 text-slate-900 text-left min-w-[150px]">
                              <p className="text-[11px] font-bold text-slate-400 font-sans uppercase tracking-wider">{data.name} 2026</p>
                              <div className="flex items-center justify-between gap-4 text-xs font-medium">
                                <span className="flex items-center gap-1.5 text-slate-500">
                                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                                  Total Projects
                                </span>
                                <span className="font-bold text-slate-900">{data.totalCount}</span>
                              </div>
                              <div className="flex items-center justify-between gap-4 text-xs font-medium">
                                <span className="flex items-center gap-1.5 text-purple-600">
                                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600" />
                                  Completed
                                </span>
                                <span className="font-bold text-purple-700">{data.completedCount}</span>
                              </div>
                            </div>
                          );
                        }
                        return null;
                      };

                      return (
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={performanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "rgba(124, 58, 237, 0.05)" : "rgba(124, 58, 237, 0.08)"} />
                            <XAxis dataKey="name" stroke={isDark ? "#4a4458" : "#9ca3af"} axisLine={false} tickLine={false} />
                            <YAxis stroke={isDark ? "#4a4458" : "#9ca3af"} axisLine={false} tickLine={false} tickFormatter={(tick) => `${tick}`} />
                            <Tooltip content={<CustomBarTooltip />} cursor={{ fill: 'transparent' }} />
                            <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={38}>
                              {performanceData.map((entry, index) => (
                                <Cell 
                                  key={`cell-${index}`} 
                                  fill={
                                    entry.isCurrent 
                                      ? "url(#highlightBlueGradient)" 
                                      : isDark ? "#231e33" : "#e4e2ea"
                                  } 
                                />
                              ))}
                            </Bar>
                            <defs>
                              <linearGradient id="highlightBlueGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#3b82f6" />
                                <stop offset="100%" stopColor="#8b5cf6" />
                              </linearGradient>
                            </defs>
                          </BarChart>
                        </ResponsiveContainer>
                      );
                    })()}
                  </div>
                </div>

                {/* 3. Completion Overview (Dashed radial arc meter) */}
                <div className={`border rounded-2xl p-5 shadow-xs transition-colors lg:col-span-1 flex flex-col justify-between ${
                  isDark ? "bg-[#0c0817] border-purple-950/40" : "bg-white border-purple-100"
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className={`text-sm font-semibold tracking-tight font-sans ${isDark ? "text-white" : "text-[#1e1b29]"}`}>Completion overview</h4>
                    <button className="text-slate-400 hover:text-purple-500">
                      <MoreHorizontal size={16} />
                    </button>
                  </div>

                  {/* Semicircular dashed segmented circular progress */}
                  {(() => {
                    const totalCount = requests.length;
                    const completedCount = requests.filter(r => r.status === "Completed").length;
                    const inProgressCount = requests.filter(r => r.status === "In Progress").length;
                    const pendingCount = requests.filter(r => r.status === "Pending").length;
                    const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

                    // Draw 15 decorative dashed segments arranged in an arc
                    const dashes = [];
                    for (let i = 0; i < 15; i++) {
                      const angle = 180 + (i * 180 / 14); // 180deg to 360deg
                      const rad = angle * Math.PI / 180;
                      const rInner = 36;
                      const rOuter = 44;
                      const x1 = 50 + rInner * Math.cos(rad);
                      const y1 = 50 + rInner * Math.sin(rad);
                      const x2 = 50 + rOuter * Math.cos(rad);
                      const y2 = 50 + rOuter * Math.sin(rad);
                      
                      // Active color if index falls under completionRate
                      const isActive = (i / 14) * 100 <= completionRate;
                      const color = isActive ? "#38bdf8" : isDark ? "#231e33" : "#f1f0f4";
                      dashes.push(<line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="3" strokeLinecap="round" />);
                    }

                    const activePct = totalCount > 0 ? Math.round((inProgressCount / totalCount) * 100) : 0;
                    const pendingPct = totalCount > 0 ? Math.round((pendingCount / totalCount) * 100) : 0;

                    return (
                      <div className="flex-1 flex flex-col items-center justify-center py-2">
                        <div className="relative w-40 h-24 flex items-center justify-center">
                          <svg viewBox="0 0 100 60" className="w-full h-full">
                            {dashes}
                          </svg>
                          <div className="absolute bottom-1 text-center">
                            <span className={`text-2xl font-bold font-sans tracking-tight block ${isDark ? "text-white" : "text-[#1e1b29]"}`}>
                              {completionRate}%
                            </span>
                            <span className={`text-[9px] uppercase tracking-wider block ${isDark ? "text-slate-500" : "text-[#7c7198]"}`}>Delivery Rate</span>
                          </div>
                        </div>

                        {/* Bottom stats capsules */}
                        <div className="w-full grid grid-cols-2 gap-2 mt-4">
                          <div className={`p-2 rounded-xl text-left border ${
                            isDark ? "bg-[#140e24] border-purple-950/20" : "bg-[#fbfafd] border-purple-100"
                          }`}>
                            <p className="text-[8px] font-bold uppercase text-slate-500">Active Projects</p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className={`text-xs font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>{inProgressCount}</span>
                              <span className="text-[8px] font-bold bg-amber-500/10 text-amber-500 px-1 py-0.5 rounded">{activePct}%</span>
                            </div>
                          </div>

                          <div className={`p-2 rounded-xl text-left border ${
                            isDark ? "bg-[#140e24] border-purple-950/20" : "bg-[#fbfafd] border-purple-100"
                          }`}>
                            <p className="text-[8px] font-bold uppercase text-slate-500">Pending Queue</p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <span className={`text-xs font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}>{pendingCount}</span>
                              <span className="text-[8px] font-bold bg-purple-500/10 text-purple-400 px-1 py-0.5 rounded">{pendingPct}%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* ----------------- EXECUTIVE BENTO GRID ROW 2 ----------------- */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                
                {/* 1. Request Graph (Curvy double line spline area chart) */}
                <div className={`border rounded-2xl p-5 shadow-xs transition-colors lg:col-span-2 flex flex-col justify-between ${
                  isDark ? "bg-[#0c0817] border-purple-950/40" : "bg-white border-purple-100"
                }`}>
                  <div className="flex items-center justify-between mb-4">
                    <h4 className={`text-sm font-semibold tracking-tight font-sans ${isDark ? "text-white" : "text-[#1e1b29]"}`}>request graph</h4>
                    <select
                      value={requestGraphFilter}
                      onChange={(e) => setRequestGraphFilter(e.target.value as any)}
                      className={`rounded px-1.5 py-0.5 border text-[10px] font-bold uppercase tracking-wider cursor-pointer bg-transparent focus:outline-none ${
                        isDark
                          ? "border-purple-950/40 text-purple-300 bg-black"
                          : "border-purple-100 text-purple-700 bg-white"
                      }`}
                    >
                      <option value="week">This Week</option>
                      <option value="month">This Month</option>
                    </select>
                  </div>

                   {/* Curvy double Area spline chart exactly like reference image */}
                  <div className="h-56 w-full text-xs">
                    {(() => {
                      const curvyData = trendChartData.map((d) => {
                        return {
                          day: d.day,
                          primary: d.volume,
                          secondary: d.completed
                        };
                      });

                      return (
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={curvyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <defs>
                              <linearGradient id="glowArea1" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.25} />
                                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.0} />
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "rgba(124, 58, 237, 0.05)" : "rgba(124, 58, 237, 0.08)"} />
                            <XAxis dataKey="day" stroke={isDark ? "#4a4458" : "#9ca3af"} axisLine={false} tickLine={false} />
                            <YAxis stroke={isDark ? "#4a4458" : "#9ca3af"} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}`} />
                            <Tooltip contentStyle={{ backgroundColor: "#0c0817", borderColor: "#2e1a47" }} />
                            {/* Curved wave lines with custom glowing bottom area */}
                            <Area name="Submissions" type="monotone" dataKey="primary" stroke="#38bdf8" strokeWidth={3} fillOpacity={1} fill="url(#glowArea1)" />
                            <Area name="Completed" type="monotone" dataKey="secondary" stroke="#818cf8" strokeWidth={1.5} strokeDasharray="3 3" fill="none" />
                          </AreaChart>
                        </ResponsiveContainer>
                      );
                    })()}
                  </div>
                </div>

                {/* 2. Team Progress (Apple-Watch style concentric circles) */}
                <div className={`border rounded-2xl p-5 shadow-xs transition-colors lg:col-span-1 flex flex-col justify-between ${
                  isDark ? "bg-[#0c0817] border-purple-950/40" : "bg-white border-purple-100"
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className={`text-sm font-semibold tracking-tight font-sans ${isDark ? "text-white" : "text-[#1e1b29]"}`}>team progress</h4>
                    <button className="text-slate-400 hover:text-purple-500 text-[10px] font-bold uppercase tracking-wider">
                      Today
                    </button>
                  </div>

                  {/* Concentric rings and metrics display */}
                  {(() => {
                    const nabeelActive = requests.filter(r => r.assignedTo === "nabeel").length;
                    const shahinActive = requests.filter(r => r.assignedTo === "shahin").length;
                    const pendingCount = requests.filter(r => r.status === "Pending").length;
                    const totalReq = requests.length || 1;

                    const nabeelPct = totalReq > 0 ? Math.min(100, Math.round((nabeelActive / totalReq) * 100)) : 0;
                    const shahinPct = totalReq > 0 ? Math.min(100, Math.round((shahinActive / totalReq) * 100)) : 0;
                    const pendingPct = totalReq > 0 ? Math.min(100, Math.round((pendingCount / totalReq) * 100)) : 0;

                    // Dashoffsets calculations
                    const cNabeel = 2 * Math.PI * 34;
                    const oNabeel = cNabeel - (cNabeel * nabeelPct) / 100;

                    const cShahin = 2 * Math.PI * 26;
                    const oShahin = cShahin - (cShahin * shahinPct) / 100;

                    const cPending = 2 * Math.PI * 18;
                    const oPending = cPending - (cPending * pendingPct) / 100;

                    const assignedProjects = requests.filter(r => r.assignedTo).length;
                    const assignmentRate = totalReq > 0 ? Math.round((assignedProjects / totalReq) * 100) : 0;

                    return (
                      <div className="flex-1 flex flex-col justify-between pt-1">
                        {/* Ring Graphic and Points */}
                        <div className="flex items-center justify-between gap-4 py-2">
                          <div className="relative w-32 h-32 flex items-center justify-center">
                            <svg viewBox="0 0 80 80" className="w-full h-full transform -rotate-90">
                              {/* Tracks */}
                              <circle cx="40" cy="40" r="34" stroke={isDark ? "#17122b" : "#f1f0f4"} strokeWidth="5.5" fill="none" />
                              <circle cx="40" cy="40" r="26" stroke={isDark ? "#121b2b" : "#e8f0f8"} strokeWidth="5.5" fill="none" />
                              <circle cx="40" cy="40" r="18" stroke={isDark ? "#1b1126" : "#f8ebf8"} strokeWidth="5.5" fill="none" />

                              {/* Progress Arcs */}
                              <circle cx="40" cy="40" r="34" stroke="#3b82f6" strokeWidth="5.5" fill="none" strokeDasharray={cNabeel} strokeDashoffset={oNabeel} strokeLinecap="round" />
                              <circle cx="40" cy="40" r="26" stroke="#10b981" strokeWidth="5.5" fill="none" strokeDasharray={cShahin} strokeDashoffset={oShahin} strokeLinecap="round" />
                              <circle cx="40" cy="40" r="18" stroke="#d946ef" strokeWidth="5.5" fill="none" strokeDasharray={cPending} strokeDashoffset={oPending} strokeLinecap="round" />
                            </svg>
                          </div>

                          <div className="text-right space-y-0.5">
                            <span className={`text-2xl font-bold block ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                              {assignedProjects}
                            </span>
                            <span className="text-[10px] text-slate-500 block">Assigned Work</span>
                            <span className="inline-block text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded mt-1">
                              {assignmentRate}% Rate
                            </span>
                          </div>
                        </div>

                        {/* Ring Legend list with color dots and values */}
                        <div className="space-y-2 mt-4">
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#3b82f6]" />
                              <span className={`font-medium ${isDark ? "text-slate-400" : "text-slate-700"}`}>Nabeel</span>
                            </div>
                            <div className="flex items-center gap-2 font-bold font-mono">
                              <span className={`${isDark ? "text-slate-200" : "text-slate-800"}`}>{nabeelActive} Projects</span>
                              <span className="text-[10px] text-emerald-500 font-sans">{nabeelPct}%</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]" />
                              <span className={`font-medium ${isDark ? "text-slate-400" : "text-slate-700"}`}>Shahin</span>
                            </div>
                            <div className="flex items-center gap-2 font-bold font-mono">
                              <span className={`${isDark ? "text-slate-200" : "text-slate-800"}`}>{shahinActive} Projects</span>
                              <span className="text-[10px] text-emerald-500 font-sans">{shahinPct}%</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#d946ef]" />
                              <span className={`font-medium ${isDark ? "text-slate-400" : "text-slate-700"}`}>Pending</span>
                            </div>
                            <div className="flex items-center gap-2 font-bold font-mono">
                              <span className={`${isDark ? "text-slate-200" : "text-slate-800"}`}>{pendingCount} Projects</span>
                              <span className="text-[10px] text-rose-500 font-sans">{pendingPct}%</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* 3. Team Completed Dial and Team Mates cards */}
                <div className="lg:col-span-1 flex flex-col gap-6">
                  {/* team completed */}
                  <div className={`border rounded-2xl p-5 shadow-xs transition-colors flex-1 flex flex-col justify-between ${
                    isDark ? "bg-[#0c0817] border-purple-950/40" : "bg-white border-purple-100"
                  }`}>
                    <div className="flex items-center justify-between mb-1">
                      <h4 className={`text-sm font-semibold tracking-tight font-sans ${isDark ? "text-white" : "text-[#1e1b29]"}`}>team completed</h4>
                      <select
                        value={teamCompletedFilter}
                        onChange={(e) => setTeamCompletedFilter(e.target.value as any)}
                        className={`rounded px-1.5 py-0.5 border text-[10px] font-bold uppercase tracking-wider cursor-pointer bg-transparent focus:outline-none ${
                          isDark
                            ? "border-purple-950/40 text-purple-300 bg-black"
                            : "border-purple-100 text-purple-700 bg-white"
                        }`}
                      >
                        <option value="all">All Time</option>
                        <option value="week">This Week</option>
                        <option value="month">This Month</option>
                      </select>
                    </div>

                    {/* Semicircular Gauge showing completion units */}
                    {(() => {
                      const filteredTeamReqs = requests.filter(r => {
                        if (teamCompletedFilter === "all") return true;
                        const reqDate = new Date(r.createdAt);
                        const now = new Date();
                        if (teamCompletedFilter === "week") {
                          const diffTime = Math.abs(now.getTime() - reqDate.getTime());
                          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                          return diffDays <= 7;
                        }
                        if (teamCompletedFilter === "month") {
                          return reqDate.getMonth() === now.getMonth() && reqDate.getFullYear() === now.getFullYear();
                        }
                        return true;
                      });

                      const totalC = filteredTeamReqs.length;
                      const completedC = filteredTeamReqs.filter(r => r.status === "Completed").length;
                      const completedPct = totalC > 0 ? Math.round((completedC / totalC) * 100) : 0;
                      
                      // Gauge path coordinates
                      const circ = Math.PI * 32;
                      const off = circ - (circ * completedPct) / 100;

                      return (
                        <div className="flex-1 flex flex-col items-center justify-center min-h-[140px] pt-4">
                          <div className="relative w-44 h-24 flex items-center justify-center">
                            <svg viewBox="0 0 80 44" className="w-full h-full absolute inset-0">
                              <path d="M 12 40 A 28 28 0 0 1 68 40" stroke={isDark ? "#1a122b" : "#f1f0f4"} strokeWidth="4.5" fill="none" strokeLinecap="round" />
                              <path d="M 12 40 A 28 28 0 0 1 68 40" stroke="#10b981" strokeWidth="4.5" fill="none" strokeDasharray={circ} strokeDashoffset={off} strokeLinecap="round" />
                            </svg>
                            <div className="flex flex-col items-center justify-end h-full pb-2.5 z-10 text-center">
                              <span className={`text-[10px] block leading-none ${isDark ? "text-slate-400" : "text-slate-500"}`}>{completedPct}% / {totalC} Req</span>
                              <span className={`text-2xl font-bold block leading-none mt-1 ${isDark ? "text-slate-100" : "text-slate-900"}`}>
                                {completedC}
                              </span>
                              <span className="text-[8px] uppercase tracking-wider text-slate-500 font-bold block mt-0.5">Completed</span>
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>

                  {/* team Mates (Active Admin vs Other) */}
                  <div className="space-y-4 text-left">
                    <p className={`text-[9px] font-bold uppercase tracking-widest ${isDark ? "text-slate-500" : "text-slate-400"}`}>team Mates</p>
                    
                    {/* Active/Current Admin Premium Card */}
                    <div className="bg-linear-to-r from-blue-600 to-indigo-600 rounded-2xl p-4.5 text-white shadow-md relative overflow-hidden flex items-center justify-between gap-4">
                      {/* Glow Overlay */}
                      <div className="absolute -right-10 -top-10 w-24 h-24 bg-white/10 rounded-full blur-xl" />
                      
                      <div className="space-y-1">
                        <span className="text-[8px] font-bold uppercase tracking-widest bg-white/20 px-1.5 py-0.5 rounded text-white block w-fit">
                          Admin (Current)
                        </span>
                        <h5 className="text-sm font-bold truncate block tracking-wide capitalize">{loggedInAdminUser.name}</h5>
                        <p className="text-lg font-bold font-mono tracking-tight mt-1">
                          {requests.filter(r => r.assignedTo === currentProfile).length} Assigned
                        </p>
                        <p className="text-[8px] text-blue-200 font-light block">
                          {requests.filter(r => r.assignedTo === currentProfile && r.status === "Completed").length} Completed
                        </p>
                      </div>

                      {/* Glowing Mini Sparkline */}
                      <div className="w-16 h-12 shrink-0">
                        <svg viewBox="0 0 80 40" className="w-full h-full">
                          <path d="M5,35 Q15,10 30,28 T55,10 T75,18" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" className="drop-shadow-[0_2px_4px_rgba(255,255,255,0.4)]" />
                        </svg>
                      </div>
                    </div>

                    {/* Other/Unassigned Team Mate Small Card */}
                    {(() => {
                      const otherAdmins = adminsList.filter(a => a.profile !== currentProfile);
                      const otherAdminObj = otherAdmins[0] || { name: "Specialist Support", profile: "pending" };
                      const otherWorkCount = requests.filter(r => r.assignedTo === otherAdminObj.profile).length;

                      return (
                        <div className={`rounded-xl p-4 border flex items-center justify-between gap-3 ${
                          isDark ? "bg-[#140e24] border-purple-950/20" : "bg-white border-purple-100"
                        }`}>
                          <div>
                            <span className="text-[8px] font-bold uppercase tracking-wider text-purple-500 block">
                              Admin (other)
                            </span>
                             <h5 className={`text-xs font-bold mt-0.5 capitalize ${isDark ? "text-slate-200" : "text-slate-800"}`}>{otherAdminObj.name}</h5>
                             <p className={`text-sm font-bold font-mono mt-0.5 ${isDark ? "text-slate-300" : "text-slate-900"}`}>
                               {otherWorkCount} Assigned
                             </p>
                            <p className="text-[8px] text-slate-500 font-light mt-0.5">
                              {requests.filter(r => r.assignedTo === otherAdminObj.profile && r.status === "Completed").length} Completed
                            </p>
                          </div>
                          
                          <ChevronRight className={`text-slate-400 ${isDark ? "text-slate-400" : "text-[#6b21a8]"}`} size={16} />
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: WORK requests MANAGER (Original Request List Detail page) */}
          {activeTab === "requests" && (
            <motion.div
              key="requests-tab"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="flex flex-col md:flex-row gap-6"
            >
              {/* Left requests Master List */}
              <div className="w-full md:w-1/2 space-y-4 text-left">
                
                {/* Search & filters toolbar */}
                <div className={`border ${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"} rounded-2xl p-4.5 shadow-[0_4px_20px_rgba(0,0,0,0.3)] space-y-3`}>
                  <div className="grid grid-cols-2 gap-2">
                    {/* Status filter */}
                    <select
                      value={requestsStatus}
                      onChange={(e) => setRequestsStatus(e.target.value)}
                      className={`${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] rounded-lg px-2.5 py-1.5 text-[11px] text-slate-300 focus:outline-none focus:${isDark ? "border-purple-500/30" : "border-purple-300"} transition-colors`}
                    >
                      <option value="All">All Statuses</option>
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="On Hold">On Hold</option>
                      <option value="Completed">Completed</option>
                    </select>

                    {/* Department filter */}
                    <select
                      value={requestsDept}
                      onChange={(e) => setRequestsDept(e.target.value)}
                      className={`${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] rounded-lg px-2.5 py-1.5 text-[11px] text-slate-300 focus:outline-none focus:${isDark ? "border-purple-500/30" : "border-purple-300"} transition-colors`}
                    >
                      <option value="All">All Departments</option>
                      {uniqueDepartments.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {/* Date filter dropdown */}
                    <select
                      value={requestsDateFilter}
                      onChange={(e) => setRequestsDateFilter(e.target.value as any)}
                      className={`${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] rounded-lg px-2.5 py-1.5 text-[11px] text-slate-300 focus:outline-none focus:${isDark ? "border-purple-500/30" : "border-purple-300"} transition-colors`}
                    >
                      <option value="all">All Time</option>
                      <option value="today">Today</option>
                      <option value="week">This Week</option>
                      <option value="month">This Month</option>
                      <option value="custom">Custom Date Range</option>
                    </select>

                    {/* Priority filter dropdown */}
                    <select
                      value={requestsPriorityFilter}
                      onChange={(e) => setRequestsPriorityFilter(e.target.value as any)}
                      className={`${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] rounded-lg px-2.5 py-1.5 text-[11px] text-slate-300 focus:outline-none focus:${isDark ? "border-purple-500/30" : "border-purple-300"} transition-colors`}
                    >
                      <option value="all">All Priorities</option>
                      <option value="high">High Priority</option>
                      <option value="standard">Standard Priority</option>
                    </select>
                  </div>

                  {/* Custom start/end date inputs if Custom range is selected */}
                  {requestsDateFilter === "custom" && (
                    <div className={`grid grid-cols-2 gap-2 p-2 ${isDark ? "bg-[#0c071b]" : "bg-white"} rounded-lg border ${isDark ? "border-purple-950/20" : "border-purple-100"} animate-fadeIn`}>
                      <div>
                        <span className="text-[8px] font-bold text-slate-500 uppercase block mb-1">Start Date</span>
                        <input
                          type="date"
                          value={requestsStartDate}
                          onChange={(e) => setRequestsStartDate(e.target.value)}
                          className={`w-full bg-[#1c1e27] border border-[#2a2d3a] text-slate-300 rounded p-1 text-[10px] focus:outline-none ${isDark ? "border-purple-500/30" : "border-purple-300"}`}
                        />
                      </div>
                      <div>
                        <span className="text-[8px] font-bold text-slate-500 uppercase block mb-1">End Date</span>
                        <input
                          type="date"
                          value={requestsEndDate}
                          onChange={(e) => setRequestsEndDate(e.target.value)}
                          className={`w-full bg-[#1c1e27] border border-[#2a2d3a] text-slate-300 rounded p-1 text-[10px] focus:outline-none ${isDark ? "border-purple-500/30" : "border-purple-300"}`}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center gap-2 text-[10px] uppercase font-bold text-slate-400 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={requestsPriorityOnly}
                        onChange={(e) => setRequestsPriorityOnly(e.target.checked)}
                        className={`rounded border-[#2a2d3a] ${isDark ? "text-purple-300" : "text-purple-700"} ${isDark ? "bg-[#0c071b]" : "bg-white"} focus:ring-0 cursor-pointer h-4 w-4`}
                      />
                      <span>High Priority Only</span>
                    </label>

                    <button
                      onClick={() => {
                        setRequestsSearch("");
                        setRequestsStatus("All");
                        setRequestsDept("All");
                        setRequestsAssignee("All");
                        setRequestsPriorityOnly(false);
                        setRequestsDateFilter("all");
                        setRequestsStartDate("");
                        setRequestsEndDate("");
                        setRequestsPriorityFilter("all");
                      }}
                      className={`text-[10px] font-bold ${isDark ? "text-purple-300" : "text-purple-700"} hover:underline`}
                    >
                      Clear Filters
                    </button>
                  </div>
                </div>

                {/* requests catalog list */}
                <div className="space-y-3 max-h-[550px] overflow-y-auto pr-1">
                  {filteredRequestsList.length === 0 ? (
                    <div className={`border ${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"} rounded-2xl p-10 text-center text-slate-500 italic`}>
                      No requests matched your query
                    </div>
                  ) : (
                    filteredRequestsList.map((req) => (
                      <div
                        key={req.id}
                        onClick={() => setActiveRequestId(req.id)}
                        className={`p-4 rounded-xl border transition-all cursor-pointer text-left relative overflow-hidden ${
                          activeRequestId === req.id
                            ? isDark ? "bg-[#1e212b] border-purple-500/30 shadow-lg shadow-purple-500/10" : "bg-purple-50/50 border-purple-300 shadow-md"
                            : isDark ? "bg-[#140e2b] border-purple-950/40 hover:border-purple-800" : "bg-[#faf6ff] border-purple-150 hover:border-purple-300"
                        }`}
                      >
                        {req.coverImage && (
                          <div className="w-full h-24 mb-3 rounded-md overflow-hidden relative border border-[#1e1b29]">
                            <img src={req.coverImage} className="w-full h-full object-cover" alt="Cover" />
                          </div>
                        )}
                        {/* Status bar side */}
                        <div
                          className={`absolute left-0 top-0 bottom-0 w-1 ${
                            req.status === "Completed"
                              ? "bg-emerald-500"
                              : req.status === "In Progress"
                              ? "bg-amber-500"
                              : req.status === "On Hold"
                              ? "bg-slate-500"
                              : isDark ? "bg-purple-600" : "bg-purple-600"
                          }`}
                        />

                        <div className="flex items-center justify-between mb-2">
                          <span
                            className={`text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border ${
                              req.status === "Completed"
                                ? "bg-emerald-950/30 text-emerald-400 border-emerald-500/20"
                                : req.status === "In Progress"
                                ? "bg-amber-950/30 text-amber-400 border-amber-500/20"
                                : req.status === "On Hold"
                                ? "bg-slate-800 text-slate-400 border-slate-700/50"
                                : isDark ? "bg-purple-500/10 text-purple-300 border-purple-500/20" : "bg-purple-100 text-purple-700 border-purple-200"
                            }`}
                          >
                            {req.status}
                          </span>
                        </div>

                        <p className="font-semibold text-slate-100 text-sm truncate">{req.type}</p>
                        <p className="text-[11px] text-slate-400 font-medium truncate mt-0.5 flex items-center gap-1">
                          <Building size={11} className={`text-slate-500 ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}`} />
                          <span>{req.companyName} ({req.name})</span>
                        </p>

                        <div className={`flex items-center justify-between mt-3.5 pt-2.5 border-t ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>
                          <span className="text-[10px] text-slate-500 font-light font-sans">
                            {new Date(req.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                          </span>
                          
                          <div className="flex items-center gap-2">
                            {req.priority && (
                              <span className={`px-1.5 py-0.5 ${isDark ? "bg-purple-500/10" : "bg-purple-100"} border ${isDark ? "border-purple-500/20" : "border-purple-200"} text-[8px] font-bold uppercase ${isDark ? "text-purple-300" : "text-purple-700"} rounded tracking-widest flex items-center gap-1`}>
                                <span className={`h-1 w-1 rounded-full ${isDark ? "bg-purple-600" : "bg-purple-600"} animate-pulse`}></span>
                                Priority
                              </span>
                            )}
                            <span className="text-[10px] text-slate-500 font-medium italic">
                              {req.assignedTo ? `@${req.assignedTo}` : "unassigned"}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Right requests Details Drawer */}
              <div className="flex-1 w-full text-left">
                <AnimatePresence mode="wait">
                  {activeRequest ? (
                    <motion.div
                      key={activeRequest.id}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className={`border ${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"} rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.3)] space-y-6`}
                    >
                      {/* Top Action Row */}
                      <div className={`flex items-center justify-between border-b ${isDark ? "border-purple-950/20" : "border-purple-100"} pb-4`}>
                        <div>
                          <h3 className="text-lg font-bold text-slate-100 mt-1">{activeRequest.type}</h3>
                        </div>
                        <button
                          onClick={() => setActiveRequestId(null)}
                          className={`hover:${isDark ? "text-purple-300" : "text-purple-700"} text-xs font-semibold transition-colors ${isDark ? "text-slate-400" : "text-[#6b21a8]"}`}
                        >
                          Close Details &times;
                        </button>
                      </div>

                      {/* Request Details Metadata */}
                      <div className={`grid grid-cols-2 gap-4 ${isDark ? "bg-[#0c071b]" : "bg-white"} p-4 rounded-xl text-xs border ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>

                        <div>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Company</span>
                          <span className={`font-medium block mt-0.5 ${isDark ? "text-slate-200" : "text-[#2e1065]"}`}>{activeRequest.companyName}</span>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Submitter</span>
                          <span className={`font-medium block mt-0.5 ${isDark ? "text-slate-200" : "text-[#2e1065]"}`}>{activeRequest.name}</span>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Email</span>
                          <a href={`mailto:${activeRequest.email}`} className={`${isDark ? "text-purple-300" : "text-purple-700"} hover:underline font-mono block mt-0.5`}>{activeRequest.email}</a>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Department</span>
                          <span className={`font-medium block mt-0.5 ${isDark ? "text-slate-200" : "text-[#2e1065]"}`}>{activeRequest.department}</span>
                        </div>
                        <div className="col-span-2">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Scope of Work</span>
                          <span className={`font-medium inline-block mt-1 px-2.5 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider ${isDark ? "bg-purple-900/30 text-purple-300 border border-purple-800/50" : "bg-purple-100 text-purple-700 border border-purple-200"}`}>{activeRequest.position || "Not Specified"}</span>
                        </div>
                      </div>

                      {/* Description Brief */}
                      <div className="space-y-1.5 text-xs">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Creative Brief Details</span>
                        <div className={`${isDark ? "bg-[#0c071b]" : "bg-white"} border ${isDark ? "border-purple-950/20" : "border-purple-100"} rounded-xl p-4 leading-relaxed text-slate-300 font-light whitespace-pre-wrap`}>
                          {activeRequest.details}
                        </div>
                      </div>

                      {/* Attachments Section */}
                      {activeRequest.files && activeRequest.files.length > 0 && (
                        <div className="space-y-2">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Attached Assets</span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {activeRequest.files.map((file, idx) => (
                              <div key={idx} className={`flex items-center justify-between p-2.5 ${isDark ? "bg-[#0c071b]" : "bg-white"} border ${isDark ? "border-purple-950/20" : "border-purple-100"} rounded-lg text-xs`}>
                                <div className="flex items-center gap-2 min-w-0">
                                  <FileText size={14} className={`text-slate-500 ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}`} />
                                  <div className="min-w-0">
                                    <p className="font-medium text-slate-300 truncate">{file.name}</p>
                                    <p className="text-[10px] text-slate-500">{formatSize(file.size)}</p>
                                  </div>
                                </div>
                                <a
                                  href={file.content}
                                  download={file.name}
                                  className={`p-1.5 hover:bg-[#1c1e27] border border-transparent hover:border-[#2a2d3a] rounded text-slate-400 hover:${isDark ? "text-purple-300" : "text-purple-700"} transition-all cursor-pointer`}
                                  title="Download File"
                                >
                                  <Download size={12} />
                                </a>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Cover Image Section */}
                      <div className="space-y-2 pt-2">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Thumbnail Cover</span>
                        <div className={`p-4 ${isDark ? "bg-[#0c071b]" : "bg-white"} border ${isDark ? "border-purple-950/20" : "border-purple-100"} rounded-xl`}>
                          {activeRequest.coverImage ? (
                            <div className="relative group overflow-hidden rounded-lg">
                              <img src={activeRequest.coverImage} alt="Cover Thumbnail" className="w-full h-32 object-cover rounded-lg" />
                              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <label className="cursor-pointer flex items-center gap-2 text-white bg-black/50 px-3 py-1.5 rounded-lg hover:bg-black transition-colors text-xs font-semibold">
                                  <Upload size={14} /> Change Cover
                                  <input type="file" accept="image/*" className="hidden" onChange={handleCoverUpload} disabled={isUploadingCover} />
                                </label>
                              </div>
                            </div>
                          ) : (
                            <label className={`flex flex-col items-center justify-center p-6 border-2 border-dashed ${isDark ? "border-slate-800 hover:border-purple-500/50 hover:bg-purple-950/10" : "border-slate-200 hover:border-purple-300 hover:bg-purple-50"} rounded-lg transition-all cursor-pointer`}>
                              <Image size={24} className={isDark ? "text-slate-600 mb-2" : "text-slate-400 mb-2"} />
                              <span className="text-xs font-medium text-slate-400">
                                {isUploadingCover ? "Uploading..." : "Click to upload cover thumbnail"}
                              </span>
                              <input type="file" accept="image/*" className="hidden" onChange={handleCoverUpload} disabled={isUploadingCover} />
                            </label>
                          )}
                        </div>
                      </div>

                      {/* Priority Warning comments */}
                      {activeRequest.priority && (
                        <div className="p-3 bg-amber-950/20 border border-amber-900/30 rounded-xl text-xs text-slate-300 space-y-2">
                          {activeRequest.deadline && (
                            <div>
                              <p className="font-bold text-red-400 uppercase tracking-wider flex items-center gap-1 text-[9px]">
                                <AlertCircle size={12} /> Requested Deadline
                              </p>
                              <p className="font-semibold text-slate-200 mt-0.5">{new Date(activeRequest.deadline).toLocaleDateString()}</p>
                            </div>
                          )}
                          <div>
                            <p className="font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1 text-[9px]">
                              <AlertCircle size={12} /> Priority Reason Justification
                            </p>
                            <p className="italic font-light leading-relaxed mt-0.5">{activeRequest.priorityComment}</p>
                          </div>
                        </div>
                      )}

                      {/* ASSIGNMENT MANAGER */}
                      <div className={`space-y-2.5 pt-4 border-t ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Team Assignments</span>
                        
                        <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 ${isDark ? "bg-[#0c071b]" : "bg-white"} p-4 rounded-xl border ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>
                          <div>
                            <span className="text-[10px] text-slate-500 block font-semibold uppercase">Currently Assigned</span>
                            <span className="text-sm font-semibold text-slate-200 capitalize">
                              {activeRequest.assignedTo ? `@${activeRequest.assignedTo}` : "Unassigned - Open for Intake"}
                            </span>
                          </div>

                          <div className="flex flex-col gap-2">
                            {activeRequest.assignedTo !== currentProfile && (
                              <button
                                onClick={() => handleAssignClick(activeRequest.id, currentProfile)}
                                className={`px-4 py-1.5 ${isDark ? "bg-purple-600" : "bg-purple-600"} hover:${isDark ? "bg-purple-600" : "bg-purple-600"}/90 text-white text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer`}
                              >
                                Accept Work (Assign to Me)
                              </button>
                            )}

                            {/* Dynamically assign other administrative members */}
                            <div className="grid grid-cols-2 gap-1.5">
                              {adminsList.map((admin) => (
                                <button
                                  key={admin.profile}
                                  disabled={activeRequest.assignedTo === admin.profile}
                                  onClick={() => handleAssignClick(activeRequest.id, admin.profile)}
                                  className={`px-2 py-1 bg-[#1c1e27] border border-[#2a2d3a] hover:${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-300 disabled:${isDark ? "bg-[#0c071b]" : "bg-white"} disabled:text-slate-600 disabled:border-transparent text-[9px] font-semibold tracking-wider uppercase rounded transition-all cursor-pointer`}
                                >
                                  Assign {admin.name.split(" ")[0]}
                                </button>
                              ))}
                            </div>

                            {activeRequest.assignedTo && (
                              <button
                                onClick={() => handleAssignClick(activeRequest.id, null)}
                                className={`text-center text-[10px] font-bold text-slate-500 hover:${isDark ? "text-purple-300" : "text-purple-700"} uppercase tracking-wider cursor-pointer hover:underline mt-1`}
                              >
                                Release / Unassign
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* STATUS CONTROL ACTIONS */}
                      <div className={`space-y-2.5 pt-4 border-t ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Workflow Actions</span>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                          {["Pending", "In Progress", "On Hold", "Completed"].map((st) => (
                            <button
                              key={st}
                              disabled={activeRequest.status === st}
                              onClick={() => handleStatusChange(st as any)}
                              className={`py-2 px-1 rounded-xl text-[10px] font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                                activeRequest.status === st
                                  ? st === "Completed"
                                    ? "bg-green-950/30 text-green-400 border-green-500/20"
                                    : st === "In Progress"
                                    ? "bg-amber-950/30 text-amber-400 border-amber-500/20"
                                    : st === "On Hold"
                                    ? "bg-slate-800 text-slate-400 border-slate-700/50"
                                    : isDark ? "bg-purple-500/10 text-purple-300 border-purple-500/20" : "bg-purple-100 text-purple-700 border-purple-200"
                                  : isDark ? "bg-[#0c071b] border-purple-950/20 text-slate-300 hover:border-slate-500" : "bg-white border-purple-100 text-slate-700 hover:border-slate-500"
                              }`}
                            >
                              {st === "Completed" ? "Mark Completed" : st}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* INTERNAL ADMIN NOTES FORM */}
                      <div className={`space-y-2.5 pt-4 border-t ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Internal Admin Notes</span>
                          {notesSavedFeedback && (
                            <span className="text-[9px] font-semibold text-emerald-400 flex items-center gap-0.5">
                              <Check size={11} /> Saved
                            </span>
                          )}
                        </div>
                        <div className="space-y-2">
                          <textarea
                            value={internalNotes}
                            onChange={(e) => setInternalNotes(e.target.value)}
                            placeholder="Write internal team notes or progress updates regarding assets/revisions..."
                            rows={3}
                            className={`w-full px-3 py-2 ${isDark ? "bg-[#0c071b]" : "bg-white"} border ${isDark ? "border-purple-950/20" : "border-purple-100"} rounded-xl text-xs focus:outline-none focus:${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-200 transition-all placeholder:text-slate-500`}
                          />
                          <button
                            onClick={handleSaveNotes}
                            disabled={isSavingNotes || internalNotes === (activeRequest.notes || "")}
                            className={`inline-flex items-center gap-1.5 px-4 py-2 ${isDark ? "bg-purple-600" : "bg-purple-600"} hover:${isDark ? "bg-purple-600" : "bg-purple-600"}/90 disabled:${isDark ? "bg-[#0c071b]" : "bg-white"} disabled:text-slate-600 disabled:${isDark ? "border-purple-950/20" : "border-purple-100"} text-[10px] font-bold uppercase tracking-wider rounded-lg text-white transition-all cursor-pointer`}
                          >
                            <Save size={12} />
                            <span>{isSavingNotes ? "Saving..." : "Save Internal Notes"}</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="requests-empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={`border ${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"}rounded-2xl p-12 text-center text-slate-400 shadow-[0_4px_20px_rgba(0,0,0,0.3)]`}
                    >
                      <ClipboardList className="mx-auto text-slate-600 mb-4 animate-pulse" size={44} />
                      <h4 className="text-sm font-semibold text-slate-300">No Request Selected</h4>
                      <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                        Select any marketing request card from the side list to change assignments, update workspace logs, write internal remarks, or download collateral brief attachments.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* TAB 2.5: MY WORKS TAB (Tasks assigned to current team member) */}
          {activeTab === "my-works" && (
            <motion.div
              key="my-works-tab"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="flex flex-col md:flex-row gap-6"
            >
              {/* Left my-works Master List */}
              <div className="w-full md:w-1/2 space-y-4 text-left">
                <div>
                  <h3 className="text-xl font-light font-serif text-slate-100">My Work Items</h3>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">Manage and execute requests assigned to you</p>
                </div>

                {/* Search & filters toolbar */}
                <div className={`border ${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"}rounded-2xl p-4.5 shadow-[0_4px_20px_rgba(0,0,0,0.3)] space-y-3`}>
                  <div className="grid grid-cols-2 gap-2">
                    {/* Status filter */}
                    <select
                      value={myWorksStatusFilter}
                      onChange={(e) => setMyWorksStatusFilter(e.target.value as any)}
                      className={`${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] rounded-lg px-2.5 py-1.5 text-[11px] text-slate-300 focus:outline-none focus:${isDark ? "border-purple-500/30" : "border-purple-300"} transition-colors`}
                    >
                      <option value="All">All Statuses</option>
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="On Hold">On Hold</option>
                      <option value="Completed">Completed</option>
                    </select>

                    {/* Priority filter dropdown */}
                    <select
                      value={myWorksPriorityFilter}
                      onChange={(e) => setMyWorksPriorityFilter(e.target.value as any)}
                      className={`${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] rounded-lg px-2.5 py-1.5 text-[11px] text-slate-300 focus:outline-none focus:${isDark ? "border-purple-500/30" : "border-purple-300"} transition-colors`}
                    >
                      <option value="all">All Priorities</option>
                      <option value="high">High Priority</option>
                      <option value="standard">Standard Priority</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {/* Date filter dropdown */}
                    <select
                      value={myWorksDateFilter}
                      onChange={(e) => setMyWorksDateFilter(e.target.value as any)}
                      className={`${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] rounded-lg px-2.5 py-1.5 text-[11px] text-slate-300 focus:outline-none focus:${isDark ? "border-purple-500/30" : "border-purple-300"} transition-colors`}
                    >
                      <option value="all">All Time</option>
                      <option value="today">Today</option>
                      <option value="week">This Week</option>
                      <option value="month">This Month</option>
                      <option value="custom">Custom Date Range</option>
                    </select>

                    {/* Assignee filter dropdown */}
                    <select
                      value={myWorksAssigneeFilter}
                      onChange={(e) => setMyWorksAssigneeFilter(e.target.value)}
                      className={`${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] rounded-lg px-2.5 py-1.5 text-[11px] text-slate-300 focus:outline-none focus:${isDark ? "border-purple-500/30" : "border-purple-300"} transition-colors`}
                    >
                      <option value="self">My Assignments</option>
                      <option value="all">All Assigned</option>
                      {adminsList.map((adm) => (
                        <option key={adm.profile} value={adm.profile}>
                          Assigned to {adm.name.split(" ")[0]}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Custom start/end date inputs if Custom range is selected */}
                  {myWorksDateFilter === "custom" && (
                    <div className={`grid grid-cols-2 gap-2 p-2 ${isDark ? "bg-[#0c071b]" : "bg-white"} rounded-lg border ${isDark ? "border-purple-950/20" : "border-purple-100"} animate-fadeIn`}>
                      <div>
                        <span className="text-[8px] font-bold text-slate-500 uppercase block mb-1">Start Date</span>
                        <input
                          type="date"
                          value={myWorksStartDate}
                          onChange={(e) => setMyWorksStartDate(e.target.value)}
                          className={`w-full bg-[#1c1e27] border border-[#2a2d3a] text-slate-300 rounded p-1 text-[10px] focus:outline-none ${isDark ? "border-purple-500/30" : "border-purple-300"}`}
                        />
                      </div>
                      <div>
                        <span className="text-[8px] font-bold text-slate-500 uppercase block mb-1">End Date</span>
                        <input
                          type="date"
                          value={myWorksEndDate}
                          onChange={(e) => setMyWorksEndDate(e.target.value)}
                          className={`w-full bg-[#1c1e27] border border-[#2a2d3a] text-slate-300 rounded p-1 text-[10px] focus:outline-none ${isDark ? "border-purple-500/30" : "border-purple-300"}`}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-end pt-1">
                    <button
                      onClick={() => {
                        setMyWorksSearch("");
                        setMyWorksStatusFilter("All");
                        setMyWorksDateFilter("all");
                        setMyWorksStartDate("");
                        setMyWorksEndDate("");
                        setMyWorksPriorityFilter("all");
                      }}
                      className={`text-[10px] font-bold ${isDark ? "text-purple-300" : "text-purple-700"} hover:underline`}
                    >
                      Clear Filters
                    </button>
                  </div>
                </div>

                {/* myworks catalog list */}
                <div className="space-y-3 max-h-[550px] overflow-y-auto pr-1">
                  {filteredMyWorksList.length === 0 ? (
                    <div className={`border ${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"}rounded-2xl p-10 text-center text-slate-500 italic`}>
                      No assigned works matched your criteria
                    </div>
                  ) : (
                    filteredMyWorksList.map((req) => (
                      <div
                        key={req.id}
                        onClick={() => setActiveRequestId(req.id)}
                        className={`p-4 rounded-xl border transition-all cursor-pointer text-left relative overflow-hidden ${
                          activeRequestId === req.id
                            ? isDark ? "bg-[#1e212b] border-purple-500/30 shadow-lg shadow-purple-500/10" : "bg-purple-50/50 border-purple-300 shadow-md"
                            : isDark ? "bg-[#140e2b] border-purple-950/40 hover:border-purple-800" : "bg-[#faf6ff] border-purple-150 hover:border-purple-300"
                        }`}
                      >
                        {req.coverImage && (
                          <div className="w-full h-24 mb-3 rounded-md overflow-hidden relative border border-[#1e1b29]">
                            <img src={req.coverImage} className="w-full h-full object-cover" alt="Cover" />
                          </div>
                        )}
                        {/* Status bar side */}
                        <div
                          className={`absolute left-0 top-0 bottom-0 w-1 ${
                            req.status === "Completed"
                              ? "bg-emerald-500"
                              : req.status === "In Progress"
                              ? "bg-amber-500"
                              : req.status === "On Hold"
                              ? "bg-slate-500"
                              : isDark ? "bg-purple-600" : "bg-purple-600"
                          }`}
                        />

                        <div className="flex items-center justify-between mb-2">
                          <span
                            className={`text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border ${
                              req.status === "Completed"
                                ? "bg-emerald-950/30 text-emerald-400 border-emerald-500/20"
                                : req.status === "In Progress"
                                ? "bg-amber-950/30 text-amber-400 border-amber-500/20"
                                : req.status === "On Hold"
                                ? "bg-slate-800 text-slate-400 border-slate-700/50"
                                : isDark ? "bg-purple-500/10 text-purple-300 border-purple-500/20" : "bg-purple-100 text-purple-700 border-purple-200"
                            }`}
                          >
                            {req.status}
                          </span>
                        </div>

                        <p className="font-semibold text-slate-100 text-sm truncate">{req.type}</p>
                        <p className="text-[11px] text-slate-400 font-medium truncate mt-0.5 flex items-center gap-1">
                          <Building size={11} className={`text-slate-500 ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}`} />
                          <span>{req.companyName} ({req.name})</span>
                        </p>

                        <div className={`flex items-center justify-between mt-3.5 pt-2.5 border-t ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>
                          <span className="text-[10px] text-slate-500 font-light font-sans">
                            {new Date(req.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                          </span>
                          
                          <div className="flex items-center gap-2">
                            {req.priority && (
                              <span className={`px-1.5 py-0.5 ${isDark ? "bg-purple-500/10" : "bg-purple-100"} border ${isDark ? "border-purple-500/20" : "border-purple-200"} text-[8px] font-bold uppercase ${isDark ? "text-purple-300" : "text-purple-700"} rounded tracking-widest flex items-center gap-1`}>
                                <span className={`h-1 w-1 rounded-full ${isDark ? "bg-purple-600" : "bg-purple-600"} animate-pulse`}></span>
                                Priority
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Right requests Details Drawer */}
              <div className="flex-1 w-full text-left">
                <AnimatePresence mode="wait">
                  {activeRequest && activeRequest.assignedTo === currentProfile ? (
                    <motion.div
                      key={activeRequest.id}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className={`border ${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"}rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.3)] space-y-6`}
                    >
                      {/* Top Action Row */}
                      <div className={`flex items-center justify-between border-b ${isDark ? "border-purple-950/20" : "border-purple-100"} pb-4`}>
                        <div>
                          <h3 className="text-lg font-bold text-slate-100 mt-1">{activeRequest.type}</h3>
                        </div>
                        <button
                          onClick={() => setActiveRequestId(null)}
                          className={`hover:${isDark ? "text-purple-300" : "text-purple-700"} text-xs font-semibold transition-colors ${isDark ? "text-slate-400" : "text-[#6b21a8]"}`}
                        >
                          Close Details &times;
                        </button>
                      </div>

                      {/* Request Details Metadata */}
                      <div className={`grid grid-cols-2 gap-4 ${isDark ? "bg-[#0c071b]" : "bg-white"} p-4 rounded-xl text-xs border ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>
                        <div>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Company</span>
                          <span className={`font-medium block mt-0.5 ${isDark ? "text-slate-200" : "text-[#2e1065]"}`}>{activeRequest.companyName}</span>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Submitter</span>
                          <span className={`font-medium block mt-0.5 ${isDark ? "text-slate-200" : "text-[#2e1065]"}`}>{activeRequest.name}</span>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Email</span>
                          <a href={`mailto:${activeRequest.email}`} className={`${isDark ? "text-purple-300" : "text-purple-700"} hover:underline font-mono block mt-0.5`}>{activeRequest.email}</a>
                        </div>
                        <div>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Department</span>
                          <span className={`font-medium block mt-0.5 ${isDark ? "text-slate-200" : "text-[#2e1065]"}`}>{activeRequest.department}</span>
                        </div>
                        <div className="col-span-2">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Scope of Work</span>
                          <span className={`font-medium inline-block mt-1 px-2.5 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider ${isDark ? "bg-purple-900/30 text-purple-300 border border-purple-800/50" : "bg-purple-100 text-purple-700 border border-purple-200"}`}>{activeRequest.position || "Not Specified"}</span>
                        </div>
                      </div>

                      {/* Description Brief */}
                      <div className="space-y-1.5 text-xs">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Creative Brief Details</span>
                        <div className={`${isDark ? "bg-[#0c071b]" : "bg-white"} border ${isDark ? "border-purple-950/20" : "border-purple-100"} rounded-xl p-4 leading-relaxed text-slate-300 font-light whitespace-pre-wrap`}>
                          {activeRequest.details}
                        </div>
                      </div>

                      {/* Attachments Section */}
                      {activeRequest.files && activeRequest.files.length > 0 && (
                        <div className="space-y-2">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Attached Assets</span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {activeRequest.files.map((file, idx) => (
                              <div key={idx} className={`flex items-center justify-between p-2.5 ${isDark ? "bg-[#0c071b]" : "bg-white"} border ${isDark ? "border-purple-950/20" : "border-purple-100"} rounded-lg text-xs`}>
                                <div className="flex items-center gap-2 min-w-0">
                                  <FileText size={14} className={`text-slate-500 ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}`} />
                                  <div className="min-w-0">
                                    <p className="font-medium text-slate-300 truncate">{file.name}</p>
                                    <p className="text-[10px] text-slate-500">{formatSize(file.size)}</p>
                                  </div>
                                </div>
                                <a
                                  href={file.content}
                                  download={file.name}
                                  className={`p-1.5 hover:bg-[#1c1e27] border border-transparent hover:border-[#2a2d3a] rounded text-slate-400 hover:${isDark ? "text-purple-300" : "text-purple-700"} transition-all cursor-pointer`}
                                  title="Download File"
                                >
                                  <Download size={12} />
                                </a>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Cover Image Section */}
                      <div className="space-y-2 pt-2">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Thumbnail Cover</span>
                        <div className={`p-4 ${isDark ? "bg-[#0c071b]" : "bg-white"} border ${isDark ? "border-purple-950/20" : "border-purple-100"} rounded-xl`}>
                          {activeRequest.coverImage ? (
                            <div className="relative group overflow-hidden rounded-lg">
                              <img src={activeRequest.coverImage} alt="Cover Thumbnail" className="w-full h-32 object-cover rounded-lg" />
                              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <label className="cursor-pointer flex items-center gap-2 text-white bg-black/50 px-3 py-1.5 rounded-lg hover:bg-black transition-colors text-xs font-semibold">
                                  <Upload size={14} /> Change Cover
                                  <input type="file" accept="image/*" className="hidden" onChange={handleCoverUpload} disabled={isUploadingCover} />
                                </label>
                              </div>
                            </div>
                          ) : (
                            <label className={`flex flex-col items-center justify-center p-6 border-2 border-dashed ${isDark ? "border-slate-800 hover:border-purple-500/50 hover:bg-purple-950/10" : "border-slate-200 hover:border-purple-300 hover:bg-purple-50"} rounded-lg transition-all cursor-pointer`}>
                              <Image size={24} className={isDark ? "text-slate-600 mb-2" : "text-slate-400 mb-2"} />
                              <span className="text-xs font-medium text-slate-400">
                                {isUploadingCover ? "Uploading..." : "Click to upload cover thumbnail"}
                              </span>
                              <input type="file" accept="image/*" className="hidden" onChange={handleCoverUpload} disabled={isUploadingCover} />
                            </label>
                          )}
                        </div>
                      </div>

                      {/* Priority Warning comments */}
                      {activeRequest.priority && (
                        <div className="p-3 bg-amber-950/20 border border-amber-900/30 rounded-xl text-xs text-slate-300 space-y-2">
                          {activeRequest.deadline && (
                            <div>
                              <p className="font-bold text-red-400 uppercase tracking-wider flex items-center gap-1 text-[9px]">
                                <AlertCircle size={12} /> Requested Deadline
                              </p>
                              <p className="font-semibold text-slate-200 mt-0.5">{new Date(activeRequest.deadline).toLocaleDateString()}</p>
                            </div>
                          )}
                          <div>
                            <p className="font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1 text-[9px]">
                              <AlertCircle size={12} /> Priority Reason Justification
                            </p>
                            <p className="italic font-light leading-relaxed mt-0.5">{activeRequest.priorityComment}</p>
                          </div>
                        </div>
                      )}

                      {/* STATUS CONTROL ACTIONS */}
                      <div className={`space-y-2.5 pt-4 border-t ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Workflow Actions</span>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                          {["Pending", "In Progress", "On Hold", "Completed"].map((st) => (
                            <button
                              key={st}
                              disabled={activeRequest.status === st}
                              onClick={() => handleStatusChange(st as any)}
                              className={`py-2 px-1 rounded-xl text-[10px] font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                                activeRequest.status === st
                                  ? st === "Completed"
                                    ? "bg-green-950/30 text-green-400 border-green-500/20"
                                    : st === "In Progress"
                                    ? "bg-amber-950/30 text-amber-400 border-amber-500/20"
                                    : st === "On Hold"
                                    ? "bg-slate-800 text-slate-400 border-slate-700/50"
                                    : isDark ? "bg-purple-500/10 text-purple-300 border-purple-500/20" : "bg-purple-100 text-purple-700 border-purple-200"
                                  : isDark ? "bg-[#0c071b] border-purple-950/20 text-slate-300 hover:border-slate-500" : "bg-white border-purple-100 text-slate-700 hover:border-slate-500"
                              }`}
                            >
                              {st === "Completed" ? "Mark Completed" : st}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* RELEASE CONTROL */}
                      <div className={`space-y-2 pt-4 border-t ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>
                        <button
                          onClick={() => handleAssignClick(activeRequest.id, null)}
                          className="w-full py-2 bg-red-950/20 hover:bg-red-950/40 border border-red-900/30 rounded-xl text-red-400 hover:text-red-300 text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                        >
                          Unassign / Release task back to request pool
                        </button>
                      </div>

                      {/* INTERNAL ADMIN NOTES FORM */}
                      <div className={`space-y-2.5 pt-4 border-t ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Internal Admin Notes</span>
                          {notesSavedFeedback && (
                            <span className="text-[9px] font-semibold text-emerald-400 flex items-center gap-0.5">
                              <Check size={11} /> Saved
                            </span>
                          )}
                        </div>
                        <div className="space-y-2">
                          <textarea
                            value={internalNotes}
                            onChange={(e) => setInternalNotes(e.target.value)}
                            placeholder="Write internal team notes or progress updates regarding assets/revisions..."
                            rows={3}
                            className={`w-full px-3 py-2 ${isDark ? "bg-[#0c071b]" : "bg-white"} border ${isDark ? "border-purple-950/20" : "border-purple-100"} rounded-xl text-xs focus:outline-none focus:${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-200 transition-all placeholder:text-slate-500`}
                          />
                          <button
                            onClick={handleSaveNotes}
                            disabled={isSavingNotes || internalNotes === (activeRequest.notes || "")}
                            className={`inline-flex items-center gap-1.5 px-4 py-2 ${isDark ? "bg-purple-600" : "bg-purple-600"} hover:${isDark ? "bg-purple-600" : "bg-purple-600"}/90 disabled:${isDark ? "bg-[#0c071b]" : "bg-white"} disabled:text-slate-600 disabled:${isDark ? "border-purple-950/20" : "border-purple-100"} text-[10px] font-bold uppercase tracking-wider rounded-lg text-white transition-all cursor-pointer`}
                          >
                            <Save size={12} />
                            <span>{isSavingNotes ? "Saving..." : "Save Internal Notes"}</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="my-works-empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={`border ${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"}rounded-2xl p-12 text-center text-slate-400 shadow-[0_4px_20px_rgba(0,0,0,0.3)]`}
                    >
                      <Briefcase className="mx-auto text-slate-600 mb-4 animate-pulse" size={44} />
                      <h4 className="text-sm font-semibold text-slate-300">No Work Selected</h4>
                      <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                        Select any of your assigned marketing requests from the side catalog to manage workflow, mark item progress, or update internal notes.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* TAB 3: VISUAL TEAM STATUS FLOW */}
          {activeTab === "kanban" && (
            <motion.div
              key="kanban-tab"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="space-y-6 text-left animate-fadeIn"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-light font-serif text-slate-100">Team Work Status</h3>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">Drag and drop cards across sections to change statuses instantly</p>
                </div>

                {/* Date Filters toolbar for Kanban */}
                <div className="flex flex-wrap items-center gap-2 bg-[#1c1e27] border border-[#2a2d3a] p-2.5 rounded-xl text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Filter:</span>
                    <select
                      value={kanbanDateFilter}
                      onChange={(e) => setKanbanDateFilter(e.target.value as any)}
                      className={`${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] rounded-lg px-2 py-1 text-[11px] text-slate-300 focus:outline-none focus:${isDark ? "border-purple-500/30" : "border-purple-300"} transition-colors`}
                    >
                      <option value="all">All Time</option>
                      <option value="today">Today</option>
                      <option value="week">This Week</option>
                      <option value="month">This Month</option>
                      <option value="custom">Custom Range</option>
                    </select>
                  </div>

                  {kanbanDateFilter === "custom" && (
                    <div className="flex items-center gap-1.5 animate-fadeIn">
                      <input
                        type="date"
                        value={kanbanStartDate}
                        onChange={(e) => setKanbanStartDate(e.target.value)}
                        className={`${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] text-slate-300 rounded p-1 text-[10px] focus:outline-none ${isDark ? "border-purple-500/30" : "border-purple-300"}`}
                      />
                      <span className="text-slate-600 font-bold">-</span>
                      <input
                        type="date"
                        value={kanbanEndDate}
                        onChange={(e) => setKanbanEndDate(e.target.value)}
                        className={`${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] text-slate-300 rounded p-1 text-[10px] focus:outline-none ${isDark ? "border-purple-500/30" : "border-purple-300"}`}
                      />
                    </div>
                  )}

                  {(kanbanDateFilter !== "all" || kanbanStartDate || kanbanEndDate) && (
                    <button
                      onClick={() => {
                        setKanbanDateFilter("all");
                        setKanbanStartDate("");
                        setKanbanEndDate("");
                      }}
                      className={`text-[10px] font-bold ${isDark ? "text-purple-300" : "text-purple-700"} hover:underline px-1.5`}
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              {/* Columns container */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
                
                {/* Column Generator */}
                {["Pending", "In Progress", "On Hold", "Completed"].map((status) => {
                  const items = requests.filter((r) => {
                    if (r.status !== status) return false;

                    // Date Filters
                    const itemDate = new Date(r.createdAt);
                    const now = new Date();

                    if (kanbanDateFilter === "today") {
                      const todayStr = now.toDateString();
                      if (itemDate.toDateString() !== todayStr) return false;
                    } else if (kanbanDateFilter === "week") {
                      const oneWeekAgo = new Date();
                      oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
                      if (itemDate < oneWeekAgo) return false;
                    } else if (kanbanDateFilter === "month") {
                      const oneMonthAgo = new Date();
                      oneMonthAgo.setDate(oneMonthAgo.getDate() - 30);
                      if (itemDate < oneMonthAgo) return false;
                    } else if (kanbanDateFilter === "custom") {
                      if (kanbanStartDate) {
                        const start = new Date(kanbanStartDate);
                        start.setHours(0, 0, 0, 0);
                        if (itemDate < start) return false;
                      }
                      if (kanbanEndDate) {
                        const end = new Date(kanbanEndDate);
                        end.setHours(23, 59, 59, 999);
                        if (itemDate > end) return false;
                      }
                    }
                    return true;
                  });

                  return (
                    <div
                      key={status}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const cardId = e.dataTransfer.getData("text/plain");
                        if (cardId) {
                          onUpdateRequest(cardId, { status: status as any });
                        }
                      }}
                      className={`border ${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"} ${isDark ? "hover:border-purple-800" : "hover:border-purple-300"} rounded-2xl p-4 flex flex-col max-h-[70vh] transition-colors`}
                    >
                      {/* Column Header */}
                      <div className={`flex items-center justify-between mb-4 border-b ${isDark ? "border-purple-950/20" : "border-purple-100"} pb-2.5`}>
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${
                            status === "Completed"
                              ? "bg-emerald-500"
                              : status === "In Progress"
                              ? "bg-amber-500"
                              : status === "On Hold"
                              ? "bg-slate-500"
                              : isDark ? "bg-purple-600" : "bg-purple-600"
                          }`} />
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">{status}</h4>
                        </div>
                        <span className={`text-[10px] font-bold text-slate-400 ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] rounded-full px-2 py-0.5 shadow-2xs`}>
                          {items.length}
                        </span>
                      </div>

                      {/* Items Cards List */}
                      <div className="space-y-3 overflow-y-auto pr-0.5 flex-1 min-h-[180px] p-0.5">
                        {items.length === 0 ? (
                          <div className={`text-center py-8 text-[11px] text-slate-500 italic ${isDark ? "bg-[#0c071b]" : "bg-white"}/20 border border-dashed border-[#2a2d3a] rounded-xl`}>
                            Drag items here
                          </div>
                        ) : (
                          items.map((card) => (
                            <div
                              key={card.id}
                              draggable={true}
                              onDragStart={(e) => {
                                e.dataTransfer.setData("text/plain", card.id);
                              }}
                              onClick={() => {
                                setActiveRequestId(card.id);
                                setActiveTab("requests");
                              }}
                              className={`${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] hover:${isDark ? "border-purple-500/30" : "border-purple-300"}/40 rounded-xl p-3.5 shadow-2xs hover:shadow-md cursor-grab active:cursor-grabbing transition-all text-left space-y-2.5 relative group animate-fadeIn`}
                            >
                              <div className="flex items-center justify-between">
                                {card.priority && (
                                  <span className={`text-[8px] font-bold uppercase ${isDark ? "bg-purple-500/10" : "bg-purple-100"} border ${isDark ? "border-purple-500/20" : "border-purple-200"} ${isDark ? "text-purple-300" : "text-purple-700"} px-1.5 py-0.5 rounded`}>Priority</span>
                                )}
                              </div>
                              
                              <p className="text-xs font-semibold text-slate-200 line-clamp-2 leading-snug">{card.type}</p>
                              
                              <div className={`flex items-center justify-between pt-2 border-t ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>
                                <span className="text-[9px] font-bold text-slate-400 truncate max-w-[80px] block">{card.companyName}</span>
                                <span className="text-[9px] text-slate-500 font-medium italic block">
                                  {card.assignedTo ? `@${card.assignedTo}` : "unassigned"}
                                </span>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  );
                })}

              </div>
            </motion.div>
          )}

          {/* TAB 4: BRAND GUIDELINES MANAGER (CRUD) */}
          {activeTab === "guidelines" && (
            <motion.div
              key="guidelines-tab"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="space-y-6 text-left"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-light font-serif text-slate-100">Brand Guidelines Database</h3>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">Add, modify, or delete guidelines available to front-end users</p>
                </div>
                <button
                  onClick={handleOpenAddGuideline}
                  className={`inline-flex items-center gap-1.5 px-4.5 py-2.5 ${isDark ? "bg-purple-600" : "bg-purple-600"} hover:${isDark ? "bg-purple-600" : "bg-purple-600"}/90 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-md ${isDark ? "shadow-purple-500/15" : "shadow-purple-700/15"}`}
                >
                  <Plus size={14} />
                  <span>Register Company Asset</span>
                </button>
              </div>

              {/* Guidelines Grid Table */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {allCompanies.map((company) => (
                  <div key={company.id} className={`border ${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"} rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col min-h-[300px]`}>
                    <div className={`p-4 border-b ${isDark ? "border-purple-950/20" : "border-purple-100"} flex items-center justify-between`}>
                      <span className="text-sm font-bold text-slate-200 truncate pr-2">{company.name}</span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => handleOpenEditGuideline(company)}
                          className={`p-1.5 hover:${isDark ? "bg-[#0c071b]" : "bg-white"} rounded text-slate-400 hover:${isDark ? "text-purple-300" : "text-purple-700"} transition-colors cursor-pointer`}
                          title="Edit guidelines"
                        >
                          <Edit3 size={13} />
                        </button>
                        <button
                          onClick={() => handleDeleteGuideline(company.id, company.name)}
                          className="p-1.5 hover:bg-red-950/30 rounded text-slate-500 hover:text-red-400 transition-colors cursor-pointer"
                          title="Delete company from database"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>

                    {/* Logo representation */}
                    <div className={`p-5 ${isDark ? "bg-[#0c071b]" : "bg-white"} flex items-center justify-center border-b ${isDark ? "border-purple-950/20" : "border-purple-100"} min-h-[110px]`}>
                      {company.logoContent.trim().startsWith("<svg") ? (
                        <div 
                          className="w-full max-w-[120px] flex items-center justify-center text-slate-300"
                          dangerouslySetInnerHTML={{ __html: company.logoContent }}
                        />
                      ) : (
                        <span className="text-xs text-slate-400 italic font-mono">{company.logoContent}</span>
                      )}
                    </div>

                    {/* Guidelines Brief */}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">Typography & Rules</span>
                        <p className="text-[11px] text-slate-300 line-clamp-4 font-mono leading-relaxed whitespace-pre-wrap">{company.guidelines}</p>
                      </div>
                      <span className="text-[9px] text-slate-500 font-mono mt-4 block">Added: {new Date(company.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TAB 5: ADMIN REGISTER USER */}
          {activeTab === "admins" && (
            <motion.div
              key="admins-tab"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left"
            >
              {/* Left Form */}
              <div className={`border ${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"}rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.3)] space-y-6`}>
                <div>
                  <h3 className="text-lg font-light font-serif text-slate-100">Add Administrator Profile</h3>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">Register new administrative accounts for workflow ingestion</p>
                </div>

                <form onSubmit={handleCreateAdminSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block ml-1">Username / Slug Key</label>
                    <input
                      type="text"
                      required
                      value={newAdminProfile}
                      onChange={(e) => setNewAdminProfile(e.target.value)}
                      placeholder="e.g. nabeel, shahin, john"
                      className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] focus:${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none transition-all placeholder:text-slate-600`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block ml-1">Full Display Name</label>
                    <input
                      type="text"
                      required
                      value={newAdminName}
                      onChange={(e) => setNewAdminName(e.target.value)}
                      placeholder="e.g. Nabeel Ahamed, Muhammed Shahin"
                      className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] focus:${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none transition-all placeholder:text-slate-600`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block ml-1">Avatar Initials</label>
                    <input
                      type="text"
                      maxLength={2}
                      required
                      value={newAdminAvatar}
                      onChange={(e) => setNewAdminAvatar(e.target.value)}
                      placeholder="e.g. NA, MS, JD"
                      className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] focus:${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none transition-all placeholder:text-slate-600`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block ml-1">Secure Password Key</label>
                    <input
                      type="text"
                      required
                      value={newAdminPassword}
                      onChange={(e) => setNewAdminPassword(e.target.value)}
                      placeholder="Assign access password"
                      className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] focus:${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none transition-all placeholder:text-slate-600`}
                    />
                  </div>

                  {adminCreateError && (
                    <div className="p-3 bg-red-950/20 border border-red-900/30 rounded-xl text-xs text-red-400">
                      {adminCreateError}
                    </div>
                  )}

                  {adminCreateSuccess && (
                    <div className="p-3 bg-emerald-950/20 border border-emerald-900/30 rounded-xl text-xs text-emerald-400">
                      {adminCreateSuccess}
                    </div>
                  )}

                  <button
                    type="submit"
                    className={`w-full py-3 ${isDark ? "bg-purple-600 hover:bg-purple-700" : "bg-purple-600 hover:bg-purple-750"} text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md ${isDark ? "shadow-purple-500/10" : "shadow-purple-700/10"}`}
                  >
                    Register Admin Profile
                  </button>
                </form>
              </div>

              {/* Right list current admins */}
              <div className={`border ${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"}rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.3)] space-y-6`}>
                <div>
                  <h3 className="text-lg font-light font-serif text-slate-100">Current Administrative Staff</h3>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">Active operators in the Marketing Connect panel</p>
                </div>

                <div className="space-y-3 max-h-[400px] overflow-y-auto">
                  {adminsList.map((admin) => (
                    <div key={admin.profile} className={`p-3 ${isDark ? "bg-[#0c071b]" : "bg-white"} border ${isDark ? "border-purple-950/20" : "border-purple-100"} rounded-xl flex items-center justify-between`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 border font-bold text-xs rounded-full flex items-center justify-center uppercase ${isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-200" : "bg-white border-purple-200 text-purple-700"}`}>
                          {admin.avatar.substring(0, 2)}
                        </div>
                        <div>
                          <span className="text-sm font-semibold text-slate-200 capitalize block">{admin.name}</span>
                          <span className="text-[9px] text-slate-500 font-mono block font-semibold">@{admin.profile}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] border rounded-full px-2.5 py-0.5 font-medium ${isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-400" : "bg-purple-100/60 border-purple-200 text-purple-700"}`}>
                          {admin.profile === "shahin" ? "Owner" : "Admin"}
                        </span>

                        {currentProfile === "shahin" && admin.profile !== "shahin" && (
                          <button
                            onClick={() => handleDeleteAdmin(admin.profile)}
                            className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 transition-colors cursor-pointer"
                            title={`Delete admin ${admin.name}`}
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 6: GLOBAL SOFTWARE settings (BRANDING LOGO CHANGE BY ADMINS) */}
          {activeTab === "settings" && (
            <motion.div
              key="settings-tab"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className={`border ${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"}rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.3)] max-w-2xl text-left space-y-6`}
            >
              <div>
                <h3 className="text-xl font-light font-serif text-slate-100">Software Global Branding</h3>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">Customize the software title and logo rendered at top-left corner dynamically</p>
              </div>

              <form onSubmit={handleSaveSoftwareBranding} className="space-y-5">
                {currentProfile !== "shahin" && (
                  <div className="p-3 bg-amber-950/20 border border-amber-900/30 rounded-xl text-xs text-amber-400">
                    Only Super Admin (Shahin) is authorized to modify global branding and team contact details.
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block ml-1">Portal Name</label>
                  <input
                    type="text"
                    required
                    disabled={currentProfile !== "shahin"}
                    value={settingsName}
                    onChange={(e) => setSettingsName(e.target.value)}
                    placeholder="e.g. Marketing Connect"
                    className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] focus:${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-100 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none font-medium disabled:opacity-50`}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block ml-1">SVG Logo Markup (XML)</label>
                  <textarea
                    rows={6}
                    required
                    disabled={currentProfile !== "shahin"}
                    value={settingsLogoSvg}
                    onChange={(e) => setSettingsLogoSvg(e.target.value)}
                    placeholder="Paste dynamic SVG XML logo markup here..."
                    className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] focus:${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-100 rounded-xl px-3.5 py-2.5 text-xs font-mono focus:outline-none disabled:opacity-50`}
                  />
                  <span className="text-[9.5px] text-slate-500 font-light leading-relaxed block mt-1">
                    Provide complete safe standard vector markup starting with &lt;svg&gt; and ending with &lt;/svg&gt;. Shahin can live replace this vector visual instantly.
                  </span>
                </div>

                {/* Design Team Contact Details section */}
                <div className={`border-t ${isDark ? "border-purple-950/20" : "border-purple-100"} pt-4 space-y-4`}>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400">Design Team Contact Details</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block ml-1">Contact Email</label>
                      <input
                        type="email"
                        required
                        disabled={currentProfile !== "shahin"}
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="e.g. muhammed.shahin@dli.ae"
                        className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] focus:${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-100 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none disabled:opacity-50`}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block ml-1">Hotline Phone</label>
                      <input
                        type="text"
                        required
                        disabled={currentProfile !== "shahin"}
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="e.g. +1 (555) 019-2834"
                        className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] focus:${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-100 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none disabled:opacity-50`}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block ml-1">Office Location</label>
                    <input
                      type="text"
                      required
                      disabled={currentProfile !== "shahin"}
                      value={contactOffice}
                      onChange={(e) => setContactOffice(e.target.value)}
                      placeholder="e.g. Creative Headquarters, Floor 4"
                      className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] focus:${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-100 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none disabled:opacity-50`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block ml-1">Team Connection Notes</label>
                    <textarea
                      rows={3}
                      required
                      disabled={currentProfile !== "shahin"}
                      value={contactNotes}
                      onChange={(e) => setContactNotes(e.target.value)}
                      placeholder="Describe escalation guidelines or general request notes..."
                      className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] focus:${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-100 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none disabled:opacity-50`}
                    />
                  </div>
                </div>

                {settingsSuccess && (
                  <div className="p-3 bg-emerald-950/20 border border-emerald-900/30 rounded-xl text-xs text-emerald-400">
                    {settingsSuccess}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={currentProfile !== "shahin"}
                  className={`px-6 py-2.5 ${isDark ? "bg-purple-600 hover:bg-purple-700" : "bg-purple-600 hover:bg-purple-750"} text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md ${isDark ? "shadow-purple-500/10" : "shadow-purple-700/10"} disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  Save Global Configuration
                </button>
              </form>
            </motion.div>
          )}

          {/* TAB 7: PROFILE SECTION */}
          {activeTab === "profile" && (
            <motion.div
              key="profile-tab"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="flex flex-col lg:flex-row gap-6 text-left"
            >
              {/* Left Profile Card Preview */}
              <div className={`w-full lg:w-1/3 rounded-2xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden shadow-xs animate-fadeIn border ${isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950"}`}>
                <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-blue-600 to-indigo-600" />
                <div className="relative z-10 mt-6 mb-4">
                  {loggedInAdminUser.avatarUrl ? (
                    <img
                      src={loggedInAdminUser.avatarUrl}
                      alt={loggedInAdminUser.name}
                      referrerPolicy="no-referrer"
                      className={`w-24 h-24 rounded-full border-4 ${isDark ? "border-[#140e2b] bg-[#0c071b]" : "border-purple-150 bg-white"} object-cover`}
                    />
                  ) : (
                    <div className={`w-24 h-24 rounded-full border-4 ${isDark ? "border-[#140e2b] bg-[#0c071b]" : "border-purple-150 bg-white"} text-3xl font-bold flex items-center justify-center uppercase font-serif ${isDark ? "text-purple-300" : "text-purple-700"}`}>
                      {loggedInAdminUser.avatar}
                    </div>
                  )}
                </div>

                <div className="space-y-1 relative z-10">
                  <h4 className="text-xl font-bold text-slate-100 capitalize">{loggedInAdminUser.name}</h4>
                  <p className="text-xs text-slate-400 font-mono">@{loggedInAdminUser.profile}</p>
                  <span className={`inline-block text-[10px] font-bold uppercase tracking-wider ${isDark ? "bg-purple-500/10" : "bg-purple-100"} ${isDark ? "text-purple-300" : "text-purple-700"} border ${isDark ? "border-purple-500/20" : "border-purple-200"} px-2.5 py-0.5 rounded-full mt-2`}>
                    {loggedInAdminUser.role || "Creative Administrator"}
                  </span>
                </div>

                      <div className={`grid grid-cols-2 gap-4 ${isDark ? "bg-[#0c071b]" : "bg-white"} p-4 rounded-xl text-xs border ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>
                  <div className="space-y-0.5">
                    <span className={`block text-[9px] font-bold uppercase ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}`}>Tasks Completed</span>
                    <span className="text-lg font-bold text-slate-200">
                      {requests.filter(r => r.assignedTo === currentProfile && r.status === "Completed").length}
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    <span className={`block text-[9px] font-bold uppercase ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}`}>Active Workload</span>
                    <span className="text-lg font-bold text-slate-200">
                      {requests.filter(r => r.assignedTo === currentProfile && r.status !== "Completed").length}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Profile Edit Form */}
              <div className={`flex-1 rounded-2xl p-6 sm:p-8 shadow-xs space-y-6 border ${isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950"}`}>
                <div>
                  <h3 className="text-xl font-light font-serif text-slate-100">Update Profile Details</h3>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-0.5">Modify your administrator identity and credentials displayed across the system</p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block ml-1">Display Name</label>
                      <input
                        type="text"
                        required
                        value={profileNewName}
                        onChange={(e) => setProfileNewName(e.target.value)}
                        placeholder="e.g. Shahin Muhammed"
                        className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] focus:${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none transition-all`}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block ml-1">Professional Title / Role</label>
                      <input
                        type="text"
                        required
                        value={profileNewRole}
                        onChange={(e) => setProfileNewRole(e.target.value)}
                        placeholder="e.g. Lead Designer, Tech Director"
                        className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] focus:${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none transition-all`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block ml-1">Avatar Initials</label>
                      <input
                        type="text"
                        maxLength={2}
                        required
                        value={profileNewAvatar}
                        onChange={(e) => setProfileNewAvatar(e.target.value)}
                        placeholder="e.g. MS"
                        className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] focus:${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none transition-all uppercase font-semibold`}
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block ml-1">Avatar Image URL (Optional)</label>
                      <input
                        type="url"
                        value={profileNewAvatarUrl}
                        onChange={(e) => setProfileNewAvatarUrl(e.target.value)}
                        placeholder="https://images.unsplash.com/photo-..."
                        className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] focus:${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none transition-all font-mono`}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block ml-1">Change Password (Leave blank to keep current)</label>
                    <input
                      type="password"
                      value={profileNewPassword}
                      onChange={(e) => setProfileNewPassword(e.target.value)}
                      placeholder="Enter a secure new access key"
                      className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] focus:${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none transition-all font-mono`}
                    />
                  </div>

                  {profileSuccess && (
                    <div className="p-3 bg-emerald-950/20 border border-emerald-900/30 rounded-xl text-xs text-emerald-400">
                      {profileSuccess}
                    </div>
                  )}

                  {profileError && (
                    <div className="p-3 bg-red-950/20 border border-red-900/30 rounded-xl text-xs text-red-400">
                      {profileError}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleSaveProfileChanges}
                    className={`px-6 py-2.5 ${isDark ? "bg-purple-600 hover:bg-purple-700" : "bg-purple-600 hover:bg-purple-750"} text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md ${isDark ? "shadow-purple-500/10" : "shadow-purple-700/10"}`}
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>


      {/* 1. DYNAMIC PASSWORD CONFIRMATION PROFILE EDITING MODAL */}
      <AnimatePresence>
        {isProfileModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <div className="absolute inset-0" onClick={() => setIsProfileModalOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`relative w-full max-w-md border rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 z-10 text-left ${isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950"}`}
            >
              <div className={`h-1 w-full ${isDark ? "bg-purple-600" : "bg-purple-600"} absolute top-0 left-0`}/>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-light font-serif text-slate-100">Change Profile Credentials</h3>
                <button
                  type="button"
                  onClick={() => setIsProfileModalOpen(false)}
                  className={`p-1 rounded-full text-slate-500 hover:text-slate-300 hover:${isDark ? "bg-[#0c071b]" : "bg-white"} cursor-pointer`}
                >
                  &times;
                </button>
              </div>

              {!isProfileVerified ? (
                // Password confirmation block
                <form onSubmit={handleVerifyProfilePassword} className="space-y-4 py-2">
                  <p className="text-xs text-slate-400 leading-relaxed font-light">
                    For enterprise security, please enter your current administrator account password to edit profile credentials.
                  </p>
                  
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">Current Password</label>
                    <input
                      type="password"
                      required
                      autoFocus
                      placeholder="Enter current password key"
                      value={profileVerifyPassword}
                      onChange={(e) => setProfileVerifyPassword(e.target.value)}
                      className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] text-slate-200 focus:${isDark ? "border-purple-500/30" : "border-purple-300"} rounded-xl px-3.5 py-2.5 text-xs focus:outline-none transition-all font-mono`}
                    />
                  </div>

                  {profileError && (
                    <div className="p-3 bg-red-950/20 border border-red-900/30 rounded-xl text-xs text-red-400">
                      {profileError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className={`w-full py-2.5 ${isDark ? "bg-purple-600" : "bg-purple-600"} hover:${isDark ? "bg-purple-600" : "bg-purple-600"}/90 text-white text-xs font-bold uppercase tracking-widest rounded-xl cursor-pointer`}
                  >
                    Confirm & Proceed
                  </button>
                </form>
              ) : (
                // Verified edit block
                <div className="space-y-4 py-2">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">Full Display Name</label>
                    <input
                      type="text"
                      required
                      value={profileNewName}
                      onChange={(e) => setProfileNewName(e.target.value)}
                      className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] text-slate-200 focus:${isDark ? "border-purple-500/30" : "border-purple-300"} rounded-xl px-3.5 py-2.5 text-xs focus:outline-none`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">Professional Title / Role</label>
                    <input
                      type="text"
                      required
                      value={profileNewRole}
                      onChange={(e) => setProfileNewRole(e.target.value)}
                      placeholder="e.g. Senior Creative Visualiser"
                      className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] text-slate-200 focus:${isDark ? "border-purple-500/30" : "border-purple-300"} rounded-xl px-3.5 py-2.5 text-xs focus:outline-none`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">Initials (max 2 letters)</label>
                    <input
                      type="text"
                      maxLength={2}
                      required
                      value={profileNewAvatar}
                      onChange={(e) => setProfileNewAvatar(e.target.value)}
                      className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] text-slate-200 focus:${isDark ? "border-purple-500/30" : "border-purple-300"} rounded-xl px-3.5 py-2.5 text-xs focus:outline-none font-mono uppercase`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">Avatar Image URL (Optional)</label>
                    <input
                      type="text"
                      value={profileNewAvatarUrl}
                      onChange={(e) => setProfileNewAvatarUrl(e.target.value)}
                      placeholder="e.g. https://images.unsplash.com/... or blank"
                      className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] text-slate-200 focus:${isDark ? "border-purple-500/30" : "border-purple-300"} rounded-xl px-3.5 py-2.5 text-xs focus:outline-none font-mono text-[10px]`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">New Password (Optional)</label>
                    <input
                      type="text"
                      placeholder="Leave blank to preserve current"
                      value={profileNewPassword}
                      onChange={(e) => setProfileNewPassword(e.target.value)}
                      className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] text-slate-200 focus:${isDark ? "border-purple-500/30" : "border-purple-300"} rounded-xl px-3.5 py-2.5 text-xs focus:outline-none`}
                    />
                  </div>

                  {profileError && (
                    <div className="p-3 bg-red-950/20 border border-red-900/30 rounded-xl text-xs text-red-400">
                      {profileError}
                    </div>
                  )}

                  {profileSuccess && (
                    <div className="p-3 bg-emerald-950/20 border border-emerald-900/30 rounded-xl text-xs text-emerald-400">
                      {profileSuccess}
                    </div>
                  )}

                  <button
                    onClick={handleSaveProfileChanges}
                    className={`w-full py-2.5 ${isDark ? "bg-purple-600" : "bg-purple-600"} hover:${isDark ? "bg-purple-600" : "bg-purple-600"}/90 text-white text-xs font-bold uppercase tracking-widest rounded-xl cursor-pointer`}
                  >
                    Save Credentials
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>


      {/* 2. DYNAMIC BRAND GUIDELINE CREATOR / EDITOR FORM MODAL */}
      <AnimatePresence>
        {isGuidelineFormOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <div className="absolute inset-0" onClick={() => setIsGuidelineFormOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`relative w-full max-w-xl border rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 z-10 text-left flex flex-col max-h-[90vh] ${isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950"}`}
            >
              <div className={`h-1 w-full ${isDark ? "bg-purple-600" : "bg-purple-600"} absolute top-0 left-0`}/>
              <div className="flex items-center justify-between mb-4 shrink-0">
                <h3 className="text-xl font-light font-serif text-slate-100">
                  {guidelineId ? "Modify Brand Asset" : "Register Company Asset"}
                </h3>
                <button
                  type="button"
                  onClick={() => setIsGuidelineFormOpen(false)}
                  className={`p-1 rounded-full text-slate-500 hover:text-slate-300 hover:${isDark ? "bg-[#0c071b]" : "bg-white"} cursor-pointer text-lg leading-none`}
                >
                  &times;
                </button>
              </div>

              <form 
                onSubmit={handleGuidelineSubmit} 
                className="space-y-4 flex-1 overflow-y-auto pr-2 py-1"
              >
                <div className="space-y-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">Company Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Acme FinTech"
                    value={guidelineName}
                    onChange={(e) => setGuidelineName(e.target.value)}
                    className={`w-full ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] text-slate-200 focus:${isDark ? "border-purple-500/30" : "border-purple-300"} rounded-xl px-3.5 py-2.5 text-xs focus:outline-none`}
                  />
                </div>

                {/* LOGO ZIP FILE UPLOAD */}
                <div className="space-y-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">
                    Upload Logo Assets (ZIP Package)
                  </label>
                  <div className={`flex items-center gap-3 ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] rounded-xl p-2.5`}>
                    <input
                      type="file"
                      accept=".zip"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setGuidelineLogoZipName(file.name);
                          const reader = new FileReader();
                          reader.onload = () => {
                            setGuidelineLogoZipContent(reader.result as string);
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                      className="hidden"
                      id="guideline-zip-file-input"
                    />
                    <label
                      htmlFor="guideline-zip-file-input"
                      className="px-3 py-1.5 bg-[#2a2d3a] hover:bg-[#333748] rounded-lg text-[10px] font-bold uppercase tracking-wide text-slate-300 cursor-pointer select-none transition-colors"
                    >
                      Choose ZIP File
                    </label>
                    <span className="text-[11px] text-slate-400 truncate max-w-[250px]">
                      {guidelineLogoZipName || "No package selected"}
                    </span>
                  </div>
                </div>

                {/* GUIDELINES PDF FILE UPLOAD */}
                <div className="space-y-1">
                  <label className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">
                    Upload Guidelines PDF Document
                  </label>
                  <div className={`flex items-center gap-3 ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] rounded-xl p-2.5`}>
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setGuidelineGuidelinesPdfName(file.name);
                          const reader = new FileReader();
                          reader.onload = () => {
                            setGuidelineGuidelinesPdfContent(reader.result as string);
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                      className="hidden"
                      id="guideline-pdf-file-input"
                    />
                    <label
                      htmlFor="guideline-pdf-file-input"
                      className="px-3 py-1.5 bg-[#2a2d3a] hover:bg-[#333748] rounded-lg text-[10px] font-bold uppercase tracking-wide text-slate-300 cursor-pointer select-none transition-colors"
                    >
                      Choose PDF File
                    </label>
                    <span className="text-[11px] text-slate-400 truncate max-w-[250px]">
                      {guidelineGuidelinesPdfName || "No document selected"}
                    </span>
                  </div>
                </div>

                {guidelineError && (
                  <div className="p-3 bg-red-950/20 border border-red-900/30 rounded-xl text-xs text-red-400 shrink-0">
                    {guidelineError}
                  </div>
                )}

                {guidelineSuccess && (
                  <div className="p-3 bg-emerald-950/20 border border-emerald-900/30 rounded-xl text-xs text-emerald-400 shrink-0">
                    {guidelineSuccess}
                  </div>
                )}

                <button
                  type="submit"
                  className={`w-full py-3 ${isDark ? "bg-purple-600" : "bg-purple-600"} hover:${isDark ? "bg-purple-600" : "bg-purple-600"}/90 text-white font-bold text-xs uppercase tracking-widest rounded-xl transition-all cursor-pointer shadow-md ${isDark ? "shadow-purple-500/10" : "shadow-purple-700/10"} shrink-0`}
                >
                  Save Company Assets
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>


      {/* 3. EXECUTIVE DETAILED REPORTING MODAL (PDF PRINTOUT LAYOUT) */}
      <AnimatePresence>
        {isReportOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <div className="absolute inset-0" onClick={() => setIsReportOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-3xl bg-white border border-slate-100 rounded-2xl shadow-2xl overflow-hidden p-8 z-10 text-left flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-4 shrink-0">
                <div>
                  <h3 className="text-xl font-light font-serif text-slate-800">Generate Executive Report Summary</h3>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">Printable high-end executive layouts for business meetings</p>
                </div>
                <button
                  onClick={() => setIsReportOpen(false)}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-50 cursor-pointer text-lg leading-none"
                >
                  &times;
                </button>
              </div>

              {/* Selector */}
              <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-xl mb-6 shrink-0 border border-slate-100">
                {(["daily", "weekly", "monthly"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setReportType(t)}
                    className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                      reportType === t
                        ? "bg-[#e53e51] text-white shadow-xs"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    {t} Report
                  </button>
                ))}
              </div>

              {/* REPORT PREVIEW BLOCK */}
              <div id="printable-report-area" className="flex-1 overflow-y-auto border border-slate-200/60 rounded-2xl p-6 bg-white space-y-6 font-sans text-slate-800">
                {/* Executive Report Brand Header */}
                <div className="flex items-center justify-between border-b border-slate-900 pb-4">
                  <div>
                    <h1 className="text-2xl font-light font-serif tracking-wide text-slate-900 uppercase">
                      Marketing Connect
                    </h1>
                    <p className="text-[9px] uppercase tracking-widest text-[#e53e51] font-bold">DLI Creative Pipeline Summary</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">Document Type</span>
                    <span className="text-xs font-mono font-bold capitalize text-slate-700">{reportType} Executive Brief</span>
                  </div>
                </div>

                {/* Subtitle */}
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">Report Scope</span>
                    <span className="text-slate-800 font-medium">Marketing Submissions and Assets Delivery metrics</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">Generated On</span>
                    <span className="text-slate-800 font-medium font-mono">{new Date().toLocaleString()}</span>
                  </div>
                </div>

                {/* Statistics Row */}
                <div className="grid grid-cols-4 gap-4 p-4 bg-slate-50 border border-slate-200/60 rounded-xl text-center">
                  <div>
                    <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400 block">Received Work</span>
                    <span className="text-xl font-light font-serif text-slate-800">{dStats.total}</span>
                  </div>
                  <div>
                    <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400 block">Active Backlog</span>
                    <span className="text-xl font-light font-serif text-amber-500">{dStats.pending + dStats.inProgress}</span>
                  </div>
                  <div>
                    <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400 block">Marked Finished</span>
                    <span className="text-xl font-light font-serif text-emerald-500">{dStats.completed}</span>
                  </div>
                  <div>
                    <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-400 block">Avg Status Completion</span>
                    <span className="text-xl font-light font-serif text-slate-800">
                      {dStats.total > 0 ? `${Math.round((dStats.completed / dStats.total) * 100)}%` : "0%"}
                    </span>
                  </div>
                </div>

                {/* Detailed Table listing */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">Catalog Breakdown</span>
                  <table className="w-full text-[11px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-slate-300 text-slate-500 uppercase text-[9px] tracking-wider font-semibold">
                        <th className="py-2 pr-2">Company Name</th>
                        <th className="py-2 pr-2">Work Type</th>
                        <th className="py-2 pr-2">Department</th>
                        <th className="py-2 pr-2">Priority</th>
                        <th className="py-2 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredDashboardRequests.map((req) => (
                        <tr key={req.id}>
                          <td className="py-2.5 font-semibold text-slate-800 pr-2">{req.companyName}</td>
                          <td className="py-2.5 text-slate-600 truncate max-w-[120px] pr-2">{req.type}</td>
                          <td className="py-2.5 text-slate-500 pr-2">{req.department}</td>
                          <td className="py-2.5 pr-2">
                            {req.priority ? (
                              <span className="text-[8.5px] font-bold uppercase text-[#e53e51] bg-red-50 px-1 rounded">High</span>
                            ) : (
                              <span className={`font-light ${isDark ? "text-slate-400" : "text-[#6b21a8]"}`}>Standard</span>
                            )}
                          </td>
                          <td className="py-2.5 text-right font-medium">{req.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Footer validation */}
                <div className="pt-6 border-t border-slate-300 flex items-center justify-between text-[9px] text-slate-400 uppercase tracking-wider font-semibold font-sans">
                  <span>DLI Group Creative Office</span>
                  <span>Marketing Connect Document Verification Code: MC-7719</span>
                </div>
              </div>

              {/* print triggering action bar */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-end gap-3 shrink-0">
                <button
                  onClick={() => {
                    const printable = document.getElementById("printable-report-area");
                    if (printable) {
                      const printWindow = window.open("", "_blank");
                      if (printWindow) {
                        printWindow.document.write(`
                          <html>
                            <head>
                              <title>Marketing Connect Report Summary</title>
                              <script src="https://cdn.tailwindcss.com"></script>
                              <style>
                                body { font-family: system-ui, sans-serif; }
                                @media print {
                                  .no-print { display: none; }
                                }
                              </style>
                            </head>
                            <body class="p-8">
                              <div>${printable.innerHTML}</div>
                              <script>
                                window.onload = function() {
                                  window.print();
                                }
                              </script>
                            </body>
                          </html>
                        `);
                        printWindow.document.close();
                      }
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-6 py-3 bg-[#e53e51] hover:bg-slate-900 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md shadow-[#e53e51]/10"
                >
                  <Printer size={13} />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Beautiful Floating Alert for New Requests with sound */}
      <AnimatePresence>
        {showNewRequestAlert && latestNewRequest && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`fixed bottom-6 right-6 z-50 p-4 rounded-2xl shadow-2xl border flex items-start gap-3.5 max-w-sm ${
              isDark ? "bg-[#110a26] border-purple-500/30 text-white" : "bg-white border-purple-200 text-slate-800"
            }`}
          >
            <div className="w-9 h-9 rounded-full bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0 border border-purple-500/20 animate-pulse">
              <Bell size={18} className="text-purple-500" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-purple-500">New Request Received!</h4>
              <p className="text-xs font-semibold mt-1 truncate">{latestNewRequest.type}</p>
              <p className="text-[10px] text-slate-400 mt-0.5 truncate">{latestNewRequest.companyName} &bull; {latestNewRequest.name}</p>
              
              <div className="mt-3 flex items-center gap-2">
                <button
                  onClick={() => {
                    setActiveTab("requests");
                    setActiveRequestId(latestNewRequest.id);
                    setShowNewRequestAlert(false);
                  }}
                  className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer shadow-sm shadow-purple-500/10"
                >
                  Go to Request
                </button>
                <button
                  onClick={() => setShowNewRequestAlert(false)}
                  className={`px-3 py-1.5 border text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                    isDark ? "bg-purple-950/20 border-purple-900/30 text-slate-300 hover:bg-purple-900/20" : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100"
                  }`}
                >
                  Dismiss
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Assignment Email Dispatch Success Alert */}
      <AnimatePresence>
        {assignmentEmailSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 p-4 rounded-2xl shadow-2xl border bg-emerald-950 text-emerald-300 border-emerald-800 flex items-center gap-2.5 max-w-lg text-xs font-semibold"
          >
            <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
              <Check size={12} />
            </div>
            <span>{assignmentEmailSuccess}</span>
            <button onClick={() => setAssignmentEmailSuccess(null)} className="ml-2 font-bold hover:text-emerald-100 text-sm">&times;</button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
