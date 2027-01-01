
import { useState } from 'react'
import { PRODUCTS } from '../data/products.js'
import Img from './Img.jsx'

function Card({ product, onBuy }) {
  return (
    <article className="card">
      <Img
        file={product.image}
        alt={product.name}
        className="logo"
      />

      <h3>{product.name}</h3>

      <button onClick={() => onBuy({ product, pi: 0, oi: 0 })}>
        Pilih paket
      </button>
    </article>
  )
}

export default function Catalog({ onBuy }) {
  const [q, setQ] = useState('')

  const list = PRODUCTS.filter((p) =>
    p.name.toLowerCase().includes(q.trim().toLowerCase())
  )

  return (
    <section id="katalog">
      <h2>Katalog aplikasi</h2>

      <input
        className="search"
        type="search"
        aria-label="Cari aplikasi"
        placeholder="Cari aplikasi…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />

      <div className="grid">
        {list.map((p) => (
          <Card key={p.name} product={p} onBuy={onBuy} />
        ))}
      </div>

      {!list.length && (
        <p className="panel">
          Aplikasi tidak ditemukan. Coba nama lain.
        </p>
      )}
    </section>
  )
}
