export type ContentStatus = "published" | "draft" | "scheduled";

export type ContentModuleKey = "work" | "heritage" | "impact" | "news";

export interface UploadedImage {
  id: string;
  src: string;
  name: string;
  size: string;
}

export interface ContentItem {
  id: string;
  module: ContentModuleKey;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  category: string;
  status: ContentStatus;
  featuredImage: UploadedImage | null;
  seoTitle: string;
  seoDescription: string;
  updatedAt: string;
  updatedBy: string;
  scheduledFor?: string;
  meta: Record<string, string>;
}

export type CommitteeGroup = "executive" | "general";

export interface CommitteeMember {
  id: string;
  name: string;
  designation: string;
  group: CommitteeGroup;
  sortOrder: number;
  active: boolean;
  photo: UploadedImage | null;
}

export interface GalleryImage extends UploadedImage {
  title: string;
  description: string;
  category: string;
  order: number;
  uploadedAt: string;
}

export type MessageStatus = "new" | "read" | "replied" | "archived";

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  subject: string;
  message: string;
  receivedAt: string;
  status: MessageStatus;
}

export type RoleKey = "super-admin" | "administrator" | "content-manager" | "editor";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: RoleKey;
  active: boolean;
  lastLogin: string;
}

export type ActivityType = "auth" | "content" | "deletion" | "admin";

export interface ActivityEntry {
  id: string;
  type: ActivityType;
  action: string;
  target: string;
  userName: string;
  userRole: string;
  time: string;
}

export interface AboutContent {
  title: string;
  introduction: string;
  history: string;
  vision: string;
  mission: string;
  guidingPrinciples: string;
  objectives: string[];
  updatedAt: string;
}

export interface AcademyContent {
  title: string;
  subtitle: string;
  introductionOne: string;
  introductionTwo: string;
  established: string;
  location: string;
  students: string;
  grades: string;
  principal: string;
  educationContent: string;
  websiteUrl: string;
  photos: UploadedImage[];
  updatedAt: string;
}

export interface ContactSettings {
  organization: string;
  address: string;
  phone: string;
  email: string;
  socials: {
    facebook: string;
    instagram: string;
    youtube: string;
    linkedin: string;
  };
  updatedAt: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  websiteUrl: string;
  logo: UploadedImage | null;
  contactEmail: string;
  contactPhone: string;
  seoTitle: string;
  seoDescription: string;
  timezone: string;
  language: string;
  maintenanceMode: boolean;
  updatedAt: string;
}

export interface AdminState {
  members: CommitteeMember[];
  collections: Record<ContentModuleKey, ContentItem[]>;
  categories: Record<ContentModuleKey, string[]>;
  gallery: GalleryImage[];
  galleryCategories: string[];
  messages: ContactMessage[];
  users: AdminUser[];
  activities: ActivityEntry[];
  about: AboutContent;
  academy: AcademyContent;
  contact: ContactSettings;
  settings: SiteSettings;
}
