import { ReactNode } from "react";
import githubLogo from "../images/github.png";
import leetcodeLogo from "../images/leetcode-logo.png";
import twtLogo from '../images/x-log-withoug-background.png'
type DockItem = {
  label: string;
  href: string;
  icon: string | ReactNode;
  external?: boolean;
};

const dockItems: DockItem[] = [
  {
    label: "Home",
    href: "#top",
    icon: "⌂",
  },
  {
    label: "Resume",
    href: "/resume.pdf",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
        <path d="M14 2v6h6M8 12h8M8 16h6" />
      </svg>
    ),
    external: true,
  },
  // {
  //   label: "Blog (Coming Soon)",
  //   href: "#blog",
  //   icon: "▤",
  // },
  {
    label: "GitHub",
    href: "https://github.com/Aimlessss",
    icon: <img src={githubLogo} alt="" aria-hidden="true" />,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/atharva-kulkarni-9a992322b/",
    icon: "in",
    external: true,
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/A1mlesss",
    icon: <img src={twtLogo} alt="" aria-hidden="true" />,
    external: true,
  },
  {
    label : "LeetCode",
    href : 'https://leetcode.com/u/A1mless/',
    icon: <img src={leetcodeLogo} alt="" aria-hidden="true" />,
    external : true
  }
];


function FloatingDock() {
  return (
    <nav className="floating-dock" aria-label="Quick links">
      <svg className="dock-snow" viewBox="0 0 340 22" preserveAspectRatio="none" aria-hidden="true">
        <path fill="#bdd5e7" d="M0 20Q9 8 34 9H306Q330 8 340 20Q320 15 305 16Q299 23 292 16L240 15Q234 21 228 16L79 16Q73 24 66 16L29 16Q14 16 0 20" />
        <path fill="#f5fbff" d="M0 19Q9 9 24 9Q40 0 60 7Q77 4 95 9Q124 7 139 9Q161 2 184 7Q201 0 224 8Q246 6 260 9Q280 8 290 5Q309 3 318 10Q332 10 340 19Q322 14 309 14Q300 18 291 14Q237 12 211 15Q188 12 163 15Q130 12 102 15Q75 13 72 17Q67 13 54 14Q19 12 0 19" />
      </svg>
      {dockItems.map((item) => (
        <a
          key={item.label}
          className="dock-item"
          href={item.href}
          aria-label={item.label}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noreferrer" : undefined}
        >
          <span className="dock-icon">{item.icon}</span>
          <span className="dock-label">{item.label}</span>
        </a>
      ))}
    </nav>
  );
}

export default FloatingDock;
