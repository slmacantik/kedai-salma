import { useEffect, useState } from 'react'
import Catalog from './components/Catalog.jsx'
import Checkout from './components/Checkout.jsx'
import Img from './components/Img.jsx'
import { Testimonials, Loyalty, Help } from './components/Sections.jsx'
import { PRODUCTS } from './data/products.js'
import { BIO } from './data/config.js'
import { isOpen } from './utils.js'

const Clouds = () => <div className="sky" aria-hidden="true"><i className="cloud c1" /><i className="cloud c2" /><i className="cloud c3" /><i className="cloud c4" /></div>

export default function App() {
  const [entered, setEntered] = useState(false)
  const [now, setNow] = useState(new Date())
  const [choice, setChoice] = useState({ product: PRODUCTS[0], pi: 0, oi: 0 })
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 15000); return () => clearInterval(t) }, [])

  if (!entered) return (
    <main className="welcome"><Clouds />
      <div className="hello"><i className="cloud mini" /><h1>Kedai Salma ♡</h1><p>Aplikasi premium, langsung dari atas awan.</p>
        <button onClick={() => { setEntered(true); window.scrollTo(0, 0) }}>Buka Kedai</button></div>
    </main>)

  const buy = (c) => { setChoice(c); document.getElementById('checkout').scrollIntoView({ behavior: 'smooth' }) }
  const open = isOpen(now)
  return (
    <div className="page"><Clouds />
      <nav>{[['profil', 'Profil'], ['katalog', 'Katalog'], ['checkout', 'Checkout'], ['pembayaran', 'Bayar'], ['testimoni', 'Testimoni'], ['loyalty', 'Loyalty'], ['bantuan', 'Bantuan']].map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</nav>
      <header id="profil" className="panel profile">
        <Img file="headerama.png" alt="Header Kedai Salma" className="banner" />
        <div className="ava"><i className="cloud mini" /><Img file="avaama.png" alt="Foto profil" /></div>
        <h1>Kedai Salma ♡</h1>
        <p className="bio">{BIO}</p>
        <p className={`status ${open ? 'open' : 'closed'}`} role="status">{open ? 'OPEN' : 'CLOSED'} · 07.00–22.00 WIB</p>
        {!open && <p>Order dibuka lagi pukul 07.00 WIB.</p>}
      </header>
      <Catalog onBuy={buy} />
      <Checkout choice={choice} setChoice={setChoice} now={now} />
      <Testimonials /><Loyalty /><Help />
      <footer>Kedai Salma ♡</footer>
    </div>)
}
