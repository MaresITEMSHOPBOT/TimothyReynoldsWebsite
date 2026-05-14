import type { SVGProps } from "react";

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x={3} y={3} width={18} height={18} rx={5} />
      <circle cx={12} cy={12} r={3.5} />
      <circle cx={17.5} cy={6.5} r={0.6} fill="currentColor" />
    </svg>
  );
}

export function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5h.5" />
      <path d="M14 4c.4 1.7 1.7 3.5 4 3.7" />
    </svg>
  );
}

export function PinterestIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx={12} cy={12} r={9} />
      <path d="M11 7c-2.2 0-3.5 1.6-3.5 3.4 0 1 .5 1.7 1.1 2 .1 0 .2 0 .2-.1l.2-.7c0-.1 0-.2-.1-.3-.3-.3-.5-.7-.5-1.3 0-1.6 1.2-3.1 3.1-3.1 1.7 0 2.6 1 2.6 2.4 0 1.8-.8 3.4-2 3.4-.7 0-1.2-.6-1-1.2.2-.8.6-1.6.6-2.1 0-.5-.3-.9-.8-.9-.7 0-1.2.7-1.2 1.6 0 .6.2 1 .2 1l-.8 3.5c-.3 1.2.1 2.6.1 2.7 0 .1.1.1.2 0 .1-.1 1.1-1.4 1.4-2.5l.5-2c.3.5 1 1 1.7 1 2.3 0 3.8-2.1 3.8-4.8 0-2-1.7-3.9-4.3-3.9z" fill="currentColor" stroke="none" />
    </svg>
  );
}
