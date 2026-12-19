import type { DayLedger } from '../../types/game'

export default function EndOfDayLedger({ ledger, day, onNext }: { ledger: DayLedger; day: number; onNext: () => void }) {
  const entries = [
    ['Gross Sales', ledger.gross],
    ['Cost of Goods', -ledger.cogs],
    ['Customer Tips', ledger.tips],
    ['Cashier Errors', -ledger.errors * 15],
    ['Utang Collected', ledger.utang],
  ]
  const net = entries.reduce((sum, [, amount]) => sum + Number(amount), 0)
  return (
    <div className="ledger-modal">
      <article className="receipt">
        <header><strong>DAILY LEDGER</strong><span>DAY {day} • SARINGAN SARI-SARI</span></header>
        <div className="receipt-rule" />
        {entries.map(([label, amount]) => <div className="receipt-row" key={String(label)}><span>{label}</span><strong>{Number(amount) >= 0 ? '+' : '−'}₱{Math.abs(Number(amount)).toLocaleString()}</strong></div>)}
        <div className="receipt-rule" />
        <div className="receipt-total"><span>NET PROFIT</span><strong>₱{net.toLocaleString()}</strong></div>
        <div className="receipt-barcode">|||| || |||| | |||| |||</div>
        <button onClick={onNext}>OPEN NEXT DAY</button>
      </article>
    </div>
  )
}
