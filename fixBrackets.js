import fs from "fs";

const filePath = "src/components/AdminDashboard.tsx";
let lines = fs.readFileSync(filePath, "utf8").split("\n");

console.log("Parsing line-by-line to fix enclosed double-quote className literals...");

let fixCount = 0;
for (let i = 0; i < lines.length; i++) {
  let line = lines[i];
  
  // Find instances of className=" where there is a template literal ${ inside
  if (line.includes('className="') && line.includes('${')) {
    let idx = line.indexOf('className="');
    let lastIdx = line.lastIndexOf('"');
    
    if (idx !== -1 && lastIdx > idx + 11) {
      let content = line.substring(idx + 11, lastIdx);
      
      // Convert to curly-bracket template literal
      let newLine = line.substring(0, idx) + 'className={`' + content + '`}' + line.substring(lastIdx + 1);
      lines[i] = newLine;
      fixCount++;
    }
  }
}

fs.writeFileSync(filePath, lines.join("\n"), "utf8");
console.log(`Brackets fix complete! Corrected ${fixCount} lines.`);
