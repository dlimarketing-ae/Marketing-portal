import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);

console.log("Running fifth precise line-by-line healer...");

let count = 0;
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];

  // Repair lines 1703 & 2120 (date filter custom range container closing bracket)
  if (line.includes("grid grid-cols-2 gap-2 p-2") && line.includes("animate-fadeIn") && !line.includes(">")) {
    lines[i] = "                    <div className={`grid grid-cols-2 gap-2 p-2 ${isDark ? \"bg-[#0c071b]\" : \"bg-white\"} rounded-lg border ${isDark ? \"border-purple-950/20\" : \"border-purple-100\"} animate-fadeIn`}>";
    console.log(`[SUCCESS] Repaired line ${i + 1} (date filter custom range container)`);
    count++;
  }
}

fs.writeFileSync(filePath, lines.join("\n"), "utf8");
console.log(`Precise line-by-line healing finished. Total lines repaired: ${count}`);
