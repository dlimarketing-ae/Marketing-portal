import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);

console.log("Running ninth precise line-by-line healer...");

let count = 0;
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];

  if (line.includes("text-[8px] font-bold uppercase") && line.includes("tracking-widest flex items-center gap-1") && !line.includes(">")) {
    lines[i] = "                              <span className={`px-1.5 py-0.5 ${isDark ? \"bg-purple-500/10\" : \"bg-purple-100\"} border ${isDark ? \"border-purple-500/20\" : \"border-purple-200\"} text-[8px] font-bold uppercase ${isDark ? \"text-purple-300\" : \"text-purple-700\"} rounded tracking-widest flex items-center gap-1`}>";
    console.log(`[SUCCESS] Repaired line ${i + 1} (priority span wrapper)`);
    count++;
  }

  if (line.includes("rounded-full") && line.includes("animate-pulse") && line.includes("</span>") && !line.includes("></span>")) {
    lines[i] = "                                <span className={`h-1 w-1 rounded-full ${isDark ? \"bg-purple-600\" : \"bg-purple-600\"} animate-pulse`}></span>";
    console.log(`[SUCCESS] Repaired line ${i + 1} (priority pulse dot inside span)`);
    count++;
  }
}

fs.writeFileSync(filePath, lines.join("\n"), "utf8");
console.log(`Precise line-by-line healing finished. Total lines repaired: ${count}`);
