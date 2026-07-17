import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let code = fs.readFileSync(filePath, "utf8");

console.log("Running regex-based theme compiler...");

// Match className=" ... " and convert to className={` ... `} if it contains any of our target color styles
const targetPatterns = [
  "#1c1e27",
  "#2a2d3a",
  "#13151a",
  "#21242f",
  "dffe5e"
];

// Let's replace any double-quoted className containing the pattern to a template literal block
const classNameRegex = /className="([^"]+)"/g;
code = code.replace(classNameRegex, (match, classList) => {
  const hasPattern = targetPatterns.some(p => classList.includes(p));
  if (hasPattern) {
    return `className={\`${classList}\`}`;
  }
  return match;
});

// Now do standard dynamic replacements within the class template literals!
const replacements = [
  // Backgrounds
  { regex: /bg-\[#1c1e27\]/g, value: "${isDark ? 'bg-[#140e2b]' : 'bg-[#faf6ff]'}" },
  { regex: /bg-\[#13151a\]/g, value: "${isDark ? 'bg-[#0c071b]' : 'bg-white'}" },
  { regex: /bg-\[#13151a\]\/20/g, value: "${isDark ? 'bg-[#0c071b]/20' : 'bg-purple-50/20'}" },
  
  // Borders
  { regex: /border-\[#2a2d3a\]/g, value: "${isDark ? 'border-purple-950/40' : 'border-purple-150'}" },
  { regex: /border-\[#21242f\]/g, value: "${isDark ? 'border-purple-950/20' : 'border-purple-100'}" },
  { regex: /hover:border-\[#3a3f52\]/g, value: "${isDark ? 'hover:border-purple-800' : 'hover:border-purple-300'}" },

  // Lime Accent (#dffe5e) colors
  { regex: /bg-\[#dffe5e\]\/10/g, value: "${isDark ? 'bg-purple-500/10' : 'bg-purple-100'}" },
  { regex: /bg-\[#dffe5e\]/g, value: "${isDark ? 'bg-purple-600' : 'bg-purple-600'}" },
  { regex: /hover:bg-\[#dffe5e\]\/90/g, value: "${isDark ? 'hover:bg-purple-700' : 'hover:bg-purple-750'}" },
  { regex: /border-\[#dffe5e\]\/20/g, value: "${isDark ? 'border-purple-500/20' : 'border-purple-200'}" },
  { regex: /text-\[#dffe5e\]/g, value: "${isDark ? 'text-purple-300' : 'text-purple-700'}" },
  { regex: /hover:text-\[#dffe5e\]/g, value: "${isDark ? 'hover:text-purple-400' : 'hover:text-purple-700'}" },
  { regex: /focus:border-\[#dffe5e\]/g, value: "${isDark ? 'focus:border-purple-500' : 'focus:border-purple-500'}" },
  { regex: /hover:border-\[#dffe5e\]\/40/g, value: "${isDark ? 'hover:border-purple-500/40' : 'hover:border-purple-300/40'}" },
  { regex: /shadow-\[#dffe5e\]\/15/g, value: "shadow-purple-500/15" },
  { regex: /shadow-\[#dffe5e\]\/10/g, value: "shadow-purple-500/10" },
  { regex: /#dffe5e/g, value: "${isDark ? '#c084fc' : '#7e22ce'}" },

  // Let's replace button text-colors from slate-950 to white when the background becomes purple
  { regex: /text-slate-950/g, value: "text-white" }
];

replacements.forEach(({ regex, value }) => {
  code = code.replace(regex, value);
});

// Let's also adjust slate text colors in headers to be beautiful high-contrast text in light mode
code = code.replace(/className="text-slate-100/g, 'className={`text-slate-100 ${isDark ? "text-slate-100" : "text-purple-950"}`');
code = code.replace(/className="text-slate-200/g, 'className={`text-slate-200 ${isDark ? "text-slate-200" : "text-[#2e1065]"}`');
code = code.replace(/className="text-slate-300/g, 'className={`text-slate-300 ${isDark ? "text-slate-300" : "text-[#4c1d95]"}`');
code = code.replace(/className="text-slate-400/g, 'className={`text-slate-400 ${isDark ? "text-slate-400" : "text-[#6b21a8]"}`');
code = code.replace(/className="text-slate-500/g, 'className={`text-slate-500 ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}`');

// Save the compiled code
fs.writeFileSync(filePath, code, "utf8");
console.log("Compiled responsive theme successfully!");
