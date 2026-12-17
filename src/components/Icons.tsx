const base = { width: 18, height: 18, viewBox: '0 0 24 24', 'aria-hidden': true } as const;
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export const Icon = {
  github: (
    <svg {...base}>
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
      />
    </svg>
  ),
  linkedin: (
    <svg {...base}>
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"
      />
    </svg>
  ),
  mail: (
    <svg {...base}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" {...stroke} />
      <path d="m4 7 8 6 8-6" {...stroke} />
    </svg>
  ),
  sun: (
    <svg {...base}>
      <circle cx="12" cy="12" r="4.5" {...stroke} />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" {...stroke} />
    </svg>
  ),
  moon: (
    <svg {...base}>
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" {...stroke} />
    </svg>
  ),
  sparkle: (
    <svg {...base}>
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" fill="currentColor" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" fill="currentColor" opacity=".6" />
    </svg>
  ),
  send: (
    <svg {...base}>
      <path d="M5 12h13M13 6l6 6-6 6" {...stroke} />
    </svg>
  ),
  download: (
    <svg {...base}>
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" {...stroke} />
    </svg>
  ),
  copy: (
    <svg {...base}>
      <rect x="9" y="9" width="11" height="11" rx="2" {...stroke} />
      <path d="M5 15V6a2 2 0 0 1 2-2h8" {...stroke} />
    </svg>
  ),
  pin: (
    <svg {...base}>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" {...stroke} />
      <circle cx="12" cy="9.5" r="2.5" {...stroke} />
    </svg>
  ),
  badge: (
    <svg {...base}>
      <circle cx="12" cy="9" r="6" {...stroke} />
      <path d="M8.5 14 7 21l5-2.5L17 21l-1.5-7" {...stroke} />
    </svg>
  ),
  briefcase: (
    <svg {...base}>
      <rect x="3" y="7" width="18" height="13" rx="2.5" {...stroke} />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18" {...stroke} />
    </svg>
  ),
  search: (
    <svg {...base}>
      <circle cx="11" cy="11" r="6.5" {...stroke} />
      <path d="m16 16 4 4" {...stroke} />
    </svg>
  ),
  arrow: (
    <svg {...base}>
      <path d="M7 17 17 7M9 7h8v8" {...stroke} />
    </svg>
  ),
  access: (
    <svg {...base}>
      <circle cx="12" cy="4.5" r="1.8" fill="currentColor" />
      <path d="M5 8.5l7 1.5 7-1.5M12 10v4.5M12 14.5 9 21M12 14.5l3 6.5" {...stroke} />
    </svg>
  ),
  bolt: (
    <svg {...base}>
      <path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" {...stroke} />
    </svg>
  ),
  blocks: (
    <svg {...base}>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" {...stroke} />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" {...stroke} />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" {...stroke} />
      <rect x="13.5" y="13.5" width="7" height="7" rx="3.5" {...stroke} />
    </svg>
  ),
  code: (
    <svg {...base}>
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" {...stroke} />
    </svg>
  ),
  layers: (
    <svg {...base}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" {...stroke} />
      <path d="m3 13 9 5 9-5" {...stroke} />
    </svg>
  ),
  diamond: (
    <svg {...base}>
      <path d="M12 3 21 12l-9 9-9-9 9-9Z" {...stroke} />
      <path d="M12 8 16 12l-4 4-4-4 4-4Z" {...stroke} />
    </svg>
  ),
  atom: (
    <svg {...base}>
      <circle cx="12" cy="12" r="1.6" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" {...stroke} />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" {...stroke} />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" {...stroke} />
    </svg>
  ),
  clock: (
    <svg {...base}>
      <circle cx="12" cy="12" r="8.5" {...stroke} />
      <path d="M12 7.5V12l3 2" {...stroke} />
    </svg>
  ),
  check: (
    <svg {...base}>
      <path d="m5 12.5 4.5 4.5L19 7.5" {...stroke} />
    </svg>
  ),
};
