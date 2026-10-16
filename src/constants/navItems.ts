import {
  IconHome,
  IconCalendar,
  IconChartBar,
  IconUser,
} from "@tabler/icons-react";
import { ComponentType } from "react";

type NavItems = {
  href: string;
  label: string;
  Icon: ComponentType<{ size?: number; className?: string }>;
};

export const navItems: NavItems[] = [
  {
    href: "/home",
    label: "Home",
    Icon: IconHome,
  },
  {
    href: "/schedules",
    label: "Calendar",
    Icon: IconCalendar,
  },
  {
    href: "/finance",
    label: "Finance",
    Icon: IconChartBar,
  },
  {
    href: "/profile",
    label: "Profile",
    Icon: IconUser,
  },
];
