export function CallAnswerDeskMark({ width = 50, height = 44 }) {
  return (
    <span
      className="dt-brand-mark"
      style={{ width, height }}
      aria-hidden="true"
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 50 44"
        fill="none"
        style={{ display: 'block', flex: 'none' }}
      >
        <path
          d="M0 0H27.8846C33.75 0 39.3751 2.31785 43.5226 6.44365C47.67 10.5695 50 16.1652 50 22C50 27.8348 47.67 33.4305 43.5226 37.5563C39.3751 41.6821 33.75 44 27.8846 44H0V0Z"
          style={{ fill: 'var(--token-a8DhV4mLE, #050409)' }}
        />
      </svg>
      <span className="dt-brand-mark-inner" />
    </span>
  );
}

export function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M13.5 9.6C13.2372 10.5841 12.72 11.4816 12.0002 12.2022C11.2805 12.9229 10.3836 13.4413 9.3999 13.7054C8.41618 13.9694 7.38028 13.9698 6.3964 13.7063C5.41251 13.4429 4.51534 12.9251 3.79513 12.2049C3.07491 11.4847 2.55706 10.5875 2.29365 9.6036C2.03025 8.61972 2.03058 7.58382 2.29462 6.6001C2.55866 5.61639 3.07709 4.71955 3.79776 3.9998C4.51844 3.28005 5.41595 2.76277 6.4 2.5C5.45848 3.44152 4.92954 4.71849 4.92954 6.05C4.92954 7.38151 5.45848 8.65848 6.4 9.6C7.34152 10.5415 8.61849 11.0705 9.95 11.0705C11.2815 11.0705 12.5585 10.5415 13.5 9.6Z"
        strokeWidth="1.4"
        stroke="white"
      />
    </svg>
  );
}

export function UserIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M7 6.6C8.43594 6.6 9.6 5.43594 9.6 4C9.6 2.56406 8.43594 1.4 7 1.4C5.56406 1.4 4.4 2.56406 4.4 4C4.4 5.43594 5.56406 6.6 7 6.6Z"
        style={{ fill: 'var(--token-a8DhV4mLE, #050409)' }}
      />
      <path
        d="M2 12.5C2.4 9.9 4.4 8.5 7 8.5C9.6 8.5 11.6 9.9 12 12.5H2Z"
        style={{ fill: 'var(--token-a8DhV4mLE, #050409)' }}
      />
    </svg>
  );
}

export function PhoneSmallIcon({ color = '#050409', size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M3.9 1.875L5.1 4.275L4.05 5.1C4.64295 6.35021 5.64979 7.35705 6.9 7.95L7.725 6.9L10.125 8.1L9.675 9.9C5.025 10.2 1.5 6.675 1.8 2.025L3.9 1.875Z"
        strokeWidth="1.4"
        strokeLinejoin="round"
        stroke={color}
      />
    </svg>
  );
}

export function DownloadSmallIcon({ color = 'white', size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M6 1.875V7.875M3.375 5.625L6 8.25L8.625 5.625M2.25 10.125H9.75"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke={color}
      />
    </svg>
  );
}

export function CheckGreenIcon({ size = 14, color = '#1E7A3B' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M2.625 7.4375L5.425 10.0625L11.375 3.9375"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke={color}
      />
    </svg>
  );
}

export function PlusIcon({ open = false }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={`faq-plus-icon ${open ? 'is-open' : ''}`}
    >
      <path
        d="M10 1.875V10M10 10V18.125M10 10H1.875M10 10H18.125"
        strokeWidth="1.5"
        strokeLinecap="round"
        style={{ stroke: 'var(--token-a8DhV4mLE, #050409)' }}
      />
    </svg>
  );
}

export function SparklineSvg() {
  return (
    <svg
      width="100%"
      height="30"
      viewBox="0 0 206.288 29.9784"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      style={{ display: 'block' }}
    >
      <path
        d="M0.115722 28.9851L34.4491 24.9851L68.7824 25.9851L103.116 16.9851L137.449 12.9851L171.782 6.98507L206.116 0.985071"
        strokeWidth="2"
        stroke="#02CCFE"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
