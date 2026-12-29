import {
  Building2,
  GraduationCap,
  HandHeart,
  Images,
  Landmark,
  LayoutDashboard,
  Mail,
  MapPin,
  Newspaper,
  ScrollText,
  Settings,
  Sprout,
  UserCog,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface AdminNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: "unread-messages";
}

export interface AdminNavGroup {
  label: string;
  items: AdminNavItem[];
}

export const ADMIN_NAV: AdminNavGroup[] = [
  {
    label: "Overview",
    items: [{ label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard }],
  },
  {
    label: "Website Content",
    items: [
      { label: "About Us", href: "/admin/about-us", icon: Building2 },
      { label: "Our Committee", href: "/admin/committee", icon: Users },
      { label: "Our Work", href: "/admin/our-work", icon: HandHeart },
      { label: "Buddha Academy", href: "/admin/buddha-academy", icon: GraduationCap },
      { label: "Buddhist Heritage", href: "/admin/buddhist-heritage", icon: Landmark },
      { label: "Our Impact", href: "/admin/impact", icon: Sprout },
      { label: "News & Activities", href: "/admin/news", icon: Newspaper },
      { label: "Gallery", href: "/admin/gallery", icon: Images },
    ],
  },
  {
    label: "Contact Management",
    items: [
      { label: "Contact Messages", href: "/admin/messages", icon: Mail, badge: "unread-messages" },
      { label: "Contact Information", href: "/admin/contact-settings", icon: MapPin },
    ],
  },
  {
    label: "Administration",
    items: [
      { label: "User Management", href: "/admin/users", icon: UserCog },
      { label: "Activity Logs", href: "/admin/activity-logs", icon: ScrollText },
      { label: "Settings", href: "/admin/settings", icon: Settings },
    ],
  },
];

export function findNavItem(pathname: string | null): AdminNavItem | undefined {
  if (!pathname) return undefined;
  for (const group of ADMIN_NAV) {
    const match = group.items.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));
    if (match) return match;
  }
  return undefined;
}
