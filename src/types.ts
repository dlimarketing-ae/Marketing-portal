export interface AttachedFile {
  name: string;
  type: string;
  size: number;
  content: string; // Base64 data URL
}

export interface MarketingRequest {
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
  companyName: string; // Added company name field
  coverImage?: string; // Added cover image for thumbnails
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  requestId: string;
}

export type AdminProfile = string;

export interface AdminUser {
  profile: AdminProfile;
  name: string;
  avatar: string;
  password?: string;
  role?: string;
  avatarUrl?: string;
  avatarType?: "initials" | "image";
}

export interface CompanyBrand {
  id: string;
  name: string;
  logoUrl?: string; // fallback
  logoContent: string; // Custom SVG string or visual description
  guidelines: string; // Guidelines markdown/text
  createdAt: string;
  logoZipName?: string;
  logoZipContent?: string; // Base64 content
  guidelinesPdfName?: string;
  guidelinesPdfContent?: string; // Base64 content
}

export interface AppSettings {
  softwareLogoSvg: string;
  softwareName: string;
  contactInfo?: {
    email: string;
    phone: string;
    office: string;
    notes: string;
  };
}
