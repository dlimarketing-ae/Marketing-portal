const fs = require('fs');
let code = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');

const search = `                        <div>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Department & Position</span>
                          <span className={\`font-medium block mt-0.5 \${isDark ? "text-slate-200" : "text-[#2e1065]"}\`}>{activeRequest.department} ({activeRequest.position || "Staff"})</span>
                        </div>
                      </div>`;

const replace = `                        <div>
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Department</span>
                          <span className={\`font-medium block mt-0.5 \${isDark ? "text-slate-200" : "text-[#2e1065]"}\`}>{activeRequest.department}</span>
                        </div>
                        <div className="col-span-2">
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Scope of Work</span>
                          <span className={\`font-medium inline-block mt-1 px-2.5 py-1 rounded-md text-[10px] uppercase font-bold tracking-wider \${isDark ? "bg-purple-900/30 text-purple-300 border border-purple-800/50" : "bg-purple-100 text-purple-700 border border-purple-200"}\`}>{activeRequest.position || "Not Specified"}</span>
                        </div>
                      </div>`;

code = code.split(search).join(replace);
fs.writeFileSync('src/components/AdminDashboard.tsx', code);
