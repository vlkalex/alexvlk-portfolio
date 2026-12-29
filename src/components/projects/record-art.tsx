import type { RecordArt } from "@/content/records";

interface RecordArtProps {
  record: RecordArt;
}

export function RecordSleeve({ record }: Readonly<RecordArtProps>) {
  return (
    <svg
      viewBox="0 0 300 300"
      style={{ background: record.ground }}
      aria-hidden="true"
    >
      <path d={record.shape} fill={record.first} fillRule="evenodd" />
      <path d={record.overlay} fill={record.second} />
    </svg>
  );
}

export function RecordDisc({ record }: Readonly<RecordArtProps>) {
  return (
    <svg viewBox="0 0 300 300" aria-hidden="true">
      <circle cx="150" cy="150" r="146" fill="#17141f" />
      <g fill="none" stroke="#3a3645" strokeWidth="2">
        {[126, 108, 90, 72].map((radius) => (
          <circle key={radius} cx="150" cy="150" r={radius} />
        ))}
      </g>
      <path
        d="M150 24a126 126 0 0 1 89 37M150 276a126 126 0 0 1-89-37"
        fill="none"
        stroke="#7a7488"
        strokeWidth="3"
      />
      <circle cx="150" cy="150" r="50" fill={record.first} />
      <circle cx="150" cy="150" r="8" fill="#fff" />
    </svg>
  );
}
