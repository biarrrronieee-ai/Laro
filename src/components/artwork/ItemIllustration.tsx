import type { ItemKind } from '../../types/game'

interface Props { kind: ItemKind; compact?: boolean }

export default function ItemIllustration({ kind, compact = false }: Props) {
  const size = compact ? 44 : 72
  if (kind === 'coffee' || kind === 'shampoo') {
    const sachet = kind === 'coffee'
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" aria-label={kind}>
        <defs>
          <linearGradient id={`s${kind}`} x1="0" x2="1"><stop stopColor={sachet ? '#f8d36a' : '#8ed7b1'}/><stop offset=".55" stopColor={sachet ? '#c77b21' : '#267d68'}/><stop offset="1" stopColor={sachet ? '#6d3215' : '#17483d'}/></linearGradient>
        </defs>
        <path d="M18 8h28l5 45-8 7H21l-8-7z" fill={`url(#s${kind})`} stroke="#3b2518" strokeWidth="2"/>
        <path d="M18 8h28l-3 7H21z" fill="#fff" opacity=".7"/><path d="M20 16h24v34H20z" fill="#fff" opacity=".9"/>
        <circle cx="32" cy="31" r="9" fill={sachet ? '#70411d' : '#d7f0df'}/><text x="32" y="35" textAnchor="middle" fontSize="8" fontWeight="900" fill={sachet ? '#fff' : '#19483a'}>{sachet ? '3in1' : 'SHAM'}</text>
        <path d="M21 53h22" stroke="#fff" opacity=".6"/>
      </svg>
    )
  }
  if (kind === 'sardines' || kind === 'corned') {
    const beef = kind === 'corned'
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" aria-label={kind}>
        <defs><linearGradient id={`c${kind}`}><stop stopColor="#eff0dc"/><stop offset=".55" stopColor={beef ? '#d7aa43' : '#d85b35'}/><stop offset="1" stopColor="#7c2f22"/></linearGradient></defs>
        <rect x="9" y="16" width="46" height="36" rx="5" fill={`url(#c${kind})`} stroke="#7d6b50" strokeWidth="2"/>
        {[13,18,23,28,33,38,43,48,53].map((x)=><path key={x} d={`M${x} 18v32`} stroke="#fff" strokeOpacity=".18" strokeWidth="1.5"/>)}
        <circle cx="32" cy="34" r="12" fill={beef ? '#b98725' : '#b23b25'} opacity=".9"/><text x="32" y="37" textAnchor="middle" fontSize="7" fill="#fff" fontWeight="900">{beef ? 'BEEF' : 'SARDINES'}</text>
      </svg>
    )
  }
  if (kind === 'candy') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" aria-label="Candy jar">
        <defs><linearGradient id="jar" x1="0" x2="1"><stop stopColor="#eafaff" stopOpacity=".9"/><stop offset=".5" stopColor="#fff" stopOpacity=".25"/><stop offset="1" stopColor="#80a3a6" stopOpacity=".7"/></linearGradient></defs>
        <rect x="10" y="15" width="44" height="42" rx="8" fill="url(#jar)" stroke="#657b78" strokeWidth="2"/>
        <rect x="13" y="8" width="38" height="9" rx="3" fill="#8a5935"/><circle cx="21" cy="39" r="6" fill="#ef6b86"/><circle cx="35" cy="34" r="7" fill="#f4c95d"/><circle cx="43" cy="46" r="6" fill="#64b7d8"/><circle cx="28" cy="49" r="5" fill="#9acb57"/>
      </svg>
    )
  }
  if (kind === 'soda') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" aria-label="Soda bottle">
        <defs><linearGradient id="bottle" x1="0" x2="1"><stop stopColor="#7d150f"/><stop offset=".5" stopColor="#dc3a2c"/><stop offset="1" stopColor="#5a0d09"/></linearGradient></defs>
        <path d="M27 7h10l2 10c7 5 9 9 9 17v17c0 5-4 8-16 8s-16-3-16-8V34c0-8 2-12 9-17z" fill="url(#bottle)" stroke="#45100d" strokeWidth="2"/>
        <rect x="27" y="4" width="10" height="7" rx="2" fill="#b33c2f"/><rect x="19" y="31" width="26" height="15" rx="3" fill="#f4f0d1"/><text x="32" y="41" textAnchor="middle" fontSize="7" fill="#7c271e" fontWeight="900">SODA</text>
      </svg>
    )
  }
  if (kind === 'pandesal') {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" aria-label="Pandesal">
        <defs><linearGradient id="bread" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f2c46e"/><stop offset=".7" stopColor="#a85d27"/><stop offset="1" stopColor="#66331c"/></linearGradient></defs>
        <path d="M11 41c2-22 40-27 43-1 2 16-43 19-43 1z" fill="url(#bread)" stroke="#683819" strokeWidth="2"/>
        {[20,29,38,47].map((x)=><circle key={x} cx={x} cy={33 + (x%3)} r="2" fill="#ffe3a6"/>)}
        <path d="M9 41c10 8 37 9 47-1" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="3"/>
      </svg>
    )
  }
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-label="Ice candy">
      <defs><linearGradient id="ice" x1="0" x2="1"><stop stopColor="#b7ecff"/><stop offset=".5" stopColor="#fff"/><stop offset="1" stopColor="#63b5d2"/></linearGradient></defs>
      <path d="M23 7h18l-2 45c0 5-14 5-14 0z" fill="url(#ice)" stroke="#4a9ab7" strokeWidth="2"/><path d="M29 52v7h6v-7" fill="#eee"/>
      <path d="M25 20h14l-2 22H27z" fill="#f04f87" opacity=".8"/>
    </svg>
  )
}
