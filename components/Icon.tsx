import type { CSSProperties } from "react";

const paths = {
  whatsapp: (
    <>
      <path d="M20.4 3.7a10.5 10.5 0 0 0-16.5 12.5L2.5 22l5.9-1.5A10.5 10.5 0 0 0 20.4 3.7Z" />
      <path
        d="M8.1 6.9c-.5-.1-1 .2-1.3.9-.8 2.2.9 4.7 3.2 6.8 2 1.7 4.9 2.9 6.4 1.7.6-.4.8-1.1.8-1.7l-2.7-1.3-1 1.1c-1.6-.6-3.3-2-4-3.5l.8-1.1-1.1-2.7Z"
        strokeWidth="1.2"
      />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.7" r=".9" fill="currentColor" stroke="none" />
    </>
  ),
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m16 16 5 5" />
    </>
  ),
  diamond: (
    <>
      <path d="m2 8 4-5h12l4 5-10 13L2 8Zm0 0h20M7 8l5 13 5-13M7 8l2-5m8 5-2-5" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 2c0 6-3 9-8 10 5 1 8 4 8 10 1-6 3-9 8-10-5-1-7-4-8-10Z" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  petal: (
    <>
      <path d="M12 22C1 19 2 10 3 7c5 0 9 3 9 10 0-7 4-10 9-10 1 3 2 12-9 15Z" />
      <path d="M8 9c0-4 4-7 4 7" />
    </>
  ),
  shield: (
    <>
      <path d="m12 2 9 4v6c0 5-5 8-9 10-4-2-9-5-9-10V6l9-4Z" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  chevron: <path d="m9 5 7 7-7 7" />,
  down: <path d="m5 9 7 7 7-7" />,
  phone: (
    <>
      <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.4l-2.03 2.03a.5.5 0 0 1-.78-.63l1.75-1.93a13.068 13.068 0 0 1-5.47-5.4l-1.93 1.75a.5.5 0 1 1-.63-.78l2.03-2.03a15.075 15.075 0 0 0-6.6-6.39A10.036 10.036 0 0 1 6.62 10.79Z" />
    </>
  ),
  mail: (
    <>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.06 1.06 0 0 1-1.06 0L2 7V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7z" />
    </>
  ),
};
export function Icon({
  name,
  size = 20,
  style,
}: {
  name: keyof typeof paths;
  size?: number;
  style?: CSSProperties;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
    >
      {paths[name]}
    </svg>
  );
}
