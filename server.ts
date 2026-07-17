import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

interface AttachedFile {
  name: string;
  type: string;
  size: number;
  content: string; // Base64 data url or raw base64
}

interface MarketingRequest {
  id: string;
  type: string;
  email: string;
  name: string;
  department: string;
  position: string;
  details: string;
  createdAt: string;
  status: "Pending" | "In Progress" | "Completed" | "On Hold";
  files: AttachedFile[];
  notes?: string;
  priority: boolean;
  priorityComment?: string;
  deadline?: string;
  assignedTo?: string | null;
  companyName: string; // Added company name
  coverImage?: string; // Added cover image
}

interface AppNotification {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  requestId: string;
}

interface CompanyBrand {
  id: string;
  name: string;
  logoContent: string; // SVG or custom HTML/styles representing logo
  guidelines: string; // markdown or text description
  createdAt: string;
  logoZipName?: string;
  logoZipContent?: string;
  guidelinesPdfName?: string;
  guidelinesPdfContent?: string;
}

interface AdminUser {
  profile: string;
  name: string;
  avatar: string;
  password?: string;
  role?: string;
  avatarUrl?: string;
  avatarType?: string;
  metrics?: any;
}

// In-memory data store with high-fidelity sample data
let requests: MarketingRequest[] = [
  {
    id: "REQ-2026-001",
    type: "Social Media Campaign",
    email: "sarah.finance@company.com",
    name: "Sarah Jenkins",
    department: "Finance",
    position: "Senior Financial Analyst",
    companyName: "Acme FinTech",
    details: "We need high-end minimalist graphics for our Q2 earnings report highlight reel on LinkedIn. The graphics should feel premium and communicate steady growth, focusing on key percentage metrics.",
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    status: "In Progress",
    files: [
      {
        name: "Q2_Earnings_Draft.pdf",
        type: "application/pdf",
        size: 1420000,
        content: "data:application/pdf;base64,JVBERi0xLjQK..."
      }
    ],
    notes: "Assigned to Shahin. Visual style is ultra-minimal slate.",
    priority: true,
    priorityComment: "We need this urgently before the LinkedIn live release date!",
    assignedTo: "shahin"
  },
  {
    id: "REQ-2026-002",
    type: "Employer Branding Banner",
    email: "david.hr@company.com",
    name: "David Vance",
    department: "HR & Talent Acquisition",
    position: "Director of Talent Acquisition",
    companyName: "Nexus Global",
    details: "Requesting a clean, luxury style roll-up banner design and digital headers for our upcoming Elite Tech Careers Summit. It should incorporate our brand red and white color scheme elegantly.",
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), // 3 hours ago
    status: "Pending",
    files: [],
    notes: "",
    priority: false,
    priorityComment: "",
    assignedTo: null
  }
];

let notifications: AppNotification[] = [
  {
    id: "NOT-001",
    title: "New Request Submitted",
    message: "Sarah Jenkins (Finance) requested Social Media Campaign.",
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    read: true,
    requestId: "REQ-2026-001"
  },
  {
    id: "NOT-002",
    title: "New Request Submitted",
    message: "David Vance (HR & Talent Acquisition) requested Employer Branding Banner.",
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    read: false,
    requestId: "REQ-2026-002"
  }
];

