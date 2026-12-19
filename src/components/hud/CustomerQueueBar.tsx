import type { Customer } from '../../types/game'
import { CATALOG } from '../../data/catalog'
import ItemIllustration from '../artwork/ItemIllustration'

export default function CustomerQueueBar({ customer }: { customer: Customer | null }) {
  if (!customer) return <section className="customer-queue-bar"><div className="bubble">Waiting for the next customer...</div></section>
  const percent = Math.max(0, customer.patience / customer.patienceMax)
  return (
    <section className="customer-queue-bar">
      <div className="order-slip">
        <span className="order-name">{customer.name}</span>
        <div className="order-items">{customer.order.map((kind, i) => <div className="order-token" key={`${kind}-${i}`}><ItemIllustration kind={kind} compact /><span>{CATALOG[kind].name}</span></div>)}</div>
      </div>
      <div className="bubble"><strong>{customer.archetype === 'utang' ? 'Puwede bang lista?' : 'Pwede po nito:'}</strong><span>{customer.archetype === 'suki' ? 'Suki' : customer.archetype === 'commuter' ? 'Commuter' : 'Lista Neighbor'}</span></div>
      <div className={`patience-ring ${percent < 0.2 ? 'danger' : ''}`} style={{ '--patience': `${percent * 360}deg` } as React.CSSProperties}>
        <span>{Math.ceil(customer.patience)}</span>
      </div>
    </section>
  )
}
