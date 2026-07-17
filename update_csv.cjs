const fs = require('fs');
let code = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');

const search = `    const headers = ["Company Name", "Requester", "Email", "Department", "Scope of Work", "Work Type", "Created Date", "Priority", "Status", "Assigned Admin", "Admin Notes"];
    
    const rows = filteredDashboardRequests.map((req) => [
      req.companyName,
      req.name,
      req.email,
      req.department,
      req.position,
      req.type,
      new Date(req.createdAt).toLocaleString(),
      req.priority ? "Yes" : "No",
      req.status,
      req.assignedTo || "Unassigned",
      req.notes || ""
    ]);`;

const replace = `    const headers = ["Company Name", "Requester", "Email", "Department", "Scope of Work", "Work Type", "Created Date", "Deadline", "Priority", "Status", "Assigned Admin", "Admin Notes"];
    
    const rows = filteredDashboardRequests.map((req) => [
      req.companyName,
      req.name,
      req.email,
      req.department,
      req.position,
      req.type,
      new Date(req.createdAt).toLocaleString(),
      req.deadline ? new Date(req.deadline).toLocaleDateString() : "N/A",
      req.priority ? "Yes" : "No",
      req.status,
      req.assignedTo || "Unassigned",
      req.notes || ""
    ]);`;

code = code.split(search).join(replace);
fs.writeFileSync('src/components/AdminDashboard.tsx', code);
