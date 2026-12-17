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
