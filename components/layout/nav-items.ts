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
  group: "Core" | "Growth" | "Career Execution" | "System";
}

export const CAREEROS_NAV_ITEMS: NavItem[] = [
  {
    label: "Command Center",
    href: "/dashboard",
    icon: LayoutDashboard,
    group: "Core",
  },
  {
    label: "AI Career Agent",
    href: "/career-agent",
    icon: Bot,
    badge: "AI",
    group: "Core",
  },
  {
    label: "Discover",
    href: "/discover",
    icon: Compass,
    group: "Growth",
  },
  {
    label: "Roadmap",
    href: "/roadmap",
    icon: GitBranch,
    group: "Growth",
  },
  {
    label: "Learn & Upskill",
    href: "/learn",
    icon: GraduationCap,
    group: "Growth",
  },
  {
    label: "Build & Showcase",
    href: "/build",
    icon: FolderGit2,
    group: "Growth",
  },
  {
    label: "Opportunities",
    href: "/opportunities",
    icon: Target,
    group: "Career Execution",
  },
  {
    label: "Professional Identity",
    href: "/identity",
    icon: UserCheck,
    group: "Career Execution",
  },
  {
    label: "Applications",
    href: "/applications",
    icon: Briefcase,
    group: "Career Execution",
  },
  {
    label: "Interview Prep",
    href: "/interview",
    icon: MessageSquareCheck,
    group: "Career Execution",
  },
  {
    label: "Analytics",
    href: "/analytics",
    icon: BarChart3,
    group: "System",
  },
  {
    label: "Onboarding",
    href: "/onboarding",
    icon: Sparkles,
    group: "System",
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
    group: "System",
  },
];
