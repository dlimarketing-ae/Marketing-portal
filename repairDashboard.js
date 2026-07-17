import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let code = fs.readFileSync(filePath, "utf8");

console.log("Repairing syntax and template literal errors in AdminDashboard.tsx...");

// 1. Fix the double-curly brace or template quote mistakes
// e.g. className={`w-24 h-24 rounded-full border-4 border-[#1c1e27] object-cover ${isDark ? `}bg-[#0c071b]" : "bg-white"}"
code = code.split('className={`w-24 h-24 rounded-full border-4 border-[#1c1e27] object-cover ${isDark ? `}bg-[#0c071b]" : "bg-white"}"').join('className={`w-24 h-24 rounded-full border-4 ${isDark ? "border-[#140e2b] bg-[#0c071b]" : "border-purple-150 bg-white"} object-cover`} ');
code = code.split('className={`w-24 h-24 rounded-full border-4 border-[#1c1e27] ${isDark ? `}bg-[#0c071b]" : "bg-white"} text-[isDark ? \'#c084fc\' : \'#7e22ce\'] text-3xl font-bold flex items-center justify-center uppercase font-serif"').join('className={`w-24 h-24 rounded-full border-4 ${isDark ? "border-[#140e2b] bg-[#0c071b]" : "border-purple-150 bg-white"} text-3xl font-bold flex items-center justify-center uppercase font-serif ${isDark ? "text-purple-300" : "text-purple-700"}`}');

// 2. Fix dynamic text color replacements that broke static layouts
// e.g., className={`text-slate-500 ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}`} block text-[9px] font-bold uppercase
// Let's replace the broken strings globally
const brokenClassNameRegex = /className=\{`text-slate-(\d)00 \$\{isDark \? "text-slate-\d00" : "text-\[[^\]]+\]"\}\`\s+([^"`]+)/g;
code = code.replace(brokenClassNameRegex, (match, num, trailing) => {
  const isDarkClass = `text-slate-${num}00`;
  let isLightClass = "";
  if (num === "1") isLightClass = "text-purple-950";
  else if (num === "2") isLightClass = "text-[#2e1065]";
  else if (num === "3") isLightClass = "text-[#4c1d95]";
  else if (num === "4") isLightClass = "text-[#6b21a8]";
  else if (num === "5") isLightClass = "text-[#8b5cf6]";

  // Clean trailing spaces and quotes
  const cleanedTrailing = trailing.replace(/"/g, "").trim();
  return `className={\`${cleanedTrailing} \${isDark ? "${isDarkClass}" : "${isLightClass}"}\`}`;
});

// Also handle remaining basic broken classes
code = code.split('className={`text-slate-500 ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}` block text-[9px] font-bold uppercase').join('className={`block text-[9px] font-bold uppercase ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}`}');
code = code.split('className={`text-slate-500 ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}` text-xs uppercase tracking-wider').join('className={`text-xs uppercase tracking-wider ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}`}');
code = code.split('className={`text-slate-500 ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}` text-sm font-semibold mb-1').join('className={`text-sm font-semibold mb-1 ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}`}');
code = code.split('className={`text-slate-500 ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}` mb-1 uppercase tracking-wider font-bold').join('className={`mb-1 uppercase tracking-wider font-bold ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}`}');
code = code.split('className={`text-slate-500 ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}` italic mt-4 block').join('className={`italic mt-4 block ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}`}');
code = code.split('className={`text-slate-500 ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}` font-mono mt-4 block').join('className={`font-mono mt-4 block ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}`}');

// 3. Fix the template literal errors where the ternary ended up in brackets like: bg-[isDark ? '#c084fc' : '#7e22ce']
// We want to replace these with actual dynamic classes.
code = code.split('bg-[isDark ? \'#c084fc\' : \'#7e22ce\']/10').join('${isDark ? "bg-purple-500/10" : "bg-purple-100"}');
code = code.split('bg-[isDark ? \'#c084fc\' : \'#7e22ce\']').join('${isDark ? "bg-purple-600" : "bg-purple-600"}');
code = code.split('border-[isDark ? \'#c084fc\' : \'#7e22ce\']/20').join('${isDark ? "border-purple-500/20" : "border-purple-200"}');
code = code.split('border-[isDark ? \'#c084fc\' : \'#7e22ce\']').join('${isDark ? "border-purple-500/30" : "border-purple-300"}');
code = code.split('text-[isDark ? \'#c084fc\' : \'#7e22ce\']').join('${isDark ? "text-purple-300" : "text-purple-700"}');
code = code.split('hover:border-[isDark ? \'#c084fc\' : \'#7e22ce\']/40').join('${isDark ? "hover:border-purple-500/40" : "hover:border-purple-300/40"}');
code = code.split('shadow-[isDark ? \'#c084fc\' : \'#7e22ce\']/15').join('${isDark ? "shadow-purple-500/15" : "shadow-purple-700/15"}');
code = code.split('shadow-[isDark ? \'#c084fc\' : \'#7e22ce\']/10').join('${isDark ? "shadow-purple-500/10" : "shadow-purple-700/10"}');

// 4. Clean up any literal quotes inside JSX where brackets are needed
code = code.split('className={`text-slate-500 ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}`').join('className={`text-slate-500 ${isDark ? "text-slate-500" : "text-[#8b5cf6]"}`}');

fs.writeFileSync(filePath, code, "utf8");
console.log("Repair completed!");