// Initial company guidelines list
let companies: CompanyBrand[] = [
  {
    id: "COMP-001",
    name: "Acme FinTech",
    logoContent: `<svg viewBox="0 0 100 100" class="w-10 h-10 text-emerald-500 fill-current"><rect x="15" y="15" width="70" height="70" rx="15" stroke="currentColor" stroke-width="6" fill="none"/><circle cx="50" cy="50" r="18" fill="currentColor"/></svg>`,
    guidelines: `ACME FINTECH BRAND STYLE GUIDE
==============================

1. COLOR PALETTE
- Emerald Accent: #10b981 (Primary Brand)
- Slate Dark: #0f172a
- Silver Cream: #f8fafc

2. TYPOGRAPHY
- Headings: Inter Bold (Tracking -0.02em)
- Body: Inter Light (Line-height 1.6)

3. LOGO USAGE
Always place the emerald badge on light backgrounds. Never rotate.`,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    logoZipName: "Acme_FinTech_Logos.zip",
    logoZipContent: "data:application/zip;base64,UEsDBAoAAAAAAAMA",
    guidelinesPdfName: "Acme_FinTech_Guidelines.pdf",
    guidelinesPdfContent: "data:application/pdf;base64,JVBERi0xLjQKMSAwIG9iagogIDw8IC9LaW5kcyAvUGFnZXMgPj4KZW5kb2JqCnRyYWlsZXIKICA8PCAvUm9vdCAxIDAgUiA+PgolRU9GCg=="
  },
  {
    id: "COMP-002",
    name: "Nexus Global",
    logoContent: `<svg viewBox="0 0 100 100" class="w-10 h-10 text-sky-500 fill-current"><polygon points="50,15 85,75 15,75" stroke="currentColor" stroke-width="6" fill="none"/><circle cx="50" cy="55" r="12" fill="currentColor"/></svg>`,
    guidelines: `NEXUS GLOBAL STYLE GUIDE
========================

1. COLOR PALETTE
- Sky Blue: #0ea5e9
- Cosmic Black: #030712
- Pearl Gray: #e2e8f0

2. TYPOGRAPHY
- Headings: Space Grotesk (Tech Vibe)
- Body: Roboto or Inter

3. SPACING & GRIDS
- Default layout grids must maintain 24px inner margins on all collateral cards.`,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    logoZipName: "Nexus_Global_Logos.zip",
    logoZipContent: "data:application/zip;base64,UEsDBAoAAAAAAAMA",
    guidelinesPdfName: "Nexus_Global_Guidelines.pdf",
    guidelinesPdfContent: "data:application/pdf;base64,JVBERi0xLjQKMSAwIG9iagogIDw8IC9LaW5kcyAvUGFnZXMgPj4KZW5kb2JqCnRyYWlsZXIKICA8PCAvUm9vdCAxIDAgUiA+PgolRU9GCg=="
  },
  {
    id: "COMP-003",
    name: "Elite Tech Careers",
    logoContent: `<svg viewBox="0 0 100 100" class="w-10 h-10 text-indigo-500"><path d="M20,30 L80,30 L50,75 Z" fill="none" stroke="currentColor" stroke-width="8" stroke-linejoin="round"/></svg>`,
    guidelines: `ELITE TECH CAREERS GUIDELINES
=============================

1. LOGO CLEAR SPACE
Provide 32px of blank margin on all sides of the central triangle logo.

2. COLOR SCHEME
- Royal Indigo: #6366f1
- Pure Slate: #475569

3. BRAND ASSETS RULE
All recruitment banners should carry the secondary pill indicator at the top left.`,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    logoZipName: "Elite_Tech_Logos.zip",
    logoZipContent: "data:application/zip;base64,UEsDBAoAAAAAAAMA",
    guidelinesPdfName: "Elite_Tech_Guidelines.pdf",
    guidelinesPdfContent: "data:application/pdf;base64,JVBERi0xLjQKMSAwIG9iagogIDw8IC9LaW5kcyAvUGFnZXMgPj4KZW5kb2JqCnRyYWlsZXIKICA8PCAvUm9vdCAxIDAgUiA+PgolRU9GCg=="
  }
];

