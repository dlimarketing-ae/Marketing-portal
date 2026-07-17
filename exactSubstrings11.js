import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);

console.log("Running eleventh precise line-by-line healer...");

let count = 0;
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];

  // Heal line 2619 (company asset header div closing bracket)
  if (line.includes("p-4 border-b") && line.includes("flex items-center justify-between") && !line.includes(">")) {
    lines[i] = "                    <div className={`p-4 border-b ${isDark ? \"border-purple-950/20\" : \"border-purple-100\"} flex items-center justify-between`}>";
    console.log(`[SUCCESS] Repaired line ${i + 1} (company card header div closing bracket)`);
    count++;
  }

  // Heal line 2640 (company logo container div closing bracket)
  if (line.includes("p-5") && line.includes("flex items-center justify-center border-b") && !line.includes(">")) {
    lines[i] = "                    <div className={`p-5 \${isDark ? \"bg-[#0c071b]\" : \"bg-white\"} flex items-center justify-center border-b \${isDark ? \"border-purple-950/20\" : \"border-purple-100\"} min-h-[110px]`}>";
    console.log(`[SUCCESS] Repaired line ${i + 1} (company card logo div closing bracket)`);
    count++;
  }
}

fs.writeFileSync(filePath, lines.join("\n"), "utf8");
console.log(`Eleventh precise line-by-line healing finished. Total lines repaired: ${count}`);
