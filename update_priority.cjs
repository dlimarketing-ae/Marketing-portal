const fs = require('fs');
let code = fs.readFileSync('src/components/RequestForm.tsx', 'utf8');

const search = `                        <motion.div
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-1.5"
                        >
                          <label htmlFor="priority-comment-textarea" className={\`text-[9px] uppercase tracking-wider font-bold ml-1 block \${isDark ? "text-slate-400" : "text-[#5d5674]"}\`}>
                            Priority Justification Comment <span className="text-purple-500">*</span>
                          </label>
                          <textarea
                            id="priority-comment-textarea"
                            required={priority}
                            rows={2}
                            value={priorityComment}
                            onChange={(e) => setPriorityComment(e.target.value)}
                            placeholder="State reason why this request demands priority processing..."
                            className={\`rounded-xl px-3 py-2 text-xs focus:outline-none resize-none leading-relaxed w-full transition-colors border \${
                              isDark 
                                ? "bg-black border-purple-950/50 focus:border-red-500 text-white placeholder:text-slate-700" 
                                : "bg-[#fbfafd] border-purple-100 focus:border-red-500 text-[#1e1b29] placeholder:text-[#ab9fcc]"
                            }\`}
                          />
                        </motion.div>`;

const replace = `                        <motion.div
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="space-y-3"
                        >
                          <div className="space-y-1.5">
                            <label htmlFor="deadline-input" className={\`text-[9px] uppercase tracking-wider font-bold ml-1 block \${isDark ? "text-slate-400" : "text-[#5d5674]"}\`}>
                              Requested Deadline
                            </label>
                            <input
                              id="deadline-input"
                              type="date"
                              value={deadline}
                              onChange={(e) => setDeadline(e.target.value)}
                              className={\`rounded-xl px-3 py-2 text-xs focus:outline-none w-full transition-colors border \${
                                isDark 
                                  ? "bg-black border-purple-950/50 focus:border-red-500 text-white placeholder:text-slate-700" 
                                  : "bg-[#fbfafd] border-purple-100 focus:border-red-500 text-[#1e1b29] placeholder:text-[#ab9fcc]"
                              }\`}
                            />
                          </div>
                          
                          <div className="space-y-1.5">
                            <label htmlFor="priority-comment-textarea" className={\`text-[9px] uppercase tracking-wider font-bold ml-1 block \${isDark ? "text-slate-400" : "text-[#5d5674]"}\`}>
                              Priority Justification Comment <span className="text-purple-500">*</span>
                            </label>
                            <textarea
                              id="priority-comment-textarea"
                              required={priority}
                              rows={2}
                              value={priorityComment}
                              onChange={(e) => setPriorityComment(e.target.value)}
                              placeholder="State reason why this request demands priority processing..."
                              className={\`rounded-xl px-3 py-2 text-xs focus:outline-none resize-none leading-relaxed w-full transition-colors border \${
                                isDark 
                                  ? "bg-black border-purple-950/50 focus:border-red-500 text-white placeholder:text-slate-700" 
                                  : "bg-[#fbfafd] border-purple-100 focus:border-red-500 text-[#1e1b29] placeholder:text-[#ab9fcc]"
                              }\`}
                            />
                          </div>
                        </motion.div>`;

code = code.split(search).join(replace);
fs.writeFileSync('src/components/RequestForm.tsx', code);
