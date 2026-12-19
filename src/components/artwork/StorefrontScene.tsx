import type { Phase } from '../../types/game'

export default function StorefrontScene({ phase, led, wifi }: { phase: Phase; led: boolean; wifi: boolean }) {
  const phaseClass = `scene-${phase}`
  return (
    <div className={`storefront-scene ${phaseClass}`}>
      <div className="sun-rays" />
      <svg className="storefront-svg" viewBox="0 0 460 220" preserveAspectRatio="none" role="img" aria-label="Filipino sari-sari store storefront">
        <defs>
          <linearGradient id="wall" x1="0" x2="1"><stop stopColor="#8d6d4a"/><stop offset=".7" stopColor="#b89a70"/><stop offset="1" stopColor="#756143"/></linearGradient>
          <linearGradient id="yero" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#8c9691"/><stop offset=".5" stopColor="#4f5955"/><stop offset="1" stopColor="#252a28"/></linearGradient>
          <radialGradient id="bulb"><stop stopColor="#fff4bd"/><stop offset=".5" stopColor="#f8c36b" stopOpacity=".9"/><stop offset="1" stopColor="#e27a22" stopOpacity=".15"/></radialGradient>
        </defs>
        <rect width="460" height="220" fill="url(#wall)"/>
        <path d="M0 40L460 18v38L0 78z" fill="#2f302b" opacity=".9"/>
        <path d="M0 53L460 31v45L0 98z" fill="url(#yero)" stroke="#252a28" strokeWidth="4"/>
        {[0,23,46,69,92,115,138,161,184,207,230,253,276,299,322,345,368,391,414,437].map((x)=><path key={x} d={`M${x} 48l18-3`} stroke="#bbc2bc" strokeOpacity=".45" strokeWidth="3"/>)}
        <path d="M24 90h412v130H24z" fill="#60482f"/>
        <rect x="38" y="104" width="384" height="116" fill="#201c19" stroke="#44301f" strokeWidth="8"/>
        <rect x="55" y="116" width="350" height="104" fill="#18201d" stroke="#9a7b55" strokeWidth="5"/>
        <g stroke="#9da5a0" strokeWidth="4" opacity=".85">
          {[70,96,122,148,174,200,226,252,278,304,330,356,382,408].map((x)=><path key={x} d={`M${x} 116v104`}/>)}
        </g>
        {[132,171,210,249,288,327].map((x)=><path key={x} d={`M55 ${x+16}h350`} stroke="#777f7b" strokeWidth="3"/>)}
        {led && (
          <>
            <rect x="88" y="69" width="284" height="17" rx="4" fill="#e9f8ff" opacity=".9"/>
            <text x="230" y="82" textAnchor="middle" fill="#dba91a" fontSize="12" fontWeight="900">SARI-SARI STORE</text>
          </>
        )}
        {phase === 'midnight' && <circle cx="230" cy="98" r="82" fill="url(#bulb)" opacity=".8"/>}
        {wifi && <g transform="translate(400 82)"><rect x="-7" y="-12" width="40" height="30" rx="4" fill="#202926"/><circle cx="13" cy="3" r="5" fill="#65d5b0"/><text x="13" y="14" textAnchor="middle" fontSize="7" fill="#fff">PISO</text></g>}
      </svg>
      <div className="heat-shimmer" />
    </div>
  )
}
