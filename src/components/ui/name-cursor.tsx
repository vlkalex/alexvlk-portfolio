interface NameCursorProps {
  className: string;
  color: string;
  textColor: string;
}

/** The labelled pointer that design tools show for each person. */
export function NameCursor({
  className,
  color,
  textColor,
}: Readonly<NameCursorProps>) {
  return (
    <svg className={className} viewBox="0 0 90 60" aria-hidden="true">
      <path d="M4 3l9 27 6-11 12-5z" fill={color} />
      <rect x="25" y="26" width="58" height="26" rx="13" fill={color} />
      <text
        x="54"
        y="44"
        textAnchor="middle"
        fontSize="15"
        fontWeight="700"
        fill={textColor}
      >
        Alex
      </text>
    </svg>
  );
}
