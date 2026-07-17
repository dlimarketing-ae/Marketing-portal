import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  Download, 
  Eye, 
  FileText, 
  Search, 
  Building2, 
  ExternalLink,
  ChevronRight,
  BookOpen,
  FolderArchive
} from "lucide-react";
import { CompanyBrand } from "../types";

interface BrandAssetsPortalProps {
  companies: CompanyBrand[];
  onBack: () => void;
  theme?: "dark" | "light";
}

export default function BrandAssetsPortal({ companies, onBack, theme = "dark" }: BrandAssetsPortalProps) {
  const isDark = theme === "dark";
  const [searchTerm, setSearchTerm] = useState("");
  const [viewingGuidelines, setViewingGuidelines] = useState<CompanyBrand | null>(null);

  // Search filter
  const filteredCompanies = companies.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.guidelines.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Download helper for Base64 files
  const handleDownload = (base64Content: string | undefined, fileName: string, defaultType: string) => {
    if (!base64Content) {
      // Generate a mock binary file if none uploaded yet
      const dummyText = `Connect Brand Asset: ${fileName}\n\nThis is a placeholder for the requested corporate resource.`;
      const blob = new Blob([dummyText], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName.replace(/\.(zip|pdf)$/i, ".txt");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      return;
    }

    try {
      const link = document.createElement("a");
      link.href = base64Content.startsWith("data:") 
        ? base64Content 
        : `data:${defaultType};base64,${base64Content}`;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error("Download failed:", err);
    }
  };

  return (
    <div className={`min-h-screen relative overflow-hidden flex flex-col items-center justify-start p-6 md:p-12 w-full transition-colors duration-500 ${
      isDark ? "bg-[#070514] text-slate-100" : "bg-slate-50 text-slate-900"
    }`}>
      
      {/* Decorative ambient blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />

      {/* Main Container */}
      <div className="w-full max-w-5xl z-10 flex flex-col space-y-8">
        
        {/* Back and Header row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 text-left">
            <button
              onClick={onBack}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all mb-2 cursor-pointer ${
                isDark 
                  ? "bg-purple-950/20 border border-purple-900/30 text-purple-400 hover:bg-purple-950/35" 
                  : "bg-white border border-purple-100 text-[#5d5674] hover:bg-purple-50 shadow-xs"
              }`}
            >
              <ArrowLeft size={13} />
              <span>Back to Submission Form</span>
            </button>
            <h1 className={`text-3.5xl font-light font-serif tracking-tight ${isDark ? "text-white" : "text-purple-950"}`}>
              Brand Assets Portal
            </h1>
            <p className="text-xs text-slate-500 uppercase tracking-wider">
              Browse guidelines, download vector marks, and check corporate identifiers.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80 shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
            <input
              type="text"
              placeholder="Search companies or assets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-9.5 pr-4 py-2.5 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-purple-500 border ${
                isDark 
                  ? "bg-[#110d29]/80 border-purple-950/40 text-slate-200 placeholder:text-slate-600" 
                  : "bg-white border-purple-100 text-[#5d5674] placeholder:text-slate-400"
              }`}
            />
          </div>
        </div>

        {/* Assets Bento Grid */}
        {filteredCompanies.length === 0 ? (
          <div className={`p-16 rounded-3xl text-center border ${
            isDark ? "bg-[#0b081d]/50 border-purple-950/20" : "bg-white border-purple-100"
          }`}>
            <Building2 className="mx-auto text-slate-600 mb-3" size={32} />
            <p className="text-sm font-semibold text-slate-500">No company assets match your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredCompanies.map((company, index) => (
              <motion.div
                key={company.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`rounded-3xl border overflow-hidden flex flex-col justify-between p-6 transition-all duration-300 group hover:shadow-lg ${
                  isDark 
                    ? "bg-[#0c081c]/70 border-purple-950/30 hover:border-purple-500/20" 
                    : "bg-white border-purple-100/80 shadow-xs"
                }`}
              >
                {/* Header info */}
                <div className="flex items-center justify-between gap-4 border-b border-purple-950/10 pb-4">
                  <div className="text-left">
                    <h3 className={`text-lg font-bold tracking-tight ${isDark ? "text-white" : "text-purple-950"}`}>
                      {company.name}
                    </h3>
                    <span className="text-[9px] uppercase tracking-widest text-purple-500 font-extrabold font-mono">
                      Asset Pack ID: {company.id}
                    </span>
                  </div>
                  
                  {/* Vector Logo Badge */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center p-1.5 ${
                    isDark ? "bg-purple-950/10 border border-purple-900/30" : "bg-purple-50 border border-purple-100"
                  }`}>
                    {company.logoContent.trim().startsWith("<svg") ? (
                      <div className="w-full h-full text-purple-500" dangerouslySetInnerHTML={{ __html: company.logoContent }} />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-extrabold text-[#5d5674] text-xs">
                        {company.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                </div>

                {/* Subtitle / Typography info */}
                <div className="py-4.5 text-left flex-1">
                  <p className={`text-[11px] leading-relaxed line-clamp-3 font-mono whitespace-pre-wrap ${
                    isDark ? "text-slate-400" : "text-slate-600"
                  }`}>
                    {company.guidelines}
                  </p>
                </div>

                {/* Action grid (2 separate sections: Logos and Guidelines) */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-purple-950/10">
                  
                  {/* Section 1: Logo pack downloader */}
                  <div className="space-y-2 text-left">
                    <span className={`text-[9px] font-extrabold uppercase tracking-widest block ${
                      isDark ? "text-slate-500" : "text-slate-400"
                    }`}>
                      1. Brand Logos
                    </span>
                    <button
                      onClick={() => handleDownload(
                        company.logoZipContent, 
                        company.logoZipName || `${company.name.replace(/\s+/g, "_")}_Logos.zip`,
                        "application/zip"
                      )}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-purple-600 hover:bg-purple-700 active:scale-98 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
                    >
                      <Download size={13} />
                      <span>Download ZIP</span>
                    </button>
                    {company.logoZipName && (
                      <span className="text-[9px] text-slate-500 block truncate font-mono max-w-full">
                        {company.logoZipName}
                      </span>
                    )}
                  </div>

                  {/* Section 2: PDF guidelines / viewer */}
                  <div className="space-y-2 text-left">
                    <span className={`text-[9px] font-extrabold uppercase tracking-widest block ${
                      isDark ? "text-slate-500" : "text-slate-400"
                    }`}>
                      2. Brand Guidelines
                    </span>
                    <div className="flex gap-2">
                      {/* View button */}
                      <button
                        onClick={() => setViewingGuidelines(company)}
                        className={`flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-2.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                          isDark 
                            ? "bg-purple-950/10 border-purple-900/40 text-purple-400 hover:bg-[#1c143a]" 
                            : "bg-[#fcfbfc] border-purple-100 text-purple-700 hover:bg-purple-50"
                        }`}
                        title="View Guidelines document inline"
                      >
                        <Eye size={13} />
                        <span>View</span>
                      </button>

                      {/* PDF download button */}
                      <button
                        onClick={() => handleDownload(
                          company.guidelinesPdfContent, 
                          company.guidelinesPdfName || `${company.name.replace(/\s+/g, "_")}_Guidelines.pdf`,
                          "application/pdf"
                        )}
                        className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                          isDark 
                            ? "bg-purple-950/15 border-purple-900/40 text-purple-400 hover:text-white hover:bg-purple-600 hover:border-purple-500" 
                            : "bg-purple-50 border-purple-100 text-purple-700 hover:bg-purple-600 hover:text-white"
                        }`}
                        title="Download PDF guidelines file"
                      >
                        <Download size={13} />
                      </button>
                    </div>
                    {company.guidelinesPdfName && (
                      <span className="text-[9px] text-slate-500 block truncate font-mono max-w-full">
                        {company.guidelinesPdfName}
                      </span>
                    )}
                  </div>

                </div>

              </motion.div>
            ))}
          </div>
        )}

      </div>

      {/* Inline guidelines viewing modal */}
      <AnimatePresence>
        {viewingGuidelines && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
            <div className="absolute inset-0" onClick={() => setViewingGuidelines(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`relative w-full max-w-xl border rounded-2xl shadow-2xl overflow-hidden p-6 md:p-8 z-10 text-left flex flex-col max-h-[85vh] ${
                isDark ? "bg-[#110d24] border-purple-950/60 text-slate-200" : "bg-white border-slate-200 text-slate-800"
              }`}
            >
              <div className="h-1.5 w-full bg-purple-600 absolute top-0 left-0" />
              
              <div className="flex items-center justify-between mb-4 shrink-0">
                <div>
                  <h3 className={`text-xl font-bold tracking-tight ${isDark ? "text-white" : "text-purple-950"}`}>
                    {viewingGuidelines.name}
                  </h3>
                  <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block">Style Guideline Document</span>
                </div>
                <button
                  onClick={() => setViewingGuidelines(null)}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-100 hover:bg-slate-50/10 cursor-pointer font-bold text-lg leading-none"
                >
                  &times;
                </button>
              </div>

              {/* Guidelines text viewer */}
              <div className={`flex-1 overflow-y-auto rounded-xl p-5 border font-mono text-xs whitespace-pre-wrap leading-relaxed ${
                isDark ? "bg-[#0b0819] border-purple-950/50 text-slate-300" : "bg-slate-50 border-slate-100 text-slate-700"
              }`}>
                {viewingGuidelines.guidelines}
              </div>

              {/* Modal actions */}
              <div className="flex justify-end gap-3 pt-5 shrink-0">
                <button
                  onClick={() => setViewingGuidelines(null)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                    isDark ? "bg-purple-950/20 text-purple-400 hover:bg-[#1a1435]" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  Close Viewer
                </button>
                <button
                  onClick={() => {
                    handleDownload(
                      viewingGuidelines.guidelinesPdfContent, 
                      viewingGuidelines.guidelinesPdfName || `${viewingGuidelines.name.replace(/\s+/g, "_")}_Guidelines.pdf`,
                      "application/pdf"
                    );
                  }}
                  className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-sm cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Download size={13} />
                  <span>Download PDF Document</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
