import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let lines = fs.readFileSync(filePath, "utf8").split("\n");

console.log("Analyzing file for quote/interpolation issues...");

let fixedCount = 0;

for (let i = 0; i < lines.length; i++) {
  let line = lines[i];

  // Fix 1: className="... isDark ? "A" : "B" ..." -> Convert to template literal
  if (line.includes('className="') && line.includes('isDark ? "')) {
    let match = line.match(/className="([^"]+)"/);
    // Wait, since there are double quotes inside the class, a standard regex will stop at the first double quote
    // Let's find index of className=" and the very last " on the line
    let idx = line.indexOf('className="');
    let lastIdx = line.lastIndexOf('"');
    if (idx !== -1 && lastIdx > idx + 11) {
      let content = line.substring(idx + 11, lastIdx);
      
      // Let's replace any instances of: isDark ? "something" : "other"
      // with: ${isDark ? "something" : "other"}
      content = content.replace(/isDark \? "([^"]+)" : "([^"]+)"/g, '${isDark ? "$1" : "$2"}');
      content = content.replace(/isDark \? '([^']+)' : '([^']+)'/g, '${isDark ? "$1" : "$2"}');
      
      let newLine = line.substring(0, idx) + 'className={`' + content + '`}' + line.substring(lastIdx + 1);
      lines[i] = newLine;
      fixedCount++;
      continue;
    }
  }

  // Fix 2: className={`... "${isDark ? ...}" ...`} or nested double quotes
  if (line.includes("className={`") && line.includes('"${isDark ?')) {
    line = line.replace(/"\${isDark \? '([^']+)' : '([^']+)'}"/g, "${isDark ? '$1' : '$2'}");
    line = line.replace(/"\${isDark \? "([^"]+)" : "([^"]+)"}"/g, "${isDark ? '$1' : '$2'}");
    lines[i] = line;
    fixedCount++;
  }

  // Fix 3: "${isDark ? "bg-purple-600" : "bg-purple-600"}" inside template
  if (line.includes('"${isDark ?')) {
    line = line.replace(/"\${isDark \? "([^"]+)" : "([^"]+)"}"/g, "${isDark ? '$1' : '$2'}");
    line = line.replace(/"\${isDark \? '([^']+)' : '([^']+)'}"/g, "${isDark ? '$1' : '$2'}");
    lines[i] = line;
    fixedCount++;
  }
}

// Write file
fs.writeFileSync(filePath, lines.join("\n"), "utf8");
console.log(`Finished healing quotes! Corrected ${fixedCount} lines.`);
