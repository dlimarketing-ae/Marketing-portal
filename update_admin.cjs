const fs = require('fs');
let code = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');
const search = `                      {/* Priority Warning comments */}`;
const replace = `                      {/* Cover Image Section */}
                      <div className="space-y-2 pt-2">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Thumbnail Cover</span>
                        <div className={\`p-4 \${isDark ? "bg-[#0c071b]" : "bg-white"} border \${isDark ? "border-purple-950/20" : "border-purple-100"} rounded-xl\`}>
                          {activeRequest.coverImage ? (
                            <div className="relative group overflow-hidden rounded-lg">
                              <img src={activeRequest.coverImage} alt="Cover Thumbnail" className="w-full h-32 object-cover rounded-lg" />
                              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <label className="cursor-pointer flex items-center gap-2 text-white bg-black/50 px-3 py-1.5 rounded-lg hover:bg-black transition-colors text-xs font-semibold">
                                  <Upload size={14} /> Change Cover
                                  <input type="file" accept="image/*" className="hidden" onChange={handleCoverUpload} disabled={isUploadingCover} />
                                </label>
                              </div>
                            </div>
                          ) : (
                            <label className={\`flex flex-col items-center justify-center p-6 border-2 border-dashed \${isDark ? "border-slate-800 hover:border-purple-500/50 hover:bg-purple-950/10" : "border-slate-200 hover:border-purple-300 hover:bg-purple-50"} rounded-lg transition-all cursor-pointer\`}>
                              <Image size={24} className={isDark ? "text-slate-600 mb-2" : "text-slate-400 mb-2"} />
                              <span className="text-xs font-medium text-slate-400">
                                {isUploadingCover ? "Uploading..." : "Click to upload cover thumbnail"}
                              </span>
                              <input type="file" accept="image/*" className="hidden" onChange={handleCoverUpload} disabled={isUploadingCover} />
                            </label>
                          )}
                        </div>
                      </div>

                      {/* Priority Warning comments */}`;

code = code.split(search).join(replace);
fs.writeFileSync('src/components/AdminDashboard.tsx', code);
