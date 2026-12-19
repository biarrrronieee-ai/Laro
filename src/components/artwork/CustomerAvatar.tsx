import type { Customer } from '../../types/game'

export default function CustomerAvatar({ customer }: { customer: Customer | null }) {
  if (!customer) return <div className="customer-placeholder"><span>QUEUING...</span></div>
  const isAngry = customer.emotion === 'angry'
  const isImpatient = customer.emotion === 'impatient'
  const shirt = customer.outfit === 'commuter' ? '#315e73' : customer.outfit === 'school' ? '#d5e1ee' : customer.outfit === 'driver' ? '#bd8a38' : '#9a4f3d'
  return (
    <svg className="customer-avatar" viewBox="0 0 180 220" role="img" aria-label={`${customer.name}, ${customer.archetype}`}>
      <defs>
        <radialGradient id="skin"><stop stopColor="#d9aa78"/><stop offset="1" stopColor="#9b6744"/></radialGradient>
        <linearGradient id="shirt" x1="0" x2="1"><stop stopColor={shirt}/><stop offset="1" stopColor="#172d3a"/></linearGradient>
      </defs>
      {customer.outfit === 'commuter' && <path d="M20 122c12-47 45-58 70-46l-5 55H20z" fill="#26343a" stroke="#10191c" strokeWidth="5"/>}
      {customer.outfit === 'school' && <path d="M62 40l28-20 29 20-12 25H73z" fill="#263850"/>}
      <ellipse cx="91" cy="91" rx="43" ry="52" fill="url(#skin)" stroke="#70482f" strokeWidth="3"/>
      <path d="M49 82c1-48 75-70 87-13-18-15-41-20-87 13z" fill="#28231f"/>
      {customer.outfit === 'commuter' && <path d="M49 82c16-20 68-29 87 5v-18c-25-36-72-33-87 13z" fill="#d0c5ae"/>}
      <ellipse cx="75" cy="94" rx="4" ry={isAngry ? 3 : 5} fill="#241a16"/><ellipse cx="107" cy="94" rx="4" ry={isAngry ? 3 : 5} fill="#241a16"/>
      {isAngry ? <path d="M72 119c12-8 26-8 39 0" fill="none" stroke="#59301f" strokeWidth="4"/> : <path d="M75 119c10 10 24 10 33 0" fill="none" stroke="#59301f" strokeWidth="4"/>}
      {(isImpatient || isAngry) && <path d="M132 64c10 8 11 19 2 24-8-4-8-14-2-24z" fill="#73c4df" stroke="#397a93" strokeWidth="2"/>}
      <path d="M42 214c3-54 20-78 49-78s48 24 52 78z" fill="url(#shirt)" stroke="#1e2b30" strokeWidth="4"/>
      <path d="M91 136v78" stroke="#f1eee3" strokeOpacity=".7" strokeWidth="3"/>
      {customer.outfit === 'neighbor' && <path d="M49 145c-15 18-19 44-17 69M138 145c15 18 19 44 17 69" fill="none" stroke="#9b6744" strokeWidth="16" strokeLinecap="round"/>}
      {customer.outfit === 'driver' && <path d="M56 137l35 28 35-28-8 77H64z" fill="#2e3b55"/>}
    </svg>
  )
}
