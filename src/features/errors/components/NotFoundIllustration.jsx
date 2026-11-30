// The "404" picture: 404 on a moon, a UFO and a satellite on a dotted orbit (Figma: 436 x 304).
// It is drawn here as an SVG, so it stays sharp and needs no file. The UFO and the satellite float up and down.
// To use your own picture (the Figma "404 error gif.gif") instead: put it in src/features/errors/assets/
// and return <img src={yourGif} alt="" width={436} height={304} className="h-auto max-w-full" /> from this component.
export default function NotFoundIllustration() {
  return (
    <svg viewBox="5 35 1050 730" role="img" aria-label="404" className="h-auto w-[436px] max-w-full">
      {/* moon + craters */}
      <circle cx="535" cy="395" r="237" fill="#ECF1FF" />
      <circle cx="442" cy="238" r="25" fill="#D9E3FF" />
      <circle cx="536" cy="238" r="43" fill="#D9E3FF" />
      <circle cx="415" cy="462" r="40" fill="#D9E3FF" />
      <circle cx="644" cy="547" r="25" fill="#D9E3FF" />

      {/* dotted orbit */}
      <g fill="none" stroke="#A9BEEA" strokeWidth="3.5" strokeDasharray="9 9" strokeLinecap="round">
        <path d="M 625 158 C 660 128, 720 125, 752 148" />
        <path d="M 770 205 C 740 300, 600 440, 400 612" />
        <path d="M 318 628 C 250 600, 262 520, 302 478" />
      </g>

      {/* 404 */}
      <text
        x="535" y="532" textAnchor="middle" fill="#092D32"
        fontFamily="Montserrat, system-ui, sans-serif" fontWeight="700" fontSize="381"
        textLength="684" lengthAdjust="spacingAndGlyphs"
      >
        404
      </text>

      {/* UFO */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 0 -14; 0 0" dur="3s" repeatCount="indefinite" />
        <circle cx="770" cy="137" r="4" fill="#8CDA0F" />
        <path d="M 742 180 Q 742 140 770 140 Q 798 140 798 180 Z" fill="#D3F58C" />
        <rect x="728" y="172" width="86" height="24" rx="12" fill="#8CDA0F" />
        <circle cx="748" cy="184" r="5" fill="#fff" />
        <circle cx="770" cy="184" r="5" fill="#fff" />
        <circle cx="794" cy="184" r="5" fill="#fff" />
      </g>

      {/* satellite */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0; 0 10; 0 0" dur="3.6s" repeatCount="indefinite" />
        <g transform="translate(360 622) rotate(-40)">
          <rect x="-18" y="-105" width="36" height="52" rx="6" fill="#DCCBFA" />
          <rect x="-18" y="53" width="36" height="52" rx="6" fill="#DCCBFA" />
          <rect x="-13" y="-42" width="26" height="84" rx="13" fill="#6F2FC1" />
          <rect x="-5" y="-34" width="10" height="22" rx="5" fill="#E9DDFB" />
        </g>
      </g>
    </svg>
  )
}
