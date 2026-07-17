import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let code = fs.readFileSync(filePath, "utf8");

console.log("Running literal-string template healer...");

// 1. Fix line 2535 (nested ternary inside existing interpolation block)
code = code.replace(
  ": ${isDark ? 'bg-purple-600' : 'bg-purple-600'}",
  ': isDark ? "bg-purple-600" : "bg-purple-600"'
);

// 2. Fix line 2539 (unclosed className template literal)
code = code.replace(
  'shadow-2xs`}\n                          {items.length}',
  'shadow-2xs`}>\n                          {items.length}'
);
code = code.replace(
  'shadow-2xs`}\r\n                          {items.length}',
  'shadow-2xs`}>\r\n                          {items.length}'
);

// 3. Fix line 2547 (unclosed className template literal and missing closing bracket)
code = code.replace(
  'rounded-xl`}\n                            Drag items here',
  'rounded-xl`}>\n                            Drag items here'
);
code = code.replace(
  'rounded-xl`}\r\n                            Drag items here',
  'rounded-xl`}>\r\n                            Drag items here'
);

// 4. Fix line 2567 (missing closing bracket for Priority span)
code = code.replace(
  'rounded`}Priority</span>',
  'rounded`}>Priority</span>'
);

// 5. Fix line 2573 (missing interpolation syntax)
code = code.replace(
  'isDark ? "border-purple-950/20" : "border-purple-100',
  '${isDark ? "border-purple-950/20" : "border-purple-100"}'
);

// 6. Fix line 2770 (missing interpolation syntax)
code = code.replace(
  'font-medium isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-400" : "bg-purple-100/60 border-purple-200 text-purple-700`}}>',
  'font-medium ${isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-400" : "bg-purple-100/60 border-purple-200 text-purple-700"}`}>'
);

// 7. Fix line 2744 (dangling brackets)
code = code.replace(
  'shadow-md isDark ? "shadow-purple-500/10" : "shadow-purple-700/10`}}',
  'shadow-md ${isDark ? "shadow-purple-500/10" : "shadow-purple-700/10"}`}'
);

// 8. Fix line 2830 (dangling brackets)
code = code.replace(
  'shadow-md isDark ? "shadow-purple-500/10" : "shadow-purple-700/10`}}',
  'shadow-md ${isDark ? "shadow-purple-500/10" : "shadow-purple-700/10"}`}'
);

// 9. Fix line 2848 (missing dynamic brackets)
code = code.replace(
  'border isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950`}}>',
  'border ${isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950"}`}>'
);

// 10. Fix line 2859 (missing dynamic brackets)
code = code.replace(
  'font-serif isDark ? "text-purple-300" : "text-purple-700`}}>',
  'font-serif ${isDark ? "text-purple-300" : "text-purple-700"}`}>'
);

// 11. Fix line 2975 (dangling brackets)
code = code.replace(
  'shadow-md isDark ? "shadow-purple-500/10" : "shadow-purple-700/10`}}',
  'shadow-md ${isDark ? "shadow-purple-500/10" : "shadow-purple-700/10"}`}'
);

// 12. Fix line 2997 (missing dynamic brackets)
code = code.replace(
  'text-left isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950`}}>',
  'text-left ${isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950"}`}>'
);

// 13. Fix line 3139 (missing dynamic brackets)
code = code.replace(
  'max-h-[90vh] isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950`}}>',
  'max-h-[90vh] ${isDark ? "bg-[#140e2b] border-purple-950/40 text-slate-300" : "bg-[#faf6ff] border-purple-150 text-purple-950"}`}>'
);

fs.writeFileSync(filePath, code, "utf8");
console.log("Substitution run complete!");
