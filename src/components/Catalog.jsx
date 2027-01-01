import { useState } from 'react'
import { PRODUCTS } from '../data/products.js'
import { rupiah } from '../utils.js'
import Img from './Img.jsx'

function Card({ product, onBuy }) {
  const [pi, setPi] = useState(0)
  const [oi, setOi] = useState(0)
  const plan = product.plans[pi], opt = plan.options[oi]
  return (
    <article className="card">
      <Img file={product.image} alt={product.name} className="logo" />
      <h3>{product.name}</h3>
      <label>Paket<select value={pi} onChange={(e) => { setPi(+e.target.value); setOi(0) }}>
        {product.plans.map((x, i) => <option key={x.name} value={i}>{x.name}</option>)}</select></label>
      <label>Durasi<select value={oi} onChange={(e) => setOi(+e.target.value)}>
        {plan.options.map((x, i) => <option key={x.duration} value={i}>{x.duration} · {rupiah(x.price)}</option>)}</select></label>
      <p className="price">{rupiah(opt.price)}</p>
      {opt.voucher && <small className="tag">Bisa pakai voucher</small>}
      {product.notes && <details><summary>Keterangan</summary>{product.notes.map((n) => <p key={n}>{n}</p>)}</details>}
      <button onClick={() => onBuy({ product, pi, oi })}>Pilih paket</button>
    </article>
  )
}

export default function Catalog({ onBuy }) {
  const [q, setQ] = useState('')
  const list = PRODUCTS.filter((p) => p.name.toLowerCase().includes(q.trim().toLowerCase()))
  return (
    <section id="katalog">
      <h2>Katalog aplikasi</h2>
      <input className="search" type="search" aria-label="Cari aplikasi" placeholder="Cari aplikasi…" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="grid">{list.map((p) => <Card key={p.name} product={p} onBuy={onBuy} />)}</div>
      {!list.length && <p className="panel">Aplikasi tidak ditemukan. Coba nama lain.</p>}
    </section>
  )
}
