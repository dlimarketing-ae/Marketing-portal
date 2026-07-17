import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);

console.log("Running precise line-by-line healer...");

let count = 0;
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  
  // Repair line 2293 (unclosed className on attachments map item)
  if (line.includes("key={idx} className={`flex items-center justify-between p-2.5") && !line.includes("`}>")) {
    lines[i] = "                              <div key={idx} className={`flex items-center justify-between p-2.5 ${isDark ? \"bg-[#0c071b]\" : \"bg-white\"} border ${isDark ? \"border-purple-950/20\" : \"border-purple-100\"} rounded-lg text-xs`}>";
    console.log(`[SUCCESS] Repaired line ${i + 1} (attachments map item wrapper)`);
    count++;
  }

  // Repair line 2295 (double curly brace on FileText icon class)
  if (line.includes("<FileText size={14} className={`text-slate-500") && line.includes("}}`} />")) {
    lines[i] = "                                  <FileText size={14} className={`text-slate-500 ${isDark ? \"text-slate-500\" : \"text-[#8b5cf6]\"}`} />";
    console.log(`[SUCCESS] Repaired line ${i + 1} (FileText icon class braces)`);
    count++;
  }
}

fs.writeFileSync(filePath, lines.join("\n"), "utf8");
console.log(`Precise line-by-line healing finished. Total lines repaired: ${count}`);
