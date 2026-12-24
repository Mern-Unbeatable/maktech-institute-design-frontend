export interface NavItem {
  key: string;
  href: string;
  external?: boolean;
}

export const mainNavigation: NavItem[] = [
  { key: "home", href: "/" },
  { key: "courses", href: "/courses" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
];
