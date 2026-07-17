const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

// Update POST /api/requests
code = code.replace(
  'const { type, email, name, department, position, companyName, details, files, priority, priorityComment } = req.body;',
  'const { type, email, name, department, position, companyName, details, files, priority, priorityComment, deadline } = req.body;'
);

code = code.replace(
  'priorityComment: priorityComment || "",',
  'priorityComment: priorityComment || "",\n        deadline: deadline || undefined,'
);

// Update PATCH /api/requests/:id
code = code.replace(
  'const { status, notes, priority, priorityComment, assignedTo, companyName, name, department, details, type, coverImage } = req.body;',
  'const { status, notes, priority, priorityComment, assignedTo, companyName, name, department, details, type, coverImage, deadline } = req.body;'
);

code = code.replace(
  'if (coverImage !== undefined) requests[requestIndex].coverImage = coverImage;',
  'if (coverImage !== undefined) requests[requestIndex].coverImage = coverImage;\n    if (deadline !== undefined) requests[requestIndex].deadline = deadline;'
);

fs.writeFileSync('server.ts', code);
