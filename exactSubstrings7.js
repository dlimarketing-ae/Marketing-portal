import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);

console.log("Running seventh precise line-by-line healer...");

let count = 0;
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];

  if (line.includes("text-[#6b21a8]") && (line.endsWith("`") || line.endsWith("` ") || line.trim().endsWith("`"))) {
    lines[i] = "                           className={`hover:${isDark ? \"text-purple-300\" : \"text-purple-700\"} text-xs font-semibold transition-colors ${isDark ? \"text-slate-400\" : \"text-[#6b21a8]\"}`}";
    console.log(`[SUCCESS] Repaired line ${i + 1} (close button with trailing backtick)`);
    count++;
  }
}

fs.writeFileSync(filePath, lines.join("\n"), "utf8");
console.log(`Precise line-by-line healing finished. Total lines repaired: ${count}`);
