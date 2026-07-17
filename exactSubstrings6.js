import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);

console.log("Running sixth precise line-by-line healer...");

let count = 0;
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];

  // Repair line 1852 (close buttons dynamic classes)
  if (line.includes("Close Details &times;") || (line.includes("text-[#6b21a8]`") && line.includes("transition-colors"))) {
    // Check preceding line
    if (lines[i-1] && lines[i-1].includes("text-[#6b21a8]`") && !lines[i-1].includes("}`")) {
      lines[i-1] = "                          className={`hover:${isDark ? \"text-purple-300\" : \"text-purple-700\"} text-xs font-semibold transition-colors ${isDark ? \"text-slate-400\" : \"text-[#6b21a8]\"}`}";
      console.log(`[SUCCESS] Repaired line ${i} (close details button class)`);
      count++;
    }
  }

  // Also match line 1852 directly if it has text-[#6b21a8]` at the end of the line
  if (line.includes("text-[#6b21a8]`") && !line.includes("}`")) {
    lines[i] = "                          className={`hover:${isDark ? \"text-purple-300\" : \"text-purple-700\"} text-xs font-semibold transition-colors ${isDark ? \"text-slate-400\" : \"text-[#6b21a8]\"}`}";
    console.log(`[SUCCESS] Repaired line ${i + 1} (close details button class directly)`);
    count++;
  }

  // Repair line 1875 (Requests drawer department/position template strings)
  if (line.includes("text-[#2e1065]\"}}") && line.includes("Staff`}})")) {
    lines[i] = "                          <span className={`font-medium block mt-0.5 ${isDark ? \"text-slate-200\" : \"text-[#2e1065]\"}`}>{activeRequest.department} ({activeRequest.position || \"Staff\"})</span>";
    console.log(`[SUCCESS] Repaired line ${i + 1} (Requests drawer department / position string)`);
    count++;
  }
}

fs.writeFileSync(filePath, lines.join("\n"), "utf8");
console.log(`Precise line-by-line healing finished. Total lines repaired: ${count}`);
