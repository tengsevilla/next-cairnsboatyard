import type { SVGProps } from "react";

/**
 * lucide-react 1.x removed all brand icons, so the Facebook glyph is vendored here
 * to keep the footer and contact page rendering exactly as before.
 *
 * Path data from lucide-react v0.483.0 (ISC licensed).
 * https://github.com/lucide-icons/lucide
 */
export function Facebook({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
