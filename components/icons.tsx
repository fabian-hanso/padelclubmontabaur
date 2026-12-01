import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = (props: P) => ({
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...props,
});

export const ArrowUpRight = (p: P) => (
  <svg {...base(p)}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
export const ArrowDown = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 5v14M6 13l6 6 6-6" />
  </svg>
);
export const Plus = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const Menu = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
export const Close = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const Court = (p: P) => (
  <svg {...base(p)} viewBox="0 0 48 32">
    <rect x="1.5" y="1.5" width="45" height="29" rx="2" />
    <path d="M24 1.5v29M11 1.5v29M37 1.5v29M11 16h26" />
  </svg>
);
export const Fork = (p: P) => (
  <svg {...base(p)}>
    <path d="M7 3v8a2 2 0 0 0 2 2v8M11 3v8a2 2 0 0 1-2 2M7 3v5M11 3v5M17 3c-1.7 1-3 3.4-3 6.5V14h3v7" />
  </svg>
);
export const Pin = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);
export const Users = (p: P) => (
  <svg {...base(p)}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20c.6-3.5 3.3-5.5 6.5-5.5s5.9 2 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c2 .7 3.2 2.5 3.5 5.2" />
  </svg>
);
export const Calendar = (p: P) => (
  <svg {...base(p)}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </svg>
);
export const Train = (p: P) => (
  <svg {...base(p)}>
    <rect x="5" y="3" width="14" height="14" rx="3" />
    <path d="M5 11h14M9 14.5h.01M15 14.5h.01M8 21l2-4M16 21l-2-4" />
  </svg>
);
export const Building = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 21V5.5A1.5 1.5 0 0 1 5.5 4h8A1.5 1.5 0 0 1 15 5.5V21M15 10h3.5A1.5 1.5 0 0 1 20 11.5V21M2.5 21h19M8 8h3M8 12h3M8 16h3" />
  </svg>
);
export const Clock = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);
export const Tag = (p: P) => (
  <svg {...base(p)}>
    <path d="M3.5 12.6V4.5a1 1 0 0 1 1-1h8.1a1 1 0 0 1 .7.3l7.4 7.4a1 1 0 0 1 0 1.4l-8.1 8.1a1 1 0 0 1-1.4 0L3.8 13.3a1 1 0 0 1-.3-.7Z" />
    <circle cx="8.5" cy="8.5" r="1.5" />
  </svg>
);
export const Handshake = (p: P) => (
  <svg {...base(p)}>
    <path d="m11 17 2 2a1.4 1.4 0 0 0 2-2M14 16l2.5 2.5a1.4 1.4 0 0 0 2-2l-3.8-3.8a2.8 2.8 0 0 0-4 0l-.9.9a1.4 1.4 0 0 1-2-2l2.8-2.8a4.2 4.2 0 0 1 5.1-.6l.5.3a3 3 0 0 0 2.2.4L21 8.5M21 3v6M3 3v9l1.5 1.5M3 4h8" />
  </svg>
);
export const Racket = (p: P) => (
  <svg {...base(p)}>
    <path d="M14.5 3.5a6 6 0 0 1 6 6c0 3.3-2.7 6-6 6-1.4 0-2.6-.4-3.6-1.2L5 20.2 3.8 19l5.9-5.9A6 6 0 0 1 14.5 3.5Z" />
    <path d="M13 8h.01M16 8h.01M13 11h.01M16 11h.01" />
  </svg>
);
export const Cup = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 3h12l-1.5 17a1.5 1.5 0 0 1-1.5 1.3H9a1.5 1.5 0 0 1-1.5-1.3L6 3ZM6.5 8h11" />
  </svg>
);
export const Mail = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);
export const Download = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </svg>
);
export const Instagram = (p: P) => (
  <svg {...base(p)}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.2 6.8h.01" />
  </svg>
);
export const Check = (p: P) => (
  <svg {...base(p)}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);
export const Shower = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 20V7a4 4 0 0 1 8 0M8.5 7h7a.5.5 0 0 1 .5.5V9H8V7.5a.5.5 0 0 1 .5-.5ZM10 13v1M14 13v1M10 17v1M14 17v1M12 15v1M12 19v1" />
  </svg>
);
export const Ball = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M5.2 6.9c3.2 1.6 4.9 4.7 4.9 8.3 0 1.5-.3 2.9-.9 4.1M18.8 17.1c-3.2-1.6-4.9-4.7-4.9-8.3 0-1.5.3-2.9.9-4.1" />
  </svg>
);
