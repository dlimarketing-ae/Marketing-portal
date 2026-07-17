import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let code = fs.readFileSync(filePath, "utf8");

console.log("Running fourth wave template healer...");

// 1. Fix line 2220-2221
code = code.replace(
  'className={`px-1.5 py-0.5 ${isDark ? "bg-purple-500/10" : "bg-purple-100"} border ${isDark ? "border-purple-500/20" : "border-purple-200"} text-[8px] font-bold uppercase ${isDark ? "text-purple-300" : "text-purple-700"} rounded tracking-widest flex items-center gap-1`}\n                                 <span className={`h-1 w-1 rounded-full ${isDark ? "bg-purple-600" : "bg-purple-600"} animate-pulse`}</span>',
  'className={`px-1.5 py-0.5 ${isDark ? "bg-purple-500/10" : "bg-purple-100"} border ${isDark ? "border-purple-500/20" : "border-purple-200"} text-[8px] font-bold uppercase ${isDark ? "text-purple-300" : "text-purple-700"} rounded tracking-widest flex items-center gap-1`}>\n                                 <span className={`h-1 w-1 rounded-full ${isDark ? "bg-purple-600" : "bg-purple-600"} animate-pulse`}></span>'
);
code = code.replace(
  'className={`px-1.5 py-0.5 ${isDark ? "bg-purple-500/10" : "bg-purple-100"} border ${isDark ? "border-purple-500/20" : "border-purple-200"} text-[8px] font-bold uppercase ${isDark ? "text-purple-300" : "text-purple-700"} rounded tracking-widest flex items-center gap-1`}\r\n                                 <span className={`h-1 w-1 rounded-full ${isDark ? "bg-purple-600" : "bg-purple-600"} animate-pulse`}</span>',
  'className={`px-1.5 py-0.5 ${isDark ? "bg-purple-500/10" : "bg-purple-100"} border ${isDark ? "border-purple-500/20" : "border-purple-200"} text-[8px] font-bold uppercase ${isDark ? "text-purple-300" : "text-purple-700"} rounded tracking-widest flex items-center gap-1`}>\n                                 <span className={`h-1 w-1 rounded-full ${isDark ? "bg-purple-600" : "bg-purple-600"} animate-pulse`}></span>'
);

// 2. Fix line 2242 (missing space)
code = code.replace(
  'border-purple-150"}rounded-2xl',
  'border-purple-150"} rounded-2xl'
);

// 3. Fix line 2245
code = code.replace(
  'className={`flex items-center justify-between mb-4 border-b ${isDark ? "border-purple-950/20" : "border-purple-100"} pb-4`}\n                        <div>',
  'className={`flex items-center justify-between mb-4 border-b ${isDark ? "border-purple-950/20" : "border-purple-100"} pb-4`}>\n                        <div>'
);
code = code.replace(
  'className={`flex items-center justify-between mb-4 border-b ${isDark ? "border-purple-950/20" : "border-purple-100"} pb-4`}\r\n                        <div>',
  'className={`flex items-center justify-between mb-4 border-b ${isDark ? "border-purple-950/20" : "border-purple-100"} pb-4`}>\n                        <div>'
);

// 4. Fix line 2252 (double curly brace)
code = code.replace(
  'text-[#6b21a8]"}}`}',
  'text-[#6b21a8]"`}'
);

// 5. Fix line 2259
code = code.replace(
  'border isDark ? "border-purple-950/20" : "border-purple-100`}}>',
  'border ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>\n'
);

// 6. Fix line 2262 & 2266 (double curly brace)
code = code.replace(
  'text-[#2e1065]"}}`}>{activeRequest.companyName}',
  'text-[#2e1065]"`}>{activeRequest.companyName}'
);
code = code.replace(
  'text-[#2e1065]"}}`}>{activeRequest.name}',
  'text-[#2e1065]"`}>{activeRequest.name}'
);

// 7. Fix line 2274
code = code.replace(
  'text-[#2e1065]"}}`}>{activeRequest.department} ({activeRequest.position || "Staff`}})</span>',
  'text-[#2e1065]"`}>{activeRequest.department} ({activeRequest.position || "Staff"})</span>'
);

// 8. Fix line 2281
code = code.replace(
  'whitespace-pre-wrap`}\n                          {activeRequest.details}',
  'whitespace-pre-wrap`}>\n                          {activeRequest.details}'
);
code = code.replace(
  'whitespace-pre-wrap`}\r\n                          {activeRequest.details}',
  'whitespace-pre-wrap`}>\r\n                          {activeRequest.details}'
);

// 9. Fix line 2292
code = code.replace(
  'rounded-lg text-xs`}\n                                 <div className="flex items-center gap-2 min-w-0">',
  'rounded-lg text-xs`}>\n                                 <div className="flex items-center gap-2 min-w-0">'
);
code = code.replace(
  'rounded-lg text-xs`}\r\n                                 <div className="flex items-center gap-2 min-w-0">',
  'rounded-lg text-xs`}>\r\n                                 <div className="flex items-center gap-2 min-w-0">'
);

// 10. Fix line 2294 (double curly brace)
code = code.replace(
  'text-[#8b5cf6]"}}`}',
  'text-[#8b5cf6]"`}'
);

// 11. Fix line 2325
code = code.replace(
  'className={`space-y-2.5 pt-4 border-t isDark ? "border-purple-950/20" : "border-purple-100`}>',
  'className={`space-y-2.5 pt-4 border-t ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>\n'
);

fs.writeFileSync(filePath, code, "utf8");
console.log("Wave Four repairs complete!");
