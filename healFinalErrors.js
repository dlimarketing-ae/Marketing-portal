import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let code = fs.readFileSync(filePath, "utf8");

console.log("Surgically healing specific compilation errors in AdminDashboard.tsx...");

// 1. Fix line 2617
code = code.replace(
  'className={`border ${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"} rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col min-h-[300px]">',
  'className={`border ${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"} rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col min-h-[300px]`}>'
);

// 2. Fix line 2674
code = code.replace(
  'className={`border ${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"} rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.3)] space-y-6">',
  'className={`border ${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"} rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.3)] space-y-6`}>'
);

// 3. Fix line 2744
code = code.replace(
  'className={`w-full py-3 ${isDark ? "bg-purple-600" : "bg-purple-600"} hover:${isDark ? "bg-purple-600" : "bg-purple-600"}/90 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md isDark ? "shadow-purple-500/10" : "shadow-purple-700/10`}}',
  'className={`w-full py-3 ${isDark ? "bg-purple-600 hover:bg-purple-700" : "bg-purple-600 hover:bg-purple-750"} text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md ${isDark ? "shadow-purple-500/10" : "shadow-purple-700/10"}`}'
);

// 4. Fix line 2752
code = code.replace(
  'className={`border ${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"}rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.3)] space-y-6`}',
  'className={`border ${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"} rounded-2xl p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.3)] space-y-6`}'
);

// 5. Fix line 2760 (missing closing JSX bracket >)
code = code.replace(
  'className={`p-3 ${isDark ? "bg-[#0c071b]" : "bg-white"} border ${isDark ? "border-purple-950/20" : "border-purple-100"} rounded-xl flex items-center justify-between`}',
  'className={`p-3 ${isDark ? "bg-[#0c071b]" : "bg-white"} border ${isDark ? "border-purple-950/20" : "border-purple-100"} rounded-xl flex items-center justify-between`}>'
);

// 6. Fix line 2762
code = code.replace(
  'className={`w-10 h-10 border font-bold text-xs rounded-full flex items-center justify-center uppercase isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-200" : "bg-white border-purple-200 text-purple-700`}}',
  'className={`w-10 h-10 border font-bold text-xs rounded-full flex items-center justify-center uppercase ${isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-200" : "bg-white border-purple-200 text-purple-700"}`}'
);

// 7. Fix line 2830
code = code.replace(
  'className={`px-6 py-2.5 ${isDark ? "bg-purple-600" : "bg-purple-600"} hover:${isDark ? "bg-purple-600" : "bg-purple-600"}/90 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md isDark ? "shadow-purple-500/10" : "shadow-purple-700/10`}}',
  'className={`px-6 py-2.5 ${isDark ? "bg-purple-600 hover:bg-purple-700" : "bg-purple-600 hover:bg-purple-750"} text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md ${isDark ? "shadow-purple-500/10" : "shadow-purple-700/10"}`}'
);

// 8. Fix line 2848
code = code.replace(
  'className={`w-full lg:w-1/3 rounded-2xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden shadow-xs animate-fadeIn border isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950`}}>',
  'className={`w-full lg:w-1/3 rounded-2xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden shadow-xs animate-fadeIn border ${isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950"}`}>'
);

// 9. Fix line 2859
code = code.replace(
  'className={`w-24 h-24 rounded-full border-4 ${isDark ? "border-[#140e2b] bg-[#0c071b]" : "border-purple-150 bg-white"} text-3xl font-bold flex items-center justify-center uppercase font-serif isDark ? "text-purple-300" : "text-purple-700`}}>',
  'className={`w-24 h-24 rounded-full border-4 ${isDark ? "border-[#140e2b] bg-[#0c071b]" : "border-purple-150 bg-white"} text-3xl font-bold flex items-center justify-center uppercase font-serif ${isDark ? "text-purple-300" : "text-purple-700"}`}>'
);

// 10. Fix line 2975
code = code.replace(
  'className={`px-6 py-2.5 ${isDark ? "bg-purple-600" : "bg-purple-600"} hover:${isDark ? "bg-purple-600" : "bg-purple-600"}/90 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md isDark ? "shadow-purple-500/10" : "shadow-purple-700/10`}}',
  'className={`px-6 py-2.5 ${isDark ? "bg-purple-600 hover:bg-purple-700" : "bg-purple-600 hover:bg-purple-750"} text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md ${isDark ? "shadow-purple-500/10" : "shadow-purple-700/10"}`}'
);

// 11. Fix line 2997
code = code.replace(
  'className={`relative w-full max-w-md border rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 z-10 text-left isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950`}}>',
  'className={`relative w-full max-w-md border rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 z-10 text-left ${isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950"}`}>'
);

// 12. Fix line 3139
code = code.replace(
  'className={`relative w-full max-w-xl border rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 z-10 text-left flex flex-col max-h-[90vh] isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950`}}>',
  'className={`relative w-full max-w-xl border rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 z-10 text-left flex flex-col max-h-[90vh] ${isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950"}`}>'
);

// 13. Fix line 3223 (missing closing JSX bracket >)
code = code.replace(
  'className={`flex items-center gap-3 ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] rounded-xl p-2.5`}',
  'className={`flex items-center gap-3 ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] rounded-xl p-2.5`}>'
);

// 14. Fix line 3407 (double closing curly brace }})
code = code.replace(
  'className={`font-light ${isDark ? "text-slate-400" : "text-[#6b21a8]"}}`}>Standard</span>',
  'className={`font-light ${isDark ? "text-slate-400" : "text-[#6b21a8]"}`}>Standard</span>'
);

fs.writeFileSync(filePath, code, "utf8");
console.log("Surgical healing completed successfully!");
