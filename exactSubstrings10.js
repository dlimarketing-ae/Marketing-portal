import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let content = fs.readFileSync(filePath, "utf8");

console.log("Running comprehensive wave 10 precise healer...");

const repairs = [
  {
    target: `className={\`text-slate-500 \${isDark ? "text-slate-500" : "text-[#8b5cf6]"\`} />`,
    replacement: `className={\`text-slate-500 \${isDark ? "text-slate-500" : "text-[#8b5cf6]"}\`} />`
  },
  {
    target: `className={\`flex items-center justify-between mt-3.5 pt-2.5 border-t isDark ? "border-purple-950/20" : "border-purple-100\`}}>`,
    replacement: `className={\`flex items-center justify-between mt-3.5 pt-2.5 border-t \${isDark ? "border-purple-950/20" : "border-purple-100"}\`}>`
  },
  {
    target: `className={\`hover:\${isDark ? "text-purple-300" : "text-purple-700"} text-xs font-semibold transition-colors \${isDark ? "text-slate-400" : "text-[#6b21a8]"\`}`,
    replacement: `className={\`hover:\${isDark ? "text-purple-300" : "text-purple-700"} text-xs font-semibold transition-colors \${isDark ? "text-slate-400" : "text-[#6b21a8]"}\`}`
  },
  {
    target: `className={\`flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 \${isDark ? "bg-[#0c071b]" : "bg-white"} p-4 rounded-xl border isDark ? "border-purple-950/20" : "border-purple-100\`}}>`,
    replacement: `className={\`flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 \${isDark ? "bg-[#0c071b]" : "bg-white"} p-4 rounded-xl border \${isDark ? "border-purple-950/20" : "border-purple-100"}\`}>`
  },
  {
    target: `className={\`px-2 py-1 bg-[#1c1e27] border border-[#2a2d3a] hover:\${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-300 disabled:isDark ? bg-[#0c071b]" : "bg-white"disabled:text-slate-600 disabled:border-transparent text-[9px] font-semibold tracking-wider uppercase rounded transition-all cursor-pointer\`}`,
    replacement: `className={\`px-2 py-1 bg-[#1c1e27] border border-[#2a2d3a] hover:\${isDark ? "border-purple-500/30" : "border-purple-300"} text-slate-300 disabled:\${isDark ? "bg-[#0c071b]" : "bg-white"} disabled:text-slate-600 disabled:border-transparent text-[9px] font-semibold tracking-wider uppercase rounded transition-all cursor-pointer\`}`
  },
  {
    target: `className={\`space-y-2 pt-4 border-t isDark ? "border-purple-950/20" : "border-purple-100\`}}>`,
    replacement: `className={\`space-y-2 pt-4 border-t \${isDark ? "border-purple-950/20" : "border-purple-100"}\`}>`
  },
  {
    target: `className={\`flex items-center justify-between pt-2 border-t isDark ? "border-purple-950/20" : "border-purple-100\`}}>`,
    replacement: `className={\`flex items-center justify-between pt-2 border-t \${isDark ? "border-purple-950/20" : "border-purple-100"}\`}>`
  },
  {
    target: `className={\`inline-flex items-center gap-1.5 px-4.5 py-2.5 \${isDark ? "bg-purple-600" : "bg-purple-600"} hover:\${isDark ? "bg-purple-600" : "bg-purple-600"}/90 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-md isDark ? "shadow-purple-500/15" : "shadow-purple-700/15\`}}`,
    replacement: `className={\`inline-flex items-center gap-1.5 px-4.5 py-2.5 \${isDark ? "bg-purple-600" : "bg-purple-600"} hover:\${isDark ? "bg-purple-600" : "bg-purple-600"}/90 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-md \${isDark ? "shadow-purple-500/15" : "shadow-purple-700/15"}\`}`
  },
  {
    target: `className={\`border \${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"}rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col min-h-[300px]\`}>`,
    replacement: `className={\`border \${isDark ? "bg-[#140e2b] border-purple-950/40" : "bg-[#faf6ff] border-purple-150"} rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col min-h-[300px]\`}>`
  },
  {
    target: `<div className={\`p-4 border-b \${isDark ? "border-purple-950/20" : "border-purple-100"} flex items-center justify-between\`} `,
    replacement: `<div className={\`p-4 border-b \${isDark ? "border-purple-950/20" : "border-purple-100"} flex items-center justify-between\`}>`
  },
  {
    target: `<div className={\`p-5 \${isDark ? "bg-[#0c071b]" : "bg-white"} flex items-center justify-center border-b \${isDark ? "border-purple-950/20" : "border-purple-100"} min-h-[110px]\`} `,
    replacement: `<div className={\`p-5 \${isDark ? "bg-[#0c071b]" : "bg-white"} flex items-center justify-center border-b \${isDark ? "border-purple-950/20" : "border-purple-100"} min-h-[110px]\`}>`
  },
  {
    target: `className={\`block text-[9px] font-bold uppercase \${isDark ? "text-slate-500" : "text-[#8b5cf6]"\`}>Tasks Completed</span>`,
    replacement: `className={\`block text-[9px] font-bold uppercase \${isDark ? "text-slate-500" : "text-[#8b5cf6]"}\`}>Tasks Completed</span>`
  },
  {
    target: `className={\`block text-[9px] font-bold uppercase \${isDark ? "text-slate-500" : "text-[#8b5cf6]"\`}>Active Workload</span>`,
    replacement: `className={\`block text-[9px] font-bold uppercase \${isDark ? "text-slate-500" : "text-[#8b5cf6]"}\`}>Active Workload</span>`
  },
  {
    target: `className={\`relative w-full max-w-md border rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 z-10 text-left isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950\`}}`,
    replacement: `className={\`relative w-full max-w-md border rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 z-10 text-left \${isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950"}\`}`
  },
  {
    target: `className={\`relative w-full max-w-xl border rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 z-10 text-left flex flex-col max-h-[90vh] isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950\`}}`,
    replacement: `className={\`relative w-full max-w-xl border rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 z-10 text-left flex flex-col max-h-[90vh] \${isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950"}\`}`
  }
];

let count = 0;
for (const repair of repairs) {
  if (content.includes(repair.target)) {
    content = content.replace(repair.target, repair.replacement);
    console.log(`[SUCCESS] Repaired target chunk: ${repair.target.substring(0, 60)}...`);
    count++;
  } else {
    // Try without trailing spaces or dynamic escape checks
    console.log(`[SKIPPED/NOT-FOUND] Target chunk: ${repair.target.substring(0, 60)}...`);
  }
}

fs.writeFileSync(filePath, content, "utf8");
console.log(`Wave 10 healing complete. Repaired ${count} anomalies.`);
