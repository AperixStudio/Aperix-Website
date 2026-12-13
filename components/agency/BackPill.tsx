import Link from "next/link";
import "./BackPill.css";

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M8 12.243 3.757 8m0 0L8 3.757M3.757 8h8.486"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/** Fixed pill that slides an arrow through the label, in the Lusion project style. */
export default function BackPill({ href }: { href: string }) {
  return (
    <Link href={href} className="back-pill" aria-label="Back">
      <span className="back-pill__slide">
        <Arrow />
        <span>back</span>
        <Arrow />
      </span>
    </Link>
  );
}
