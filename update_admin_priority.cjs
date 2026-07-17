const fs = require('fs');
let code = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');

const search = `                      {/* Priority Warning comments */}
                      {activeRequest.priority && (
                        <div className="p-3 bg-amber-950/20 border border-amber-900/30 rounded-xl text-xs text-slate-300 space-y-1">
                          <p className="font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1 text-[9px]">
                            <AlertCircle size={12} /> Priority Reason Justification
                          </p>
                          <p className="italic font-light leading-relaxed">{activeRequest.priorityComment}</p>
                        </div>
                      )}`;

const replace = `                      {/* Priority Warning comments */}
                      {activeRequest.priority && (
                        <div className="p-3 bg-amber-950/20 border border-amber-900/30 rounded-xl text-xs text-slate-300 space-y-2">
                          {activeRequest.deadline && (
                            <div>
                              <p className="font-bold text-red-400 uppercase tracking-wider flex items-center gap-1 text-[9px]">
                                <AlertCircle size={12} /> Requested Deadline
                              </p>
                              <p className="font-semibold text-slate-200 mt-0.5">{new Date(activeRequest.deadline).toLocaleDateString()}</p>
                            </div>
                          )}
                          <div>
                            <p className="font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1 text-[9px]">
                              <AlertCircle size={12} /> Priority Reason Justification
                            </p>
                            <p className="italic font-light leading-relaxed mt-0.5">{activeRequest.priorityComment}</p>
                          </div>
                        </div>
                      )}`;

code = code.split(search).join(replace);
fs.writeFileSync('src/components/AdminDashboard.tsx', code);
