import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);

console.log("Running eighth precise line-by-line healer...");

let count = 0;
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];

  // Heal company lines (whether unclosed or double closed)
  if (line.includes("text-[#2e1065]") && line.includes("activeRequest.companyName")) {
    lines[i] = "                          <span className={`font-medium block mt-0.5 ${isDark ? \"text-slate-200\" : \"text-[#2e1065]\"}`}>{activeRequest.companyName}</span>";
    console.log(`[SUCCESS] Repaired line ${i + 1} (companyName metadata class)`);
    count++;
  }

  // Heal submitter name lines (whether unclosed or double closed)
  if (line.includes("text-[#2e1065]") && line.includes("activeRequest.name") && line.includes("font-medium block mt-0.5")) {
    lines[i] = "                          <span className={`font-medium block mt-0.5 ${isDark ? \"text-slate-200\" : \"text-[#2e1065]\"}`}>{activeRequest.name}</span>";
    console.log(`[SUCCESS] Repaired line ${i + 1} (activeRequest.name metadata class)`);
    count++;
  }
}

fs.writeFileSync(filePath, lines.join("\n"), "utf8");
console.log(`Precise line-by-line healing finished. Total lines repaired: ${count}`);
