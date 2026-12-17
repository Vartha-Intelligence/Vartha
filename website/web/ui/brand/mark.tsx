/** The Vartha square mark. `dark` switches to the colours used on light backgrounds. */
export function Mark({ className = "h-6 w-6", dark = false }: { className?: string; dark?: boolean }) {
  const line = dark ? "#201F1D" : "#F3F1EC";
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden focusable="false">
      <rect x="1.5" y="1.5" width="57" height="57" fill="none" stroke={line} strokeWidth="3" />
      <path d="M30 3V57M3 30H57" stroke={line} strokeWidth="2" />
      <rect x="5" y="34" width="21" height="21" fill={dark ? "#B68235" : "#E1AD66"} />
    </svg>
  );
}
