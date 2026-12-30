export const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/** Points left: "forward" in Arabic. */
export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 20 20" width="18" height="18" {...stroke} strokeWidth={2}>
      <path d="M16 10H5M9 5.500 4.500 10 9 14.500" />
    </svg>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" {...stroke} strokeWidth={2}>
      <path d="m4.500 10.500 3.500 3.500 7.500-8" />
    </svg>
  );
}

/** Every button on the page opens the form pop-up (LeadDialog). */
export function Cta({ label = "اعرف أقرب ميعاد" }: { label?: string }) {
  return (
    <a href="#register" className="btn">
      {label}
      <Arrow />
    </a>
  );
}
