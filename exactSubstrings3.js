import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);

console.log("Running third precise line-by-line healer...");

let count = 0;
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  
  // Repair line 2246 (top action row unclosed className tag)
  if (line.includes("flex items-center justify-between border-b") && line.includes("pb-4`") && !line.includes(">")) {
    lines[i] = "                      <div className={`flex items-center justify-between border-b ${isDark ? \"border-purple-950/20\" : \"border-purple-100\"} pb-4`}>";
    console.log(`[SUCCESS] Repaired line ${i + 1} (top action row className)`);
    count++;
  }

  // Repair line 2253 (double closing curly brace)
  if (line.includes("text-[#6b21a8]\"}}`}")) {
    lines[i] = "                          className={`hover:${isDark ? \"text-purple-300\" : \"text-purple-700\"} text-xs font-semibold transition-colors ${isDark ? \"text-slate-400\" : \"text-[#6b21a8]\"}`}";
    console.log(`[SUCCESS] Repaired line ${i + 1} (double curly braces in close button)`);
    count++;
  }

  // Repair line 2260 (grid metadata container unclosed/missing dynamic template expression)
  if (line.includes("grid grid-cols-2 gap-4") && line.includes("isDark ? \"border-purple-950/20\" : \"border-purple-100")) {
    lines[i] = "                      <div className={`grid grid-cols-2 gap-4 ${isDark ? \"bg-[#0c071b]\" : \"bg-white\"} p-4 rounded-xl text-xs border ${isDark ? \"border-purple-950/20\" : \"border-purple-100\"}`}>";
    console.log(`[SUCCESS] Repaired line ${i + 1} (grid metadata border expression)`);
    count++;
  }

  // Repair line 2325 (Status Control container missing dynamic template expression)
  if (line.includes("space-y-2.5 pt-4 border-t isDark ?")) {
    lines[i] = "                      <div className={`space-y-2.5 pt-4 border-t ${isDark ? \"border-purple-950/20\" : \"border-purple-100\"}`}>";
    console.log(`[SUCCESS] Repaired line ${i + 1} (status control border expression)`);
    count++;
  }
}

fs.writeFileSync(filePath, lines.join("\n"), "utf8");
console.log(`Precise line-by-line healing finished. Total lines repaired: ${count}`);
