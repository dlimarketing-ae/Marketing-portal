import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let code = fs.readFileSync(filePath, "utf8");

console.log("Reverting AdminDashboard.tsx class names to original stable form...");

// Let's find any occurrences of className={`...`} and change them back to className="..."
// For safety, we can match className={`...`} and replace it with double quotes if there are unmatched quotes.
// Let's do a line-by-line reversion for lines that contain compilation errors

let lines = code.split("\n");
for (let i = 0; i < lines.length; i++) {
  let line = lines[i];
  
  if (line.includes("className={`") || line.includes("className={")) {
    // Revert the line to use clean classes depending on isDark or revert to original class if possible
    // Let's replace the template expression back to a stable className=" ... "
    let idx = line.indexOf("className={`");
    if (idx === -1) idx = line.indexOf("className={");
    
    let lastIdx = line.lastIndexOf("}`");
    if (lastIdx === -1) lastIdx = line.lastIndexOf("}");
    
    if (idx !== -1 && lastIdx > idx) {
      let inner = line.substring(idx + 11, lastIdx);
      // Clean up any nested interpolations to keep them simple
      inner = inner.replace(/\${isDark \? 'bg-\[#140e2b\]' : 'bg-\[#faf6ff\]'}/g, "bg-[#1c1e27]");
      inner = inner.replace(/\${isDark \? 'bg-\[#0c071b\]' : 'bg-white'}/g, "bg-[#13151a]");
      inner = inner.replace(/\${isDark \? 'border-purple-950\/40' : 'border-purple-150'}/g, "border-[#2a2d3a]");
      inner = inner.replace(/\${isDark \? 'border-purple-950\/20' : 'border-purple-100'}/g, "border-[#21242f]");
      inner = inner.replace(/\${isDark \? 'bg-purple-600' : 'bg-purple-600'}/g, "bg-[#dffe5e]");
      inner = inner.replace(/\${isDark \? 'text-purple-300' : 'text-purple-700'}/g, "text-[#dffe5e]");
      inner = inner.replace(/isDark \? '#c084fc' : '#7e22ce'/g, "#dffe5e");
      
      // Remove backticks and convert back to double-quoted className
      inner = inner.replace(/`/g, "").replace(/{/g, "").replace(/}/g, "").replace(/\$/g, "");
      
      let newLine = line.substring(0, idx) + 'className="' + inner + '"' + line.substring(lastIdx + 2);
      // Ensure we don't have dual quotes
      newLine = newLine.replace(/""/g, '"').replace(/"">/g, '">');
      lines[i] = newLine;
    }
  }
}

// Write the reverted code
fs.writeFileSync(filePath, lines.join("\n"), "utf8");
console.log("Reverted class names. Running linter to see status...");
