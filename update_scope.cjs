const fs = require('fs');
let code = fs.readFileSync('src/components/RequestForm.tsx', 'utf8');

const searchLabel = `<label className={\`text-[9px] uppercase tracking-widest font-bold ml-1 flex items-center gap-1.5 \${isDark ? "text-slate-400" : "text-[#5d5674]"}\`}>
                          <Briefcase size={11} className="text-purple-500" />
                          Scope of Work
                        </label>`;
const replaceLabel = `<label className={\`text-[9px] uppercase tracking-widest font-bold ml-1 flex items-center gap-1.5 \${isDark ? "text-slate-400" : "text-[#5d5674]"}\`}>
                          <Briefcase size={11} className="text-purple-500" />
                          Scope of Work <span className="text-purple-500">*</span>
                        </label>`;
code = code.split(searchLabel).join(replaceLabel);

const searchSubmit = `if (!name || !email || !companyName || !department || !type || !details) {
      setError("Please fill in all required fields.");
      return;
    }`;
const replaceSubmit = `if (!name || !email || !companyName || !department || !position || !type || !details) {
      setError("Please fill in all required fields.");
      return;
    }`;
code = code.split(searchSubmit).join(replaceSubmit);

fs.writeFileSync('src/components/RequestForm.tsx', code);
