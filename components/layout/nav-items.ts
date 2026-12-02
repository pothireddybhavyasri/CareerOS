import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Bot,
  Briefcase,
  Compass,
  FolderGit2,
  GitBranch,
  GraduationCap,
  LayoutDashboard,
  MessageSquareCheck,
  Settings,
  Sparkles,
  Target,
  UserCheck,
} from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
  isIntelligence?: boolean;
  group: "Primary" | "Career System" | "System";
}

export const CAREEROS_NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, group: "Primary" },
  { label: "Discover", href: "/discover", icon: Compass, group: "Primary" },
  { label: "Roadmap", href: "/roadmap", icon: GitBranch, group: "Primary" },
  { label: "Learn", href: "/learn", icon: GraduationCap, group: "Primary" },
  { label: "Build", href: "/build", icon: FolderGit2, group: "Primary" },
  { label: "Opportunities", href: "/opportunities", icon: Target, group: "Career System" },
  { label: "Identity", href: "/identity", icon: UserCheck, group: "Career System" },
  { label: "Applications", href: "/applications", icon: Briefcase, group: "Career System" },
  { label: "Interview", href: "/interview", icon: MessageSquareCheck, group: "Career System" },
  {
    label: "Career Agent",
    href: "/career-agent",
    icon: Bot,
    badge: "AI",
    isIntelligence: true,
    group: "Career System",
  },
  { label: "Analytics", href: "/analytics", icon: BarChart3, group: "Career System" },
  { label: "Onboarding", href: "/onboarding", icon: Sparkles, group: "System" },
  { label: "Settings", href: "/settings", icon: Settings, group: "System" },
];