// In-memory admin credentials and profiles
let admins: AdminUser[] = [
  {
    profile: "nabeel",
    name: "Nabeel Ahamed",
    avatar: "N",
    password: "nabz2025#",
    role: "Senior Creative Visualiser",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    metrics: {
      interviewsPct: 75,
      hiredPct: 55,
      projectTimePct: 82,
      totalRequests: 84,
      assignedRequests: 62,
      completedRequests: 215,
      salesGrowth: 72.5,
      numSales: 2487,
      totalRevenue: 35.8,
      performanceData: [
        { month: "May", value: 42 },
        { month: "Jun", value: 31 },
        { month: "Jul", value: 39 },
        { month: "Aug", value: 34, isHighlighted: true },
        { month: "Sep", value: 28 },
        { month: "Oct", value: 33 },
        { month: "Nov", value: 41 },
        { month: "Dec", value: 26 }
      ],
      requestGraphData: [
        { name: "Day 1", value: 20 },
        { name: "Day 2", value: 26 },
        { name: "Day 3", value: 22 },
        { name: "Day 4", value: 29 },
        { name: "Day 5", value: 24 },
        { name: "Day 6", value: 31 },
        { name: "Day 7", value: 25 },
        { name: "Day 8", value: 28 },
        { name: "Day 9", value: 23 },
        { name: "Day 10", value: 29 },
        { name: "Day 11", value: 25 }
      ],
      teamProgressNabeel: 2510,
      teamProgressShahin: 1940,
      teamProgressPending: 1380,
      requestsByCompany: [30, 50, 20, 70, 35, 90, 45, 80, 55, 99, 40],
      teamCompletedPct: 68,
      teamCompletedTickets: 6820,
      sparklineData: [
        { name: "a", value: 12 },
        { name: "b", value: 17 },
        { name: "c", value: 10 },
        { name: "d", value: 16 },
        { name: "e", value: 13 },
        { name: "f", value: 21 },
        { name: "g", value: 17 },
        { name: "h", value: 24 }
      ],
      adminOtherCollected: 14200
    }
  },
  {
    profile: "shahin",
    name: "Muhammed Shahin",
    avatar: "S",
    password: "shayn42work",
    role: "Lead Brand UI/UX Specialist",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    metrics: {
      interviewsPct: 65,
      hiredPct: 45,
      projectTimePct: 78,
      totalRequests: 78,
      assignedRequests: 56,
      completedRequests: 203,
      salesGrowth: 70.8,
      numSales: 2343,
      totalRevenue: 30.9,
      performanceData: [
        { month: "May", value: 38 },
        { month: "Jun", value: 28 },
        { month: "Jul", value: 34 },
        { month: "Aug", value: 31, isHighlighted: true },
        { month: "Sep", value: 24 },
        { month: "Oct", value: 29 },
        { month: "Nov", value: 37 },
        { month: "Dec", value: 21 }
      ],
      requestGraphData: [
        { name: "Day 1", value: 18 },
        { name: "Day 2", value: 24 },
        { name: "Day 3", value: 20 },
        { name: "Day 4", value: 27 },
        { name: "Day 5", value: 22 },
        { name: "Day 6", value: 28 },
        { name: "Day 7", value: 23 },
        { name: "Day 8", value: 25 },
        { name: "Day 9", value: 20 },
        { name: "Day 10", value: 26 },
        { name: "Day 11", value: 22 }
      ],
      teamProgressNabeel: 2487,
      teamProgressShahin: 1828,
      teamProgressPending: 1463,
      requestsByCompany: [22, 45, 15, 65, 30, 85, 40, 75, 50, 95, 35],
      teamCompletedPct: 64,
      teamCompletedTickets: 6418,
      sparklineData: [
        { name: "a", value: 10 },
        { name: "b", value: 15 },
        { name: "c", value: 8 },
        { name: "d", value: 14 },
        { name: "e", value: 11 },
        { name: "f", value: 19 },
        { name: "g", value: 15 },
        { name: "h", value: 22 }
      ],
      adminOtherCollected: 12561
    }
  },
  {
    profile: "lora",
    name: "Lora Piterson",
    avatar: "L",
    password: "lora2026#",
    role: "UX/UI Designer",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    metrics: {
      interviewsPct: 80,
      hiredPct: 60,
      projectTimePct: 85,
      totalRequests: 92,
      assignedRequests: 71,
      completedRequests: 245,
      salesGrowth: 74.2,
      numSales: 2965,
      totalRevenue: 42.5,
      performanceData: [
        { month: "May", value: 48 },
        { month: "Jun", value: 35 },
        { month: "Jul", value: 44 },
        { month: "Aug", value: 38, isHighlighted: true },
        { month: "Sep", value: 32 },
        { month: "Oct", value: 37 },
        { month: "Nov", value: 46 },
        { month: "Dec", value: 30 }
      ],
      requestGraphData: [
        { name: "Day 1", value: 22 },
        { name: "Day 2", value: 28 },
        { name: "Day 3", value: 24 },
        { name: "Day 4", value: 32 },
        { name: "Day 5", value: 27 },
        { name: "Day 6", value: 34 },
        { name: "Day 7", value: 29 },
        { name: "Day 8", value: 31 },
        { name: "Day 9", value: 26 },
        { name: "Day 10", value: 33 },
        { name: "Day 11", value: 28 }
      ],
      teamProgressNabeel: 2800,
      teamProgressShahin: 2100,
      teamProgressPending: 1600,
      requestsByCompany: [35, 55, 25, 75, 40, 95, 50, 85, 60, 105, 45],
      teamCompletedPct: 72,
      teamCompletedTickets: 7240,
      sparklineData: [
        { name: "a", value: 14 },
        { name: "b", value: 19 },
        { name: "c", value: 12 },
        { name: "d", value: 18 },
        { name: "e", value: 15 },
        { name: "f", value: 24 },
        { name: "g", value: 19 },
        { name: "h", value: 28 }
      ],
      adminOtherCollected: 16800
    }
  }
];

