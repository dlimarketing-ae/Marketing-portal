import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let code = fs.readFileSync(filePath, "utf8");

console.log("Running third wave template healer...");

// 1. Fix line 2341-2342 (simplifying nested template strings with clean javascript strings)
code = code.replace(
  ': "${isDark ? "bg-[#0c071b]" : "bg-white"} ${isDark ? "border-purple-950/20" : "border-purple-100"} text-slate-300 hover:border-slate-500"',
  ': isDark ? "bg-[#0c071b] border-purple-950/20 text-slate-300 hover:border-slate-500" : "bg-white border-purple-100 text-slate-700 hover:border-slate-500"'
);
code = code.replace(
  'st === "Completed" ? "Mark Completed" : st\n                             </button>',
  'st === "Completed" ? "Mark Completed" : st\n                            </button>'
);
code = code.replace(
  'st === "Completed" ? "Mark Completed" : st\r\n                             </button>',
  'st === "Completed" ? "Mark Completed" : st\n                            </button>'
);

// 2. Fix line 2352
code = code.replace(
  'className={`space-y-2 pt-4 border-t isDark ? "border-purple-950/20" : "border-purple-100`}>',
  'className={`space-y-2 pt-4 border-t ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>\n'
);

// 3. Fix line 2362
code = code.replace(
  'className={`space-y-2.5 pt-4 border-t isDark ? "border-purple-950/20" : "border-purple-100`}>',
  'className={`space-y-2.5 pt-4 border-t ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>\n'
);

// 4. Fix lines 2447 & 2454 (focus state ternary)
code = code.replace(
  'focus:isDark ? "border-purple-500/30" : "border-purple-300`}}',
  '${isDark ? "border-purple-500/30" : "border-purple-300"}`}'
);
code = code.replace(
  'focus:isDark ? "border-purple-500/30" : "border-purple-300`}}',
  '${isDark ? "border-purple-500/30" : "border-purple-300"}`}'
);

// 5. Fix line 2535
code = code.replace(
  ': ${isDark ? \'bg-purple-600\' : \'bg-purple-600\'}',
  ': isDark ? "bg-purple-600" : "bg-purple-600"'
);

// 6. Fix line 3223 (missing closing bracket for upload wrapper)
code = code.replace(
  'className={`flex items-center gap-3 ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] rounded-xl p-2.5`}\n                    <input',
  'className={`flex items-center gap-3 ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] rounded-xl p-2.5`}>\n                    <input'
);
code = code.replace(
  'className={`flex items-center gap-3 ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] rounded-xl p-2.5`}\r\n                    <input',
  'className={`flex items-center gap-3 ${isDark ? "bg-[#0c071b]" : "bg-white"} border border-[#2a2d3a] rounded-xl p-2.5`}>\n                    <input'
);

fs.writeFileSync(filePath, code, "utf8");
console.log("Substitution Wave Three completed!");
