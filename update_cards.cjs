const fs = require('fs');
let code = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');
const search1 = `                        {/* Status bar side */}`;
const replace1 = `                        {req.coverImage && (
                          <div className="w-full h-24 mb-3 rounded-md overflow-hidden relative border border-[#1e1b29]">
                            <img src={req.coverImage} className="w-full h-full object-cover" alt="Cover" />
                          </div>
                        )}
                        {/* Status bar side */}`;

code = code.split(search1).join(replace1);
fs.writeFileSync('src/components/AdminDashboard.tsx', code);