// App global settings (Default brand assets)
let appSettings = {
  softwareLogoSvg: `<svg
        viewBox="0 0 90 50"
        className="h-10 w-auto text-[#e53e51]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 28 13 C 14 13 10 25 10 25 C 10 25 14 37 28 37 C 42 37 48 25 48 25 C 48 25 54 13 68 13 C 82 13 86 25 86 25 C 86 25 82 37 68 37 C 54 37 48 25 48 25 C 48 25 42 13 28 13 Z"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>`,
  softwareName: "Marketing Connect",
  contactInfo: {
    email: "muhammed.shahin@dli.ae",
    phone: "+1 (555) 019-2834",
    office: "Creative Headquarters, Floor 4",
    notes: "Connect with our design team for immediate escalation or bespoke brand requisition designs."
  }
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parsing with large limits to support file attachment uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // API Endpoints

  // Requests GET
  app.get("/api/requests", (req, res) => {
    res.json({ success: true, data: requests });
  });

  // Requests POST
  app.post("/api/requests", (req, res) => {
    try {
      const { type, email, name, department, position, companyName, details, files, priority, priorityComment, deadline } = req.body;

      if (!type || !email || !name || !department || !companyName || !details) {
        return res.status(400).json({ success: false, error: "Missing required fields" });
      }

      const newId = `REQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const newRequest: MarketingRequest = {
        id: newId,
        type,
        email,
        name,
        department,
        position: position || "N/A",
        companyName,
        details,
        createdAt: new Date().toISOString(),
        status: "Pending",
        files: files || [],
        priority: !!priority,
        priorityComment: priorityComment || "",
        deadline: deadline || undefined,
        assignedTo: null
      };

      requests.unshift(newRequest);

      // Create admin notification
      const newNotification: AppNotification = {
        id: `NOT-${Math.floor(100000 + Math.random() * 900000)}`,
        title: "New Work Request",
        message: `${name} (${companyName}) requested: ${type}`,
        createdAt: new Date().toISOString(),
        read: false,
        requestId: newId
      };
      notifications.unshift(newNotification);

      res.status(201).json({ success: true, data: newRequest });
    } catch (error: any) {
      console.error("Error creating request:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Requests PATCH
  app.patch("/api/requests/:id", (req, res) => {
    const { id } = req.params;
    const { status, notes, priority, priorityComment, assignedTo, companyName, name, department, details, type, coverImage, deadline } = req.body;

    const requestIndex = requests.findIndex((r) => r.id === id);
    if (requestIndex === -1) {
      return res.status(404).json({ success: false, error: "Request not found" });
    }

    const previousAssignee = requests[requestIndex].assignedTo;

    if (status) requests[requestIndex].status = status;
    if (notes !== undefined) requests[requestIndex].notes = notes;
    if (priority !== undefined) requests[requestIndex].priority = !!priority;
    if (priorityComment !== undefined) requests[requestIndex].priorityComment = priorityComment;
    if (coverImage !== undefined) requests[requestIndex].coverImage = coverImage;
    if (deadline !== undefined) requests[requestIndex].deadline = deadline;
    
    let emailSentToSuperAdmin = false;
    if (assignedTo !== undefined) {
      requests[requestIndex].assignedTo = assignedTo;
      // Trigger copy to Shahin if assigned to an admin (non-null)
      if (assignedTo && assignedTo !== previousAssignee) {
        const reqObj = requests[requestIndex];
        console.log(`
================================================================================
[SIMULATED EMAIL DISPATCH]
To: muhammed.shahin@dli.ae
Subject: [ASSIGNED] Creative Brief: ${reqObj.type} - Assigned to ${assignedTo}
Body:
  Hello Shahin,
  
  The following work request has been assigned to ${assignedTo}.
  
  Details:
  - Client Company: ${reqObj.companyName}
  - Requester: ${reqObj.name} (${reqObj.email})
  - Department: ${reqObj.department}
  - Brief Details: ${reqObj.details}
  - Date Submitted: ${reqObj.createdAt}
  - Priority: ${reqObj.priority ? "HIGH" : "STANDARD"}
  
  Attachments (${reqObj.files?.length || 0} files):
  ${(reqObj.files || []).map(f => `  * ${f.name} (${Math.round(f.size/1024)} KB)`).join("\n") || "  None"}
  
================================================================================
        `);
        emailSentToSuperAdmin = true;
      }
    }
    if (companyName !== undefined) requests[requestIndex].companyName = companyName;
    if (name !== undefined) requests[requestIndex].name = name;
    if (department !== undefined) requests[requestIndex].department = department;
    if (details !== undefined) requests[requestIndex].details = details;
    if (type !== undefined) requests[requestIndex].type = type;

    res.json({ success: true, data: requests[requestIndex], emailSentToSuperAdmin });
  });

  // Requests DELETE
  app.delete("/api/requests/:id", (req, res) => {
    const { id } = req.params;
    const requestIndex = requests.findIndex((r) => r.id === id);
    if (requestIndex === -1) {
      return res.status(404).json({ success: false, error: "Request not found" });
    }
    requests.splice(requestIndex, 1);
    res.json({ success: true, message: "Request deleted successfully" });
  });

  // Notifications GET
  app.get("/api/notifications", (req, res) => {
    res.json({ success: true, data: notifications });
  });

  // Notifications Read-All
  app.post("/api/notifications/read-all", (req, res) => {
    notifications = notifications.map((n) => ({ ...n, read: true }));
    res.json({ success: true });
  });

  // Settings Endpoints
  app.get("/api/settings", (req, res) => {
    res.json({ success: true, data: appSettings });
  });

  app.post("/api/settings", (req, res) => {
    const { softwareLogoSvg, softwareName, contactInfo } = req.body;
    if (softwareLogoSvg !== undefined) appSettings.softwareLogoSvg = softwareLogoSvg;
    if (softwareName !== undefined) appSettings.softwareName = softwareName;
    if (contactInfo !== undefined) appSettings.contactInfo = contactInfo;
    res.json({ success: true, data: appSettings });
  });

  app.put("/api/settings", (req, res) => {
    const { softwareLogoSvg, softwareName, contactInfo } = req.body;
    if (softwareLogoSvg !== undefined) appSettings.softwareLogoSvg = softwareLogoSvg;
    if (softwareName !== undefined) appSettings.softwareName = softwareName;
    if (contactInfo !== undefined) appSettings.contactInfo = contactInfo;
    res.json({ success: true, data: appSettings });
  });

  // Companies (Guidelines) CRUD
  app.get("/api/companies", (req, res) => {
    res.json({ success: true, data: companies });
  });

  app.post("/api/companies", (req, res) => {
    const { name, logoContent, guidelines, logoZipName, logoZipContent, guidelinesPdfName, guidelinesPdfContent } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, error: "Name is required." });
    }
    const newCompany: CompanyBrand = {
      id: `COMP-${Math.floor(1000 + Math.random() * 9000)}`,
      name,
      logoContent: logoContent || `<svg viewBox="0 0 100 100" class="w-10 h-10 text-gray-500"><rect x="20" y="20" width="60" height="60" rx="10" stroke="currentColor" stroke-width="6" fill="none"/><text x="50" y="58" font-size="24" text-anchor="middle" fill="currentColor">${name.charAt(0).toUpperCase()}</text></svg>`,
      guidelines: guidelines || "",
      createdAt: new Date().toISOString(),
      logoZipName,
      logoZipContent,
      guidelinesPdfName,
      guidelinesPdfContent
    };
    companies.push(newCompany);
    res.status(201).json({ success: true, data: newCompany });
  });

  app.put("/api/companies/:id", (req, res) => {
    const { id } = req.params;
    const { name, logoContent, guidelines, logoZipName, logoZipContent, guidelinesPdfName, guidelinesPdfContent } = req.body;
    const compIndex = companies.findIndex((c) => c.id === id);
    if (compIndex === -1) {
      return res.status(404).json({ success: false, error: "Company not found" });
    }
    if (name !== undefined) companies[compIndex].name = name;
    if (logoContent !== undefined) companies[compIndex].logoContent = logoContent;
    if (guidelines !== undefined) companies[compIndex].guidelines = guidelines;
    if (logoZipName !== undefined) companies[compIndex].logoZipName = logoZipName;
    if (logoZipContent !== undefined) companies[compIndex].logoZipContent = logoZipContent;
    if (guidelinesPdfName !== undefined) companies[compIndex].guidelinesPdfName = guidelinesPdfName;
    if (guidelinesPdfContent !== undefined) companies[compIndex].guidelinesPdfContent = guidelinesPdfContent;
    res.json({ success: true, data: companies[compIndex] });
  });

  app.delete("/api/companies/:id", (req, res) => {
    const { id } = req.params;
    const compIndex = companies.findIndex((c) => c.id === id);
    if (compIndex === -1) {
      return res.status(404).json({ success: false, error: "Company not found" });
    }
    companies.splice(compIndex, 1);
    res.json({ success: true, message: "Company guidelines removed successfully" });
  });

  // Admins CRUD
  app.get("/api/admins", (req, res) => {
    res.json({ success: true, data: admins });
  });

  app.post("/api/admins", (req, res) => {
    const { profile, name, avatar, password, role, avatarUrl } = req.body;
    if (!profile || !name || !avatar || !password) {
      return res.status(400).json({ success: false, error: "All admin fields (username, name, avatar, password) are mandatory." });
    }
    const profileSlug = profile.toLowerCase().trim().replace(/\s+/g, "-");
    const exists = admins.some((a) => a.profile === profileSlug);
    if (exists) {
      return res.status(400).json({ success: false, error: "Username already taken." });
    }
    const newAdmin: AdminUser = {
      profile: profileSlug,
      name,
      avatar,
      password,
      role: role || "UX/UI Designer",
      avatarUrl: avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      metrics: {
        interviewsPct: 65,
        hiredPct: 45,
        projectTimePct: 75,
        totalRequests: 50,
        assignedRequests: 30,
        completedRequests: 120,
        salesGrowth: 60.5,
        numSales: 1500,
        totalRevenue: 25.0,
        performanceData: [
          { month: "May", value: 20 },
          { month: "Jun", value: 15 },
          { month: "Jul", value: 25 },
          { month: "Aug", value: 30, isHighlighted: true },
          { month: "Sep", value: 18 },
          { month: "Oct", value: 22 },
          { month: "Nov", value: 28 },
          { month: "Dec", value: 15 }
        ],
        requestGraphData: [
          { name: "Day 1", value: 10 },
          { name: "Day 2", value: 15 },
          { name: "Day 3", value: 12 },
          { name: "Day 4", value: 18 },
          { name: "Day 5", value: 14 },
          { name: "Day 6", value: 20 },
          { name: "Day 7", value: 15 },
          { name: "Day 8", value: 16 },
          { name: "Day 9", value: 12 },
          { name: "Day 10", value: 18 },
          { name: "Day 11", value: 14 }
        ],
        teamProgressNabeel: 2000,
        teamProgressShahin: 1500,
        teamProgressPending: 1000,
        requestsByCompany: [15, 30, 10, 45, 20, 60, 30, 50, 35, 65, 25],
        teamCompletedPct: 60,
        teamCompletedTickets: 4000,
        sparklineData: [
          { name: "a", value: 8 },
          { name: "b", value: 12 },
          { name: "c", value: 6 },
          { name: "d", value: 11 },
          { name: "e", value: 9 },
          { name: "f", value: 15 },
          { name: "g", value: 11 },
          { name: "h", value: 18 }
        ],
        adminOtherCollected: 10000
      }
    };
    admins.push(newAdmin);
    res.status(201).json({ success: true, data: newAdmin });
  });

  app.put("/api/admins/:profile", (req, res) => {
    const { profile } = req.params;
    const { name, avatar, password, role, avatarUrl, avatarType } = req.body;

    const adminIndex = admins.findIndex((a) => a.profile === profile);
    if (adminIndex === -1) {
      return res.status(404).json({ success: false, error: "Admin profile not found." });
    }

    if (name !== undefined) admins[adminIndex].name = name;
    if (avatar !== undefined) admins[adminIndex].avatar = avatar;
    if (password !== undefined) admins[adminIndex].password = password;
    if (role !== undefined) admins[adminIndex].role = role;
    if (avatarUrl !== undefined) admins[adminIndex].avatarUrl = avatarUrl;
    if (avatarType !== undefined) admins[adminIndex].avatarType = avatarType;

    res.json({ success: true, data: admins[adminIndex] });
  });

  app.delete("/api/admins/:profile", (req, res) => {
    const { profile } = req.params;
    if (profile === "shahin") {
      return res.status(400).json({ success: false, error: "Super Admin (shahin) cannot be deleted." });
    }
    const adminIndex = admins.findIndex((a) => a.profile === profile);
    if (adminIndex === -1) {
      return res.status(404).json({ success: false, error: "Admin profile not found." });
    }
    admins.splice(adminIndex, 1);
    res.json({ success: true, message: "Admin profile deleted successfully." });
  });

  app.put("/api/admins/:profile/metrics", (req, res) => {
    const { profile } = req.params;
    const { role, avatarUrl, metrics } = req.body;

    const adminIndex = admins.findIndex((a) => a.profile === profile);
    if (adminIndex === -1) {
      return res.status(404).json({ success: false, error: "Admin profile not found." });
    }

    if (role !== undefined) admins[adminIndex].role = role;
    if (avatarUrl !== undefined) admins[adminIndex].avatarUrl = avatarUrl;
    if (metrics !== undefined) {
      admins[adminIndex].metrics = {
        ...admins[adminIndex].metrics,
        ...metrics
      };
    }

    res.json({ success: true, data: admins[adminIndex] });
  });

  app.patch("/api/admins/:profile", (req, res) => {
    const { profile } = req.params;
    const { name, avatar, password, oldPassword, role, avatarUrl } = req.body;

    const adminIndex = admins.findIndex((a) => a.profile === profile);
    if (adminIndex === -1) {
      return res.status(404).json({ success: false, error: "Admin profile not found." });
    }

    // Verify password if updating sensitive details
    if (oldPassword && admins[adminIndex].password !== oldPassword) {
      return res.status(401).json({ success: false, error: "Invalid password confirmation." });
    }

    if (name !== undefined) admins[adminIndex].name = name;
    if (avatar !== undefined) admins[adminIndex].avatar = avatar;
    if (password !== undefined) admins[adminIndex].password = password;
    if (role !== undefined) admins[adminIndex].role = role;
    if (avatarUrl !== undefined) admins[adminIndex].avatarUrl = avatarUrl;

    res.json({ success: true, data: admins[adminIndex] });
  });

  // Vite Integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server", err);
});
