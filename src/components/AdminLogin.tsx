import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lock, ArrowRight, Eye, EyeOff, X, AlertCircle } from "lucide-react";
import { AdminProfile } from "../types";

interface AdminLoginProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (profile: AdminProfile) => void;
  theme?: "dark" | "light";
}

interface AdminUser {
  profile: string;
  name: string;
  avatar: string;
  password?: string;
}

export default function AdminLogin({ isOpen, onClose, onLoginSuccess, theme = "dark" }: AdminLoginProps) {
  const [step, setStep] = useState<"welcome" | "profiles">("welcome");
  const [selectedProfile, setSelectedProfile] = useState<AdminUser | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [adminsList, setAdminsList] = useState<AdminUser[]>([]);

  const isDark = theme === "dark";

  // Fetch admin profiles from backend
  const fetchAdmins = () => {
    fetch("/api/admins")
      .then((res) => res.json())
      .then((res) => {
        if (res.success && res.data) {
          setAdminsList(res.data);
        }
      })
      .catch((err) => console.error("Failed to load admin profiles:", err));
  };

  useEffect(() => {
    if (isOpen) {
      fetchAdmins();
    }
  }, [isOpen]);

  const handleEnterClick = () => {
    setStep("profiles");
  };

  const handleProfileSelect = (admin: AdminUser) => {
    setSelectedProfile(admin);
    setError(null);
    onLoginSuccess(admin.profile);
    resetForm();
  };

  const resetForm = () => {
    setStep("welcome");
    setSelectedProfile(null);
    setError(null);
  };

  const handleBack = () => {
    if (step === "profiles") {
      setStep("welcome");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      {/* Background click handler */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={`relative w-full max-w-md border rounded-2xl shadow-2xl overflow-hidden z-10 ${
          isDark ? "bg-[#0c0816] border-purple-950/40" : "bg-white border-purple-100"
        }`}
      >
        {/* Header decoration */}
        <div className="h-1.5 w-full bg-purple-600" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 p-1.5 rounded-full transition-all cursor-pointer ${
            isDark ? "text-slate-400 hover:text-purple-400 hover:bg-slate-800/40" : "text-[#5d5674] hover:text-purple-600 hover:bg-purple-100/50"
          }`}
        >
          <X size={18} />
        </button>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {/* STEP 1: Welcome - "Please login" & "Enter" */}
            {step === "welcome" && (
              <motion.div
                key="welcome"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="flex flex-col items-center text-center py-6"
              >
                <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-5 border ${
                  isDark ? "bg-purple-500/10 border-purple-500/30 text-purple-400" : "bg-purple-50 border-purple-100 text-purple-600"
                }`}>
                  <Lock size={24} strokeWidth={1.5} />
                </div>
                
                <h3 className={`text-3xl font-light tracking-wide mb-2 font-serif ${isDark ? "text-slate-100" : "text-[#1e1b29]"}`}>
                  Access Portal
                </h3>
                <p className={`text-[10px] tracking-wider uppercase mb-8 ${isDark ? "text-slate-400" : "text-[#7c7198]"}`}>
                  Authorized Operators Only
                </p>

                <button
                  onClick={handleEnterClick}
                  className={`group flex items-center justify-center gap-2 px-8 py-3 text-xs font-bold tracking-widest uppercase rounded-full transition-all duration-300 shadow-lg cursor-pointer ${
                    isDark 
                      ? "bg-purple-600 hover:bg-purple-500 text-white shadow-purple-500/20" 
                      : "bg-purple-600 hover:bg-purple-700 text-white shadow-purple-500/25"
                  }`}
                >
                  Enter
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            )}

            {/* STEP 2: Profile Selection */}
            {step === "profiles" && (
              <motion.div
                key="profiles"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="py-2"
              >
                <button
                  onClick={handleBack}
                  className={`text-xs mb-6 flex items-center gap-1 transition-all cursor-pointer font-medium ${
                    isDark ? "text-slate-400 hover:text-purple-400" : "text-[#5d5674] hover:text-purple-700"
                  }`}
                >
                  &larr; Back
                </button>

                <h3 className={`text-2xl font-light tracking-wide mb-1 font-serif text-center ${isDark ? "text-slate-100" : "text-[#1e1b29]"}`}>
                  Hello!
                </h3>
                <p className={`text-xs text-center mb-8 ${isDark ? "text-slate-400" : "text-[#7c7198]"}`}>
                  Select your profile credentials
                </p>

                <div className="grid grid-cols-2 gap-4 max-h-[280px] overflow-y-auto p-1 custom-scrollbar">
                  {adminsList.map((admin) => (
                    <button
                      key={admin.profile}
                      onClick={() => handleProfileSelect(admin)}
                      className={`group flex flex-col items-center p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                        isDark 
                          ? "border-purple-950/30 bg-[#120a22]/55 hover:bg-[#180f2d] hover:border-purple-500/40" 
                          : "border-purple-100 bg-[#fbfafd] hover:bg-purple-50/50 hover:border-purple-300"
                      }`}
                    >
                      <div className={`w-14 h-14 rounded-full text-lg font-bold flex items-center justify-center mb-2.5 transition-all duration-300 uppercase shadow-md ${
                        isDark 
                          ? "bg-black border-purple-950 text-slate-300 group-hover:bg-purple-600 group-hover:text-white" 
                          : "bg-white border-purple-200 text-purple-950 group-hover:bg-purple-600 group-hover:text-white"
                      }`}>
                        {admin.avatar.substring(0, 2)}
                      </div>
                      <span className={`text-sm font-semibold truncate max-w-full ${isDark ? "text-slate-200" : "text-[#1e1b29]"}`}>
                        {admin.name}
                      </span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
