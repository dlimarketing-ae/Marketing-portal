const fs = require('fs');
let code = fs.readFileSync('src/components/RequestForm.tsx', 'utf8');

const search = `<select
                        id="type-input"
                        required
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className={\`rounded-xl px-4 py-3 text-xs focus:outline-none w-full transition-all border appearance-none \${
                          isDark 
                            ? "bg-black border-purple-950/50 focus:border-purple-500 text-white placeholder:text-slate-700" 
                            : "bg-[#fbfafd] border-purple-100 focus:border-purple-600 text-[#1e1b29] placeholder:text-[#ab9fcc]"
                        }\`}
                      >
                        <option value="" disabled hidden>Select Type of Work</option>
                        <option value="Print">Print</option>
                        <option value="Digital">Digital</option>
                      </select>`;

const replace = `<input
                        id="type-input"
                        type="text"
                        required
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        placeholder="e.g. Brochure, Landing Page, Billboard"
                        className={\`rounded-xl px-4 py-3 text-xs focus:outline-none w-full transition-all border \${
                          isDark 
                            ? "bg-black border-purple-950/50 focus:border-purple-500 text-white placeholder:text-slate-700" 
                            : "bg-[#fbfafd] border-purple-100 focus:border-purple-600 text-[#1e1b29] placeholder:text-[#ab9fcc]"
                        }\`}
                      />`;

code = code.split(search).join(replace);
fs.writeFileSync('src/components/RequestForm.tsx', code);
