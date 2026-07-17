import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Upload, FileText, X, Check, Mail, User, Briefcase, FileSignature, Layers, Loader2, Building2, ChevronRight, Sparkles, Copy, Undo2 } from "lucide-react";
import { AttachedFile } from "../types";
import ParticleSphere3D from "./ParticleSphere3D";

interface RequestFormProps {
  onSubmitSuccess: (requestId: string) => void;
  theme?: "dark" | "light";
}

export default function RequestForm({ onSubmitSuccess, theme = "dark" }: RequestFormProps) {
  // Navigation State: landing -> form
  const [showForm, setShowForm] = useState(false);

  // Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState(""); 
  const [department, setDepartment] = useState("");
  const [position, setPosition] = useState("");
  const [type, setType] = useState("");
  const [details, setDetails] = useState("");
  const [files, setFiles] = useState<AttachedFile[]>([]);
  const [priority, setPriority] = useState(false);
  const [priorityComment, setPriorityComment] = useState("");
  const [deadline, setDeadline] = useState("");
  
  // UI & Processing States
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessingFiles, setIsProcessingFiles] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  // Copied State
  const [copiedId, setCopiedId] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const isDark = theme === "dark";

  // Convert raw File to Base64 AttachedFile
  const processFile = (file: File): Promise<AttachedFile> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        resolve({
          name: file.name,
          type: file.type,
          size: file.size,
          content: reader.result as string
        });
      };
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(file);
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setIsProcessingFiles(true);
      const fileList = Array.from(e.target.files);
      try {
        const processed = await Promise.all(fileList.map(processFile));
        setFiles((prev) => [...prev, ...processed]);
      } catch (err) {
        setFormError("Error processing uploaded files. Please try again.");
      } finally {
        setIsProcessingFiles(false);
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setIsProcessingFiles(true);
      const fileList = Array.from(e.dataTransfer.files);
      try {
        const processed = await Promise.all(fileList.map(processFile));
        setFiles((prev) => [...prev, ...processed]);
      } catch (err) {
        setFormError("Error processing dropped files. Please try again.");
      } finally {
        setIsProcessingFiles(false);
      }
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setIsSubmitting(true);

    if (!name || !email || !companyName || !department || !position || !type || !details) {
      setFormError("Please fill out all required fields, including Company Name.");
      setIsSubmitting(false);
      return;
    }

    if (priority && !priorityComment.trim()) {
      setFormError("Priority comment is mandatory when request is marked as high priority.");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          companyName,
          department,
          position,
          type,
          details,
          files,
          priority,
          priorityComment,
          deadline
        })
      });

      const result = await response.json();
      if (result.success) {
        setSubmittedId(result.data.id);
        onSubmitSuccess(result.data.id);
      } else {
        setFormError(result.error || "Failed to submit request.");
      }
    } catch (err) {
      setFormError("A network error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setCompanyName("");
    setDepartment("");
    setPosition("");
    setType("");
    setDetails("");
    setFiles([]);
    setPriority(false);
    setPriorityComment("");
    setDeadline("");
    setSubmittedId(null);
    setFormError(null);
    setShowForm(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  // Human-readable file size format
  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 relative min-h-[65vh] flex items-center justify-center">
      <AnimatePresence mode="wait">
        
        {/* SUCCESS STATE - THANK YOU */}
        {submittedId ? (
          <motion.div
            key="success-screen"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className={`w-full max-w-3xl border rounded-3xl p-8 md:p-14 text-center flex flex-col items-center relative overflow-hidden backdrop-blur-xl shadow-2xl ${
              isDark 
                ? "bg-black/70 border-purple-950/40 text-slate-100" 
                : "bg-white/85 border-purple-100 text-[#1e1b29]"
            }`}
          >

            <div className="relative z-10 space-y-6">
              {/* Glowing success ring */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 180, damping: 15 }}
                className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 mx-auto animate-pulse border ${
                  isDark 
                    ? "bg-purple-500/10 border-purple-500/30 text-purple-400 shadow-[0_0_40px_rgba(168,85,247,0.2)]" 
                    : "bg-purple-100 border-purple-200 text-purple-600 shadow-[0_0_40px_rgba(124,58,237,0.15)]"
                }`}
              >
                <Check size={40} strokeWidth={2.5} />
              </motion.div>

              <div className="space-y-2">
                <h3 className="text-3xl md:text-4xl font-light tracking-tight font-sans">
                  Work Request <span className="text-purple-500 font-serif italic">Injected</span>
                </h3>
                <p className={`text-sm max-w-lg mx-auto leading-relaxed font-light ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>
                  Thank you! Your creative and design requisition has been logged. Our design specialists and administrators are reviewing the collateral.
                </p>
              </div>



              <div className="pt-4">
                <button
                  onClick={resetForm}
                  className={`px-8 py-3.5 font-bold text-xs tracking-widest uppercase rounded-xl transition-all duration-300 cursor-pointer shadow-md ${
                    isDark
                      ? "bg-purple-600 hover:bg-purple-500 text-white shadow-purple-500/20 hover:shadow-[0_0_25px_rgba(168,85,247,0.4)]"
                      : "bg-purple-600 hover:bg-purple-700 text-white shadow-purple-500/25 hover:shadow-[0_0_25px_rgba(124,58,237,0.3)]"
                  }`}
                >
                  Return to Portal
                </button>
              </div>
            </div>
          </motion.div>
        ) : !showForm ? (
          
          /* STEP 1: LANDING VIEW - SPECTACULAR INTERACTIVE OVERLAY */
          <motion.div
            key="landing-page"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className={`w-full min-h-[460px] flex flex-col items-center justify-center text-center relative overflow-hidden p-6 rounded-3xl border transition-all duration-300 ${
              isDark 
                ? "bg-[#04020a]/40 border-purple-950/30" 
                : "bg-white/70 border-purple-100 shadow-[0_15px_40px_rgba(124,58,237,0.04)]"
            }`}
          >

            {/* Fluted Glass Effect Overlay */}
            <div 
              className="absolute inset-0 pointer-events-none z-0" 
              style={{
                backgroundImage: isDark
                  ? "repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.012) 0px, rgba(255, 255, 255, 0.012) 1px, transparent 1px, transparent 5px)"
                  : "repeating-linear-gradient(90deg, rgba(0, 0, 0, 0.01) 0px, rgba(0, 0, 0, 0.01) 1px, transparent 1px, transparent 5px)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
              }}
            />

            <div className="relative z-10 max-w-3xl space-y-8 py-8 px-4">

              <div className="space-y-4">
                {/* Stunning Main Header in Poppins & Playfair italic */}
                <h1 className={`text-4xl sm:text-6xl font-light tracking-tight leading-[1.15] font-sans ${isDark ? "text-white" : "text-[#1e1b29]"}`}>
                  Elevate Your <br />
                  <span className={`text-transparent bg-clip-text bg-gradient-to-r font-serif italic ${
                    isDark ? "from-purple-400 to-fuchsia-400" : "from-purple-600 to-fuchsia-600"
                  }`}>
                    Creative Vision
                  </span>
                </h1>
              </div>

              {/* Action Submit Button */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => setShowForm(true)}
                  className={`px-8 py-4 font-bold text-xs uppercase tracking-widest rounded-xl transition-all duration-300 hover:scale-[1.03] active:scale-95 cursor-pointer flex items-center gap-2 shadow-lg ${
                    isDark
                      ? "bg-purple-600 hover:bg-purple-500 text-white shadow-purple-500/20 hover:shadow-[0_10px_35px_rgba(168,85,247,0.4)]"
                      : "bg-purple-600 hover:bg-purple-700 text-white shadow-purple-500/25 hover:shadow-[0_10px_35px_rgba(124,58,237,0.3)]"
                  }`}
                >
                  <span>Submit Request</span>
                  <ChevronRight size={14} className="stroke-[3]" />
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          
          /* STEP 2: FORM SUBMISSION VIEW */
          <motion.div
            key="form-page"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full flex flex-col gap-8 text-left"
          >
            {/* Sticky Back Button */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setShowForm(false)}
                className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer ${
                  isDark ? "text-purple-400 hover:text-purple-300" : "text-purple-700 hover:text-purple-800"
                }`}
              >
                <Undo2 size={13} />
                <span>Return to Overview</span>
              </button>
              <span className={`text-[10px] font-mono ${isDark ? "text-slate-500" : "text-[#7c7198]"}`}>STEP 02 &bull; WORKFLOW SPECIFICATION</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              {/* Form Guide Left Pane */}
              <div className="lg:col-span-4 py-2">
                <div className="space-y-4">
                  <h2 className={`text-2xl font-light tracking-tight leading-tight ${isDark ? "text-white" : "text-[#1e1b29]"}`}>
                    Submit Your <br />
                    <span className="text-purple-500 font-serif italic">Briefing Note</span>
                  </h2>
                  <p className={`text-xs leading-relaxed font-light ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>
                    Provide precise parameters, work specifications, and design expectations. Attached references will be ingested immediately for our administrators.
                  </p>
                </div>
              </div>

              {/* Central Ingest Form */}
              <div className="lg:col-span-8">
                <div className={`border rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden ${
                  isDark ? "bg-[#06040d]/90 border-purple-950/40" : "bg-white border-purple-100/80"
                }`}>
                  
                  {/* Subtle vector background glow */}
                  <div className={`absolute top-0 right-0 w-80 h-80 rounded-full blur-[100px] pointer-events-none ${
                    isDark ? "bg-purple-500/5" : "bg-purple-500/3"
                  }`} />

                  <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    
                    {/* User Profile Info Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      
                      {/* Name */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="name-input" className={`text-[9px] uppercase tracking-widest font-bold ml-1 flex items-center gap-1.5 ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>
                          <User size={11} className="text-purple-500" />
                          Your Name <span className="text-purple-500">*</span>
                        </label>
                        <input
                          id="name-input"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Johnathan Doe"
                          className={`rounded-xl px-4 py-3 text-xs focus:outline-none w-full transition-all border ${
                            isDark 
                              ? "bg-black border-purple-950/50 focus:border-purple-500 text-white placeholder:text-slate-700" 
                              : "bg-[#fbfafd] border-purple-100 focus:border-purple-600 text-[#1e1b29] placeholder:text-[#ab9fcc]"
                          }`}
                        />
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="email-input" className={`text-[9px] uppercase tracking-widest font-bold ml-1 flex items-center gap-1.5 ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>
                          <Mail size={11} className="text-purple-500" />
                          Work Email <span className="text-purple-500">*</span>
                        </label>
                        <input
                          id="email-input"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="j.doe@company.com"
                          className={`rounded-xl px-4 py-3 text-xs focus:outline-none w-full transition-all border ${
                            isDark 
                              ? "bg-black border-purple-950/50 focus:border-purple-500 text-white placeholder:text-slate-700" 
                              : "bg-[#fbfafd] border-purple-100 focus:border-purple-600 text-[#1e1b29] placeholder:text-[#ab9fcc]"
                          }`}
                        />
                      </div>

                      {/* Company Name */}
                      <div className="flex flex-col gap-1.5 sm:col-span-2">
                        <label htmlFor="company-input" className={`text-[9px] uppercase tracking-widest font-bold ml-1 flex items-center gap-1.5 ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>
                          <Building2 size={11} className="text-purple-500" />
                          Company Name <span className="text-purple-500">*</span>
                        </label>
                        <input
                          id="company-input"
                          type="text"
                          required
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="e.g. Acme FinTech, Nexus Global"
                          className={`rounded-xl px-4 py-3 text-xs focus:outline-none w-full transition-all font-medium border ${
                            isDark 
                              ? "bg-black border-purple-950/50 focus:border-purple-500 text-white placeholder:text-slate-700" 
                              : "bg-[#fbfafd] border-purple-100 focus:border-purple-600 text-[#1e1b29] placeholder:text-[#ab9fcc]"
                          }`}
                        />
                      </div>

                      {/* Department */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="dept-input" className={`text-[9px] uppercase tracking-widest font-bold ml-1 flex items-center gap-1.5 ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>
                          <Layers size={11} className="text-purple-500" />
                          Department <span className="text-purple-500">*</span>
                        </label>
                        <input
                          id="dept-input"
                          type="text"
                          required
                          value={department}
                          onChange={(e) => setDepartment(e.target.value)}
                          placeholder="e.g. Finance, Sales, Operations"
                          className={`rounded-xl px-4 py-3 text-xs focus:outline-none w-full transition-all border ${
                            isDark 
                              ? "bg-black border-purple-950/50 focus:border-purple-500 text-white placeholder:text-slate-700" 
                              : "bg-[#fbfafd] border-purple-100 focus:border-purple-600 text-[#1e1b29] placeholder:text-[#ab9fcc]"
                          }`}
                        />
                      </div>

                      {/* Scope of Work */}
                      <div className="flex flex-col gap-1.5">
                        <label className={`text-[9px] uppercase tracking-widest font-bold ml-1 flex items-center gap-1.5 ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>
                          <Briefcase size={11} className="text-purple-500" />
                          Scope of Work <span className="text-purple-500">*</span>
                        </label>
                        <div className={`grid grid-cols-2 gap-2 rounded-xl p-1.5 border ${
                            isDark ? "bg-black border-purple-950/50" : "bg-[#fbfafd] border-purple-100"
                        }`}>
                          <label className={`flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg cursor-pointer transition-colors ${
                            position === "Print" 
                              ? (isDark ? "bg-purple-600 text-white" : "bg-purple-600 text-white") 
                              : (isDark ? "text-slate-400 hover:text-slate-200" : "text-[#5d5674] hover:text-[#1e1b29]")
                          }`}>
                            <input 
                              type="radio" 
                              name="scope-of-work" 
                              value="Print"
                              checked={position === "Print"}
                              onChange={(e) => setPosition(e.target.value)}
                              className="hidden"
                            />
                            Print
                          </label>
                          <label className={`flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-lg cursor-pointer transition-colors ${
                            position === "Digital" 
                              ? (isDark ? "bg-purple-600 text-white" : "bg-purple-600 text-white") 
                              : (isDark ? "text-slate-400 hover:text-slate-200" : "text-[#5d5674] hover:text-[#1e1b29]")
                          }`}>
                            <input 
                              type="radio" 
                              name="scope-of-work" 
                              value="Digital"
                              checked={position === "Digital"}
                              onChange={(e) => setPosition(e.target.value)}
                              className="hidden"
                            />
                            Digital
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Work Type */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="type-input" className={`text-[9px] uppercase tracking-widest font-bold ml-1 flex items-center gap-1.5 ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>
                        <FileSignature size={11} className="text-purple-500" />
                        Type of Work <span className="text-purple-500">*</span>
                      </label>
                      <input
                        id="type-input"
                        type="text"
                        required
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        placeholder="e.g. Brochure, Landing Page, Billboard"
                        className={`rounded-xl px-4 py-3 text-xs focus:outline-none w-full transition-all border ${
                          isDark 
                            ? "bg-black border-purple-950/50 focus:border-purple-500 text-white placeholder:text-slate-700" 
                            : "bg-[#fbfafd] border-purple-100 focus:border-purple-600 text-[#1e1b29] placeholder:text-[#ab9fcc]"
                        }`}
                      />
                    </div>

                    {/* Details and Description */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="details-textarea" className={`text-[9px] uppercase tracking-widest font-bold ml-1 flex items-center gap-1.5 ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>
                        <FileText size={11} className="text-purple-500" />
                        Description & Details <span className="text-purple-500">*</span>
                      </label>
                      <textarea
                        id="details-textarea"
                        required
                        rows={4}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder="Please describe your requirements in detail..."
                        className={`rounded-xl px-4 py-3 text-xs focus:outline-none resize-none leading-relaxed w-full transition-all border ${
                          isDark 
                            ? "bg-black border-purple-950/50 focus:border-purple-500 text-white placeholder:text-slate-700" 
                            : "bg-[#fbfafd] border-purple-100 focus:border-purple-600 text-[#1e1b29] placeholder:text-[#ab9fcc]"
                        }`}
                      />
                    </div>

                    {/* Priority Box - Red Highlight */}
                    <div className={`p-4.5 border rounded-2xl space-y-3.5 ${
                      isDark ? "bg-[#0d091a] border-purple-950/60" : "bg-purple-50/40 border-purple-100/70"
                    }`}>
                      <div className="flex items-center gap-3">
                        <input
                          id="priority-checkbox"
                          type="checkbox"
                          checked={priority}
                          onChange={(e) => {
                            setPriority(e.target.checked);
                            if (!e.target.checked) setPriorityComment("");
                          }}
                          className={`h-4.5 w-4.5 rounded text-purple-600 focus:ring-0 cursor-pointer ${
                            isDark ? "bg-black border-purple-950/50" : "bg-white border-purple-200"
                          }`}
                        />
                        <label htmlFor="priority-checkbox" className={`text-[10px] font-bold uppercase tracking-wider cursor-pointer select-none flex items-center gap-2 ${
                          isDark ? "text-slate-300" : "text-[#322354]"
                        }`}>
                          <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
                          Mark as High Priority
                        </label>
                      </div>

                      {priority && (
                        <motion.div
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-3"
                        >
                          <div className="space-y-1.5">
                            <label htmlFor="deadline-input" className={`text-[9px] uppercase tracking-wider font-bold ml-1 block ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>
                              Requested Deadline
                            </label>
                            <input
                              id="deadline-input"
                              type="date"
                              value={deadline}
                              onChange={(e) => setDeadline(e.target.value)}
                              className={`rounded-xl px-3 py-2 text-xs focus:outline-none w-full transition-colors border ${
                                isDark 
                                  ? "bg-black border-purple-950/50 focus:border-red-500 text-white placeholder:text-slate-700" 
                                  : "bg-[#fbfafd] border-purple-100 focus:border-red-500 text-[#1e1b29] placeholder:text-[#ab9fcc]"
                              }`}
                            />
                          </div>
                          
                          <div className="space-y-1.5">
                            <label htmlFor="priority-comment-textarea" className={`text-[9px] uppercase tracking-wider font-bold ml-1 block ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>
                              Priority Justification Comment <span className="text-purple-500">*</span>
                            </label>
                            <textarea
                              id="priority-comment-textarea"
                              required={priority}
                              rows={2}
                              value={priorityComment}
                              onChange={(e) => setPriorityComment(e.target.value)}
                              placeholder="State reason why this request demands priority processing..."
                              className={`rounded-xl px-3 py-2 text-xs focus:outline-none resize-none leading-relaxed w-full transition-colors border ${
                                isDark 
                                  ? "bg-black border-purple-950/50 focus:border-red-500 text-white placeholder:text-slate-700" 
                                  : "bg-[#fbfafd] border-purple-100 focus:border-red-500 text-[#1e1b29] placeholder:text-[#ab9fcc]"
                              }`}
                            />
                          </div>
                        </motion.div>
                      )}
                    </div>

                    {/* File Upload zone */}
                    <div className="flex flex-col gap-1.5">
                      <label className={`text-[9px] uppercase tracking-widest font-bold ml-1 flex items-center gap-1.5 ${isDark ? "text-slate-400" : "text-[#5d5674]"}`}>
                        <Upload size={11} className="text-purple-500" />
                        Attach Visual Files
                      </label>

                      <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        onClick={triggerFileInput}
                        className={`border border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all ${
                          isDark ? "bg-black" : "bg-[#fbfafd]"
                        } ${
                          isDragging
                            ? "border-purple-500 bg-purple-500/5 scale-[0.99]"
                            : isDark
                              ? "border-purple-950/60 hover:border-purple-500/50"
                              : "border-purple-200 hover:border-purple-500/50"
                        }`}
                      >
                        <input
                          type="file"
                          multiple
                          ref={fileInputRef}
                          onChange={handleFileChange}
                          onClick={(e) => e.stopPropagation()} // Prevent infinite click bubbling loop!
                          className="hidden"
                        />

                        <div className="flex flex-col items-center gap-2">
                          {isProcessingFiles ? (
                            <Loader2 className="animate-spin text-purple-500" size={18} />
                          ) : (
                            <Upload size={18} className={isDragging ? "text-purple-500" : isDark ? "text-slate-600" : "text-[#9385b5]"} />
                          )}
                          <span className={`text-[11px] ${isDark ? "text-slate-400" : "text-[#625585]"}`}>
                            {isDragging ? "Drop your collateral here" : "Drag files here or click to browse (Max 50MB)"}
                          </span>
                        </div>
                      </div>

                      {/* File Items Grid */}
                      {files.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2"
                          onClick={(e) => e.stopPropagation()} // Do not trigger file dialog on card clicks!
                        >
                          {files.map((file, idx) => (
                            <div
                              key={idx}
                              className={`flex items-center justify-between p-2.5 border rounded-xl text-xs ${
                                isDark ? "bg-black border-purple-950/40 text-slate-300" : "bg-white border-purple-100 text-[#322354]"
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <FileText size={14} className="text-purple-500 shrink-0" />
                                <div className="min-w-0">
                                  <p className="font-semibold truncate text-[11px]">{file.name}</p>
                                  <p className={`text-[9px] ${isDark ? "text-slate-500" : "text-[#9385b5]"}`}>{formatSize(file.size)}</p>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation(); // Avoid triggering file select dialog!
                                  removeFile(idx);
                                }}
                                className={`p-1 rounded-full cursor-pointer transition-colors ${
                                  isDark ? "hover:bg-purple-950/30 text-slate-400 hover:text-red-400" : "hover:bg-purple-100 text-[#625585] hover:text-red-500"
                                }`}
                              >
                                <X size={12} />
                              </button>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </div>

                    {formError && (
                      <div className="p-3 bg-red-950/20 border border-red-900/30 rounded-xl text-xs text-red-400 flex items-center gap-2">
                        <X size={14} className="shrink-0" />
                        <span>{formError}</span>
                      </div>
                    )}

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting || isProcessingFiles}
                        className={`w-full font-bold py-4 rounded-xl text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                          isDark
                            ? "bg-purple-600 hover:bg-purple-500 text-white shadow-purple-500/20 hover:shadow-[0_0_25px_rgba(168,85,247,0.3)]"
                            : "bg-purple-600 hover:bg-purple-700 text-white shadow-purple-500/25 hover:shadow-[0_0_25px_rgba(124,58,237,0.25)]"
                        }`}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 size={13} className="animate-spin" />
                            <span>Inbound Workflow Registration...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles size={13} />
                            <span>Register Design Workload</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
