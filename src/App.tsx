import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lock, ArrowLeft, HeartHandshake, CheckCircle, Download, BookOpen, Layers, Phone, Mail, User, ShieldCheck, Copy, Check, FileText, Globe, X, Sun, Moon, HelpCircle } from "lucide-react";

import Logo from "./components/Logo";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";
import RequestForm from "./components/RequestForm";
import NotificationToast from "./components/NotificationToast";
import ParticleSphere3D from "./components/ParticleSphere3D";
import BrandAssetsPortal from "./components/BrandAssetsPortal";
import { MarketingRequest, AppNotification, AdminProfile, CompanyBrand, AppSettings } from "./types";

export default function App() {
  // Global App States
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [currentAdminProfile, setCurrentAdminProfile] = useState<AdminProfile | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Theme State (Default to Light)
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    const saved = localStorage.getItem("theme");
    return (saved === "light" || saved === "dark") ? saved : "light";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  // Core Data synchronized from Server
  const [requests, setRequests] = useState<MarketingRequest[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [companies, setCompanies] = useState<CompanyBrand[]>([]);
  const [activeRequestId, setActiveRequestId] = useState<string | null>(null);

  // App global settings
  const [systemSettings, setSystemSettings] = useState<AppSettings | null>(null);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);

  // Brand Assets Portal Page View State
  const [isBrandAssetsViewActive, setIsBrandAssetsViewActive] = useState(false);

  // Active Company Guideline Modal State
  const [selectedCompanyGuideline, setSelectedCompanyGuideline] = useState<CompanyBrand | null>(null);

  // Toast Alerts for Admin Notifications
  const [toastNotification, setToastNotification] = useState<AppNotification | null>(null);

  // Copied State
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const isDark = theme === "dark";

  // Sync Data on Mount & Establish 5-second Short-Polling
  const fetchData = async (silent = false) => {
    try {
      // Fetch Requests
      const reqRes = await fetch("/api/requests");
      const reqData = await reqRes.json();
      
      // Fetch System Notifications
      const notifRes = await fetch("/api/notifications");
      const notifData = await notifRes.json();

      // Fetch Brand Companies
      const compRes = await fetch("/api/companies");
      const compData = await compRes.json();

      // Fetch global settings
      const settRes = await fetch("/api/settings");
      const settData = await settRes.json();

      if (reqData.success && notifData.success) {
        if (silent && isAdminLoggedIn && notifData.data.length > notifications.length) {
          const freshUnread = notifData.data.filter(
            (newNotif: AppNotification) => 
              !newNotif.read && 
              !notifications.some((existing) => existing.id === newNotif.id)
          );
          if (freshUnread.length > 0) {
            setToastNotification(freshUnread[0]);
          }
        }

        setRequests(reqData.data);
        setNotifications(notifData.data);
      }

      if (compData.success) {
        setCompanies(compData.data);
      }

      if (settData.success) {
        setSystemSettings(settData.data);
      }
    } catch (err) {
      console.error("Failed to sync app data:", err);
    }
  };

  useEffect(() => {
    document.title = "DLi marketing connect";
    fetchData();

    const interval = setInterval(() => {
      fetchData(true);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAdminLoggedIn, notifications.length]);

  const handleRequestSubmitSuccess = (requestId: string) => {
    fetchData();
  };

  const handleUpdateRequest = async (id: string, updatedFields: Partial<MarketingRequest>) => {
    try {
      const response = await fetch(`/api/requests/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedFields)
      });
      const result = await response.json();
      if (result.success) {
        setRequests((prev) =>
          prev.map((r) => (r.id === id ? { ...r, ...updatedFields } : r))
        );
        return result;
      }
    } catch (err) {
      console.error("Error updating marketing request workflow status:", err);
    }
    return null;
  };

  const handleMarkNotificationsRead = async () => {
    try {
      const response = await fetch("/api/notifications/read-all", {
        method: "POST"
      });
      const result = await response.json();
      if (result.success) {
        setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      }
    } catch (err) {
      console.error("Error clearing admin notifications:", err);
    }
  };

  const handleLoginSuccess = (profile: AdminProfile) => {
    setCurrentAdminProfile(profile);
    setIsAdminLoggedIn(true);
    setIsLoginModalOpen(false);
    setIsBrandAssetsViewActive(false); // Switch off brand assets view on admin login
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
    setCurrentAdminProfile(null);
    setActiveRequestId(null);
    setIsBrandAssetsViewActive(false); // Return to standard submission page
  };

  const handleViewRequestFromToast = (requestId: string) => {
    setActiveRequestId(requestId);
  };

  const copyContactEmail = (emailStr: string) => {
    navigator.clipboard.writeText(emailStr);
    setCopiedEmail(emailStr);
    setTimeout(() => setCopiedEmail(null), 2500);
  };

  const downloadCompanyAssets = (company: CompanyBrand) => {
    const fileContent = `BRAND ASSETS & GUIDELINES: ${company.name.toUpperCase()}
=========================================================
Generated on: ${new Date().toLocaleDateString()}
Status: Active & Approved

LOGO DETAILS:
${company.logoContent}

GUIDELINES & REQUISITIONS:
${company.guidelines}

---------------------------------------------------------
For creative assistance, contact senior visualisers via Priority Support.
`;
    const blob = new Blob([fileContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${company.name.toLowerCase().replace(/\s+/g, "_")}_brand_guidelines.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans antialiased relative transition-colors duration-300 ${
      isDark 
        ? "bg-[#04020a] text-slate-100 selection:bg-purple-500/20 selection:text-purple-300" 
        : "bg-[#f5f3fa] text-[#1e1b29] selection:bg-purple-500/20 selection:text-purple-700"
    }`}>
      
      {/* Dynamic continuous-motion particle movements background covering full page */}
      {!isAdminLoggedIn && <ParticleSphere3D />}

      {/* Decorative premium radial glow */}
      <div className={`absolute inset-0 bg-radial-at-t pointer-events-none h-[600px] transition-opacity duration-300 ${
        isDark ? "from-purple-500/5 via-transparent to-transparent" : "from-purple-500/3 via-transparent to-transparent"
      }`} />

      {/* STICKY HEADER */}
      <header className={`sticky top-0 z-30 backdrop-blur-md border-b transition-colors duration-300 ${
        isDark ? "bg-[#06040d]/90 border-purple-950/30" : "bg-[#ffffff]/85 border-purple-100/70"
      } px-6 py-4`}>
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo written in Poppins */}
          <Logo theme={theme} />

          {/* Header Actions - Theme Switcher & Brand Assets Portal Link */}
          <div className="flex items-center gap-3">
            
            {/* BRAND ASSETS PORTAL PAGE LINK */}
            <button
              onClick={() => {
                setIsBrandAssetsViewActive(true);
                setIsAdminLoggedIn(false); // Switch out of admin view if active
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                isDark 
                  ? "text-slate-300 bg-[#0e091a] hover:bg-[#160e28] border-purple-950/40 hover:text-white" 
                  : "text-[#322354] bg-white hover:bg-purple-50 border-purple-100 hover:text-purple-950"
              }`}
              title="Open the corporate brand assets portal"
            >
              <BookOpen size={13} className="text-purple-500" />
              <span>Brand Assets</span>
            </button>

            {/* LIGHT/DARK THEME TOGGLE ICON */}
            <button
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                isDark
                  ? "bg-[#0e091a] border-purple-950/40 text-purple-400 hover:text-purple-300 hover:bg-[#160e28]"
                  : "bg-white border-purple-100 text-purple-700 hover:bg-purple-50/50"
              }`}
              title={`Switch to ${isDark ? "light" : "dark"} mode`}
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            {/* HELP / CONTACT DESIGN TEAM BUTTON */}
            <button
              onClick={() => setIsHelpModalOpen(true)}
              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                isDark
                  ? "bg-[#0e091a] border-purple-950/40 text-purple-400 hover:text-purple-300 hover:bg-[#160e28]"
                  : "bg-white border-purple-100 text-purple-700 hover:bg-purple-50/50"
              }`}
              title="Connect with Design Team"
            >
              <HelpCircle size={14} />
            </button>

            {isAdminLoggedIn && (
              <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-[10px] text-purple-400 font-bold tracking-wider uppercase animate-pulse">
                Admin
              </span>
            )}
          </div>
        </div>
      </header>

      {/* MAIN PORTAL AREA */}
      <main className="flex-1 px-4 py-10 md:py-16 relative z-10">
        <AnimatePresence mode="wait">
          {isAdminLoggedIn && currentAdminProfile ? (
            
            /* VIEW 1: ADMIN CONTROL CONSOLE */
            <motion.div
              key="admin-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <div className="w-full max-w-7xl mx-auto flex px-4">
                <button
                  onClick={handleLogout}
                  className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    isDark ? "text-slate-400 hover:text-purple-400" : "text-[#5d5674] hover:text-purple-700"
                  }`}
                >
                  <ArrowLeft size={14} />
                  Return to Client Portal
                </button>
              </div>

              <AdminDashboard
                currentProfile={currentAdminProfile}
                onLogout={handleLogout}
                requests={requests}
                notifications={notifications}
                onUpdateRequest={handleUpdateRequest}
                onMarkNotificationsRead={handleMarkNotificationsRead}
                onViewRequest={handleViewRequestFromToast}
                activeRequestId={activeRequestId}
                setActiveRequestId={setActiveRequestId}
                onRefreshAll={fetchData}
                theme={theme}
              />
            </motion.div>
          ) : (
            
            /* VIEW 2: CLIENT REQUEST PORTAL or BRAND ASSETS PORTAL */
            <motion.div
              key={isBrandAssetsViewActive ? "brand-assets" : "client-view"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              {isBrandAssetsViewActive ? (
                <BrandAssetsPortal 
                  companies={companies} 
                  onBack={() => setIsBrandAssetsViewActive(false)} 
                  theme={theme} 
                />
              ) : (
                <RequestForm onSubmitSuccess={handleRequestSubmitSuccess} theme={theme} />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* MINIMALIST LUXURY FOOTER */}
      <footer className={`border-t transition-colors duration-300 ${
        isDark ? "border-purple-950/20 bg-[#050309]/60" : "border-purple-100/50 bg-[#faf9fe]/60"
      } py-8 px-6 text-center text-xs text-slate-500 mt-auto`}>
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-3 select-none group">
            {/* Highly subtle administrative trigger - hidden, appears on hover, requires double click to open */}
            <button
              onDoubleClick={() => setIsLoginModalOpen(true)}
              className={`p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 cursor-pointer ${
                isDark ? "text-slate-600 hover:text-purple-400 hover:bg-[#120a22]" : "text-[#7c7198] hover:text-purple-700 hover:bg-purple-100/30"
              }`}
              title="Double click to open admin console"
              id="admin-login-lock-btn"
            >
              <Lock size={12} />
            </button>
            <div className="flex items-center gap-1.5 font-light text-slate-500">
              <span className={`font-serif italic ${isDark ? "text-slate-400" : "text-purple-950"}`}>Marketing Connect</span>
              <span>&copy; {new Date().getFullYear()}</span>
            </div>
          </div>

          {/* DLI Creative Office and Priority Support texts removed from footer */}
          <div className="text-[10px] tracking-wider uppercase font-bold text-slate-600" />
        </div>
      </footer>

      {/* ADMIN LOGIN DIALOG */}
      <AdminLogin
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
        theme={theme}
      />

      {/* REAL-TIME SLIDE-IN SYSTEM ALERTS */}
      <NotificationToast
        notification={toastNotification}
        onClose={() => setToastNotification(null)}
        onViewRequest={handleViewRequestFromToast}
      />

      {/* DYNAMIC COMPANY GUIDELINE & ASSETS DETAILS MODAL */}
      <AnimatePresence>
        {selectedCompanyGuideline && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="absolute inset-0" onClick={() => setSelectedCompanyGuideline(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`relative w-full max-w-2xl border rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 z-10 flex flex-col max-h-[85vh] ${
                isDark ? "bg-[#0c0817] border-purple-950/40 text-slate-100" : "bg-white border-purple-100 text-[#1e1b29]"
              }`}
            >
              <div className="h-1 w-full bg-purple-600 absolute top-0 left-0" />
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className={`text-2xl font-light font-serif ${isDark ? "text-slate-100" : "text-[#1e1b29]"}`}>{selectedCompanyGuideline.name}</h3>
                  <p className={`text-[10px] uppercase tracking-wider mt-0.5 ${isDark ? "text-slate-500" : "text-[#7c7198]"}`}>Official Brand Assets & Guideline Repository</p>
                </div>
                <button
                  onClick={() => setSelectedCompanyGuideline(null)}
                  className={`p-1.5 rounded-full transition-all cursor-pointer ${
                    isDark ? "text-slate-400 hover:text-purple-400 hover:bg-slate-800/40" : "text-[#5d5674] hover:text-purple-600 hover:bg-purple-100/50"
                  }`}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable Modal Content */}
              <div className="flex-1 overflow-y-auto space-y-6 pr-2 py-2">
                
                {/* Brand Logo Presentation */}
                <div className={`border rounded-xl p-5 ${isDark ? "bg-[#140e24] border-purple-950/30" : "bg-purple-50/30 border-purple-100"}`}>
                  <h4 className={`text-[10px] font-bold uppercase tracking-wider mb-2 ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>Registered Logo / Brand Asset</h4>
                  <div className={`rounded-lg p-6 flex items-center justify-center min-h-[120px] shadow-sm border ${
                    isDark ? "bg-black border-purple-950/50 text-purple-400" : "bg-white border-purple-100 text-purple-600"
                  }`}>
                    {selectedCompanyGuideline.logoContent.trim().startsWith("<svg") ? (
                      <div 
                        className="w-full max-w-[200px] flex items-center justify-center text-current"
                        dangerouslySetInnerHTML={{ __html: selectedCompanyGuideline.logoContent }}
                      />
                    ) : (
                      <span className={`text-sm font-semibold tracking-wide ${isDark ? "text-slate-100" : "text-purple-950"}`}>
                        {selectedCompanyGuideline.logoContent}
                      </span>
                    )}
                  </div>
                </div>

                {/* Brand Guidelines Text Details */}
                <div className={`border rounded-xl p-5 text-left ${isDark ? "bg-[#140e24] border-purple-950/30" : "bg-purple-50/30 border-purple-100"}`}>
                  <h4 className={`text-[10px] font-bold uppercase tracking-wider mb-2 ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>Typography, Palette & Guidelines</h4>
                  <div className={`rounded-lg p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap max-h-[220px] overflow-y-auto border ${
                    isDark ? "bg-black border-purple-950/50 text-slate-300" : "bg-white border-purple-100 text-[#322354]"
                  }`}>
                    {selectedCompanyGuideline.guidelines}
                  </div>
                </div>
              </div>

              {/* Download Footer */}
              <div className={`mt-6 pt-4 border-t flex items-center justify-end gap-3 shrink-0 ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>
                <button
                  onClick={() => downloadCompanyAssets(selectedCompanyGuideline)}
                  className="inline-flex items-center gap-1.5 px-4.5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md shadow-purple-500/10 hover:shadow-purple-500/20"
                >
                  <Download size={13} />
                  <span>Download Brand Package</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. HELP / CONTACT DESIGN TEAM MODAL */}
      <AnimatePresence>
        {isHelpModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <div className="absolute inset-0" onClick={() => setIsHelpModalOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`relative w-full max-w-md border rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 z-10 text-left ${
                isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950"
              }`}
            >
              <div className="h-1 w-full bg-purple-600 absolute top-0 left-0" />
              <div className="flex items-center justify-between mb-4">
                <h3 className={`text-xl font-bold font-sans ${isDark ? "text-slate-100" : "text-[#1e1b29]"}`}>Connect with Design Team</h3>
                <button
                  type="button"
                  onClick={() => setIsHelpModalOpen(false)}
                  className={`p-1 rounded-full text-slate-500 hover:text-slate-300 hover:${isDark ? "bg-[#0c071b]" : "bg-white"} cursor-pointer text-lg leading-none`}
                >
                  &times;
                </button>
              </div>

              <div className="space-y-4 py-2">
                <p className={`text-xs leading-relaxed font-normal ${isDark ? "text-slate-300" : "text-[#5d5674]"}`}>
                  Need direct creative assistance or want to touch base on high-priority briefs?
                </p>

                <div className="space-y-4">
                  {/* Nabeel Contact */}
                  <div className={`p-4 rounded-xl border flex items-start gap-3.5 ${isDark ? "bg-[#0c071b] border-purple-950/20" : "bg-white border-purple-100 shadow-sm"}`}>
                    <div className="w-9 h-9 rounded-full bg-purple-500/10 text-purple-400 font-bold text-xs flex items-center justify-center shrink-0 border border-purple-500/20">
                      N
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className={`text-sm font-semibold ${isDark ? "text-slate-100" : "text-[#1e1b29]"}`}>Nabeel</h4>
                      <p className="text-[11px] text-slate-500 font-medium">Senior Creative Visualiser</p>
                      <a href="mailto:nabeelahammed@dli.ae" className="text-xs text-purple-500 hover:underline block mt-1 font-mono break-all font-medium">
                        nabeelahammed@dli.ae
                      </a>
                    </div>
                  </div>

                  {/* Muhammed Shahin Contact */}
                  <div className={`p-4 rounded-xl border flex items-start gap-3.5 ${isDark ? "bg-[#0c071b] border-purple-950/20" : "bg-white border-purple-100 shadow-sm"}`}>
                    <div className="w-9 h-9 rounded-full bg-purple-500/10 text-purple-400 font-bold text-xs flex items-center justify-center shrink-0 border border-purple-500/20">
                      MS
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className={`text-sm font-semibold ${isDark ? "text-slate-100" : "text-[#1e1b29]"}`}>Muhammed Shahin</h4>
                      <p className="text-[11px] text-slate-500 font-medium">Graphic Designer</p>
                      <a href="mailto:muhammedshahin@dli.ae" className="text-xs text-purple-500 hover:underline block mt-1 font-mono break-all font-medium">
                        muhammedshahin@dli.ae
                      </a>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsHelpModalOpen(false)}
                  className="w-full py-2.5 mt-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold uppercase tracking-widest rounded-xl cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
