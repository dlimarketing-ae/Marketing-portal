import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let code = fs.readFileSync(filePath, "utf8");

console.log("Applying exact substring repairs...");

// 1. Repair lines 2352 & 2362
code = code.replace(
  'isDark ? "border-purple-950/20" : "border-purple-100',
  '${isDark ? "border-purple-950/20" : "border-purple-100"}'
);
// replace again for the second one
code = code.replace(
  'isDark ? "border-purple-950/20" : "border-purple-100',
  '${isDark ? "border-purple-950/20" : "border-purple-100"}'
);

// 2. Repair lines 2447 & 2454
code = code.replace(
  'focus:isDark ? "border-purple-500/30" : "border-purple-300`}}',
  '${isDark ? "border-purple-500/30" : "border-purple-300"}`}'
);
code = code.replace(
  'focus:isDark ? "border-purple-500/30" : "border-purple-300`}}',
  '${isDark ? "border-purple-500/30" : "border-purple-300"}`}'
);

fs.writeFileSync(filePath, code, "utf8");
console.log("Surgical repairs completed!");
