/**
 * Engine Core — Innovation Engine logo, chosen by Isaac 27 Dec 2026 (Option 2).
 * Gold hexagon housing (six sides = six criteria; the gate/casing) holding an
 * off-white score line that dips, recovers and rises to the FWXplus +.
 * Swap point: replace this component / public/logo.svg if Isaac picks a new mark.
 */
export default function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" role="img" aria-label="Innovation Engine logo">
      <rect width="96" height="96" rx="20" fill="#0a0d0b" />
      <polygon
        points="48,9 81.8,28.5 81.8,67.5 48,87 14.2,67.5 14.2,28.5"
        fill="none" stroke="#d9a441" strokeWidth="4.5" strokeLinejoin="round"
      />
      <polyline
        points="25,66 34,66 41,54 47,56 53,44 60,54 71,33"
        fill="none" stroke="#f3ead2" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
      />
      <circle cx="37.5" cy="60" r="3" fill="#f3ead2" />
      <circle cx="44" cy="55" r="3" fill="#f3ead2" />
      <circle cx="63.5" cy="47" r="3" fill="#f3ead2" />
      <circle cx="66.5" cy="41" r="3" fill="#f3ead2" />
      <path d="M71 24v14M64 31h14" stroke="#f3ead2" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}
