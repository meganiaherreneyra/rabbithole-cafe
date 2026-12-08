/** Small rabbit-hole flourishes: a dotted burrow path and a rotating seal. */
import { PhotoImage } from "./PhotoImage";

export function DottedPath({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 40" className={className} aria-hidden fill="none">
      <path d="M2 30 C 120 -6, 220 46, 330 18 S 520 -4, 560 22" stroke="currentColor" strokeWidth="1.5" strokeDasharray="1 9" strokeLinecap="round" />
      <circle cx="580" cy="26" r="9" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="580" cy="26" r="3.5" fill="currentColor" />
    </svg>
  );
}

export function Carrot({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 9.5 4 20l.5-4.5L13 7z" /><path d="M13 7c0-2 1-4 3-4M15 9c2 0 4-1 4-3M14.2 8.2 18 4.5" />
    </svg>
  );
}

export function RotatingSeal({ logo, className = "" }: { logo: string; className?: string }) {
  return (
    <div className={`h-28 w-28 ${className || "relative"}`} aria-hidden>
      <svg viewBox="0 0 100 100" className="seal-spin absolute inset-0 h-full w-full text-foreground/80">
        <defs><path id="seal-circle" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" /></defs>
        <text fontSize="7.6" letterSpacing="1.5" fill="currentColor" fontFamily="Manrope, sans-serif" fontWeight="700">
          <textPath href="#seal-circle" textLength="232" lengthAdjust="spacing">CURIOUSER AND CURIOUSER · RABBIT HOLE · </textPath>
        </text>
      </svg>
      <PhotoImage src={logo} alt="" fallbackIconOnly className="absolute inset-[30%] h-[40%] w-[40%] rounded-full object-cover" />
    </div>
  );
}
