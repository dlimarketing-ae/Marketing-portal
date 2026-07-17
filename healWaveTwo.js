import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let code = fs.readFileSync(filePath, "utf8");

console.log("Running second wave template healer...");

// 1. Fix line 2362
code = code.replace(
  'className={`space-y-2.5 pt-4 border-t isDark ? "border-purple-950/20" : "border-purple-100`}>',
  'className={`space-y-2.5 pt-4 border-t ${isDark ? "border-purple-950/20" : "border-purple-100"}`}>\n'
);

// 2. Fix line 2395 (missing space before rounded-2xl)
code = code.replace(
  'border_purple-150"}rounded-2xl',
  'border_purple-150"} rounded-2xl'
);
code = code.replace(
  'border-purple-150"}rounded-2xl',
  'border-purple-150"} rounded-2xl'
);

// 3. Fix line 2425 (missing closing tag on parent wrapper)
code = code.replace(
  'className="flex flex-wrap items-center gap-2 bg-[#1c1e27] border border-[#2a2d3a] p-2.5 rounded-xl text-xs"\n                  <div className="flex items-center gap-1.5">',
  'className="flex flex-wrap items-center gap-2 bg-[#1c1e27] border border-[#2a2d3a] p-2.5 rounded-xl text-xs">\n                  <div className="flex items-center gap-1.5">'
);
code = code.replace(
  'className="flex flex-wrap items-center gap-2 bg-[#1c1e27] border border-[#2a2d3a] p-2.5 rounded-xl text-xs"\r\n                  <div className="flex items-center gap-1.5">',
  'className="flex flex-wrap items-center gap-2 bg-[#1c1e27] border border-[#2a2d3a] p-2.5 rounded-xl text-xs">\n                  <div className="flex items-center gap-1.5">'
);

// 4. Fix lines 2447 & 2454 (focus state ternary)
// replace specifically the input tags around custom ranges
code = code.replace(
  'focus:isDark ? "border-purple-500/30" : "border-purple-300`}}',
  '${isDark ? "border-purple-500/30" : "border-purple-300"}`}'
);
// we replace again for the second one if there were two occurrences
code = code.replace(
  'focus:isDark ? "border-purple-500/30" : "border-purple-300`}}',
  '${isDark ? "border-purple-500/30" : "border-purple-300"}`}'
);

// 5. Fix line 2523 (stray quote)
code = code.replace(
  'hover:border-purple-300"}"rounded-2xl',
  'hover:border-purple-300"} rounded-2xl'
);

// 6. Fix line 2526 (missing closing bracket for column header)
code = code.replace(
  'pb-2.5`}\n                        <div className="flex items-center gap-2">',
  'pb-2.5`}>\n                        <div className="flex items-center gap-2">'
);
code = code.replace(
  'pb-2.5`}\r\n                        <div className="flex items-center gap-2">',
  'pb-2.5`}>\r\n                        <div className="flex items-center gap-2">'
);

// 7. Fix line 2868 (unclosed className template literal on role span)
code = code.replace(
  'rounded-full mt-2`}\n                    {loggedInAdminUser.role || "Creative Administrator"}',
  'rounded-full mt-2`}>\n                    {loggedInAdminUser.role || "Creative Administrator"}'
);
code = code.replace(
  'rounded-full mt-2`}\r\n                    {loggedInAdminUser.role || "Creative Administrator"}',
  'rounded-full mt-2`}>\r\n                    {loggedInAdminUser.role || "Creative Administrator"}'
);

// 8. Fix line 2873 (unclosed className template literal on stats container)
code = code.replace(
  'text-xs`}\n                  <div className="space-y-0.5">',
  'text-xs`}>\n                  <div className="space-y-0.5">'
);
code = code.replace(
  'text-xs`}\r\n                  <div className="space-y-0.5">',
  'text-xs`}>\r\n                  <div className="space-y-0.5">'
);

// 9. Fix line 2875 & 2881 (double curly brace)
code = code.replace(
  'text-[#8b5cf6]"}}`}>Tasks Completed',
  'text-[#8b5cf6]"`}>Tasks Completed'
);
code = code.replace(
  'text-[#8b5cf6]"}}`}>Active Workload',
  'text-[#8b5cf6]"`}>Active Workload'
);

fs.writeFileSync(filePath, code, "utf8");
console.log("Substitution Wave Two completed!");
