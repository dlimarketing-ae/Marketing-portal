import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);

console.log("Running fourth precise line-by-line healer...");

let count = 0;
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];

  // Repair lines 1606 & 1607 (unclosed className expressions on otherAdmin block)
  if (line.includes("capitalize isDark ? \"text-slate-200\" : \"text-slate-800")) {
    lines[i] = "                             <h5 className={`text-xs font-bold mt-0.5 capitalize ${isDark ? \"text-slate-200\" : \"text-slate-800\"}`}>{otherAdminObj.name}</h5>";
    console.log(`[SUCCESS] Repaired line ${i + 1} (otherAdmin name class)`);
    count++;
  }
  if (line.includes("mt-0.5 isDark ? \"text-slate-300\" : \"text-slate-900")) {
    lines[i] = "                             <p className={`text-sm font-bold font-mono mt-0.5 ${isDark ? \"text-slate-300\" : \"text-slate-900\"}`}>";
    console.log(`[SUCCESS] Repaired line ${i + 1} (otherAdmin budget value class)`);
    count++;
  }

  // Repair lines 1703 & 2120 (requests & myWorks date custom box unclosed tags)
  if (line.includes("animate-fadeIn`") && !line.includes(">") && (line.includes("requestsDateFilter") || line.includes("myWorksDateFilter") || line.includes("custom"))) {
    lines[i] = lines[i] + ">";
    console.log(`[SUCCESS] Repaired line ${i + 1} (date filter custom range container closing bracket)`);
    count++;
  }

  // Repair line 1731 (priority checkbox className unclosed expression)
  if (line.includes("isDark ? bg-[#0c071b]\" : \"bg-white\"focus:ring-0 cursor-pointer")) {
    lines[i] = "                        className={`rounded border-[#2a2d3a] ${isDark ? \"text-purple-300\" : \"text-purple-700\"} ${isDark ? \"bg-[#0c071b]\" : \"bg-white\"} focus:ring-0 cursor-pointer h-4 w-4`}";
    console.log(`[SUCCESS] Repaired line ${i + 1} (priority checkbox class layout)`);
    count++;
  }

  // Repair lines 1768 & 2172 (active items card dynamic styles)
  if (line.includes("bg-[#1e212b]") && line.includes("shadow-[isDark ? '#c084fc' : '#7e22ce']/5")) {
    lines[i] = "                            ? isDark ? \"bg-[#1e212b] border-purple-500/30 shadow-lg shadow-purple-500/10\" : \"bg-purple-50/50 border-purple-300 shadow-md\"";
    console.log(`[SUCCESS] Repaired line ${i + 1} (active item card active styles)`);
    count++;
  }

  // Repair lines 1769 & 2173 (inactive items card dynamic styles)
  if (line.includes("isDark ? 'bg-[#140e2b]' : 'bg-[#faf6ff]'") && line.includes("border-purple-150")) {
    lines[i] = "                            : isDark ? \"bg-[#140e2b] border-purple-950/40 hover:border-purple-800\" : \"bg-[#faf6ff] border-purple-150 hover:border-purple-300\"";
    console.log(`[SUCCESS] Repaired line ${i + 1} (inactive item card hover styles)`);
    count++;
  }
}

fs.writeFileSync(filePath, lines.join("\n"), "utf8");
console.log(`Precise line-by-line healing finished. Total lines repaired: ${count}`);
