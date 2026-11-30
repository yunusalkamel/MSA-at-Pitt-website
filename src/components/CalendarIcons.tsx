import type { SVGProps } from "react";

type CalendarIconProps = SVGProps<SVGSVGElement> & { size?: number };

export function GoogleCalendarIcon({ size = 16, ...props }: CalendarIconProps) {
  return (
    <svg {...props} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" style={{ flexShrink: 0 }}>
      <path fill="#4285f4" d="M2 4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3H7v10H2z" />
      <path fill="#1967d2" d="M2 7h5v10H2z" />
      <path fill="#188038" d="M7 17h10v5H7z" />
      <path fill="#34a853" d="M2 17h5v5H4a2 2 0 0 1-2-2z" />
      <path fill="#fbbc04" d="M17 7h5v10h-5z" />
      <path fill="#ea4335" d="M17 17h5l-5 5z" />
      <path fill="#f7faff" d="M7 7h10v10H7z" />
      <path fill="none" stroke="#1967d2" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.15" d="M8.5 9.7h2.7L9.8 12h.4a1.15 1.15 0 0 1 0 2.3H8.5m4.6-3.6 1.6-1v4.6" />
    </svg>
  );
}

export function AppleCalendarIcon({ size = 16, ...props }: CalendarIconProps) {
  return (
    <svg {...props} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" style={{ flexShrink: 0 }}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#fffaf8" stroke="#a29a97" />
      <path fill="#e34242" d="M6.5 2h11A4.5 4.5 0 0 1 22 6.5V8H2V6.5A4.5 4.5 0 0 1 6.5 2z" />
      <path fill="none" stroke="#342b29" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="m7.5 12.5 2-1.3V17m3.2-5.8h4l-2.7 5.8" />
    </svg>
  );
}
