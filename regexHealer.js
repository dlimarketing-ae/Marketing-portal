import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let code = fs.readFileSync(filePath, "utf8");

console.log("Starting regex healing on AdminDashboard.tsx...");

// Helper to replace and log
function replaceWithLogging(regex, replacement, desc) {
  if (regex.test(code)) {
    code = code.replace(regex, replacement);
    console.log(`[SUCCESS] Matched and replaced: ${desc}`);
  } else {
    console.log(`[WARNING] Did NOT match: ${desc}`);
  }
}

// 1. Fix line 2341-2342 interpolations
replaceWithLogging(
  /\"\s*\${isDark\s*\?\s*\"bg-purple-500\/10\"\s*:\s*\"bg-purple-100\"}\s*\${isDark\s*\?\s*\"text-purple-300\"\s*:\s*\"text-purple-700\"}\s*\${isDark\s*\?\s*\"border-purple-500\/20\"\s*:\s*\"border-purple-200\"}\"/g,
  'isDark ? "bg-purple-500/10 text-purple-300 border-purple-500/20" : "bg-purple-100 text-purple-700 border-purple-200"',
  "Line 2341 purple button active style"
);

replaceWithLogging(
  /\"\s*\${isDark\s*\?\s*\"bg-\[#0c071b\]\"\s*:\s*\"bg-white\"}\s*\${isDark\s*\?\s*\"border-purple-950\/20\"\s*:\s*\"border-purple-100\"}\s*text-slate-300\s*hover:border-slate-500\"/g,
  'isDark ? "bg-[#0c071b] border-purple-950/20 text-slate-300 hover:border-slate-500" : "bg-white border-purple-100 text-slate-700 hover:border-slate-500"',
  "Line 2342 default button style"
);

// 2. Fix lines 2352 and 2362
replaceWithLogging(
  /space-y-2\s+pt-4\s+border-t\s+isDark\s*\?\s*\"border-purple-950\/20\"\s*:\s*\"border-purple-100\"/g,
  'space-y-2 pt-4 border-t ${isDark ? "border-purple-950/20" : "border-purple-100"}'
);
replaceWithLogging(
  /space-y-2\.5\s+pt-4\s+border-t\s+isDark\s*\?\s*\"border-purple-950\/20\"\s*:\s*\"border-purple-100\"/g,
  'space-y-2.5 pt-4 border-t ${isDark ? "border-purple-950/20" : "border-purple-100"}'
);

// 3. Fix line 2447 & 2454 focus states
replaceWithLogging(
  /focus:isDark\s*\?\s*\"border-purple-500\/30\"\s*:\s*\"border-purple-300\"`}}/g,
  '${isDark ? "border-purple-500/30" : "border-purple-300"}`}'
);
replaceWithLogging(
  /focus:isDark\s*\?\s*\"border-purple-500\/30\"\s*:\s*\"border-purple-300\"`}}/g,
  '${isDark ? "border-purple-500/30" : "border-purple-300"}`}'
);

// 4. Fix line 2535
replaceWithLogging(
  /:\s*\${isDark\s*\?\s*'bg-purple-600'\s*:\s*'bg-purple-600'}/g,
  ': isDark ? "bg-purple-600" : "bg-purple-600"',
  "Line 2535 nested interpolation status color fallback"
);

fs.writeFileSync(filePath, code, "utf8");
console.log("Regex healing run complete!");
