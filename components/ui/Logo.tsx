// Placeholder-wordmark tot het echte logo is aangeleverd. Vervang dit
// component zodra het echte logo binnen is (zie README.md).
interface Props {
  className?: string;
}

export default function Logo({ className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      role="img"
      aria-label="Umber — placeholder-logo"
    >
      <rect x="1" y="1" width="38" height="38" rx="8" fill="none" stroke="currentColor" strokeOpacity="0.4" />
      <text
        x="50%"
        y="54%"
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="20"
        fill="currentColor"
      >
        U
      </text>
    </svg>
  );
}
