import { useEffect, useState } from 'react'
import Catalog from './components/Catalog.jsx'
import Checkout from './components/Checkout.jsx'
import Img from './components/Img.jsx'
import {
  Testimonials,
  Loyalty,
  Help,
  Warranty,
} from './components/Sections.jsx'
import { BIO, VOUCHER_DISCOUNT } from './data/config.js'
import { getDailyVoucher, isOpen, rupiah } from './utils.js'

function Clouds() {
  return (
    <div className="sky" aria-hidden="true">
      <i className="cloud c1" />
      <i className="cloud c2" />
      <i className="cloud c3" />
      <i className="cloud c4" />
    </div>
  )
}

function Icon({ name }) {
  const paths = {
    home: (
      <>
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v12h14V9" />
        <path d="M9 21v-7h6v7" />
      </>
    ),
    catalog: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    chat: (
      <>
        <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" />
      </>
    ),
    gift: (
      <>
        <rect x="3" y="8" width="18" height="13" rx="2" />
        <path d="M12 8v13M3 12h18M12 8H7.5a2.5 2.5 0 1 1 2.5-2.5V8zm0 0h4.5A2.5 2.5 0 1 0 14 5.5V8" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    phone: (
      <>
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.4 2.8a2 2 0 0 1-.6 1.7L7 10a16 16 0 0 0 6 6l1.8-1.9a2 2 0 0 1 1.7-.6l2.8.4a2 2 0 0 1 1.7 2z" />
      </>
    ),
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

const MENU = [
  ['profil', 'Home', 'home'],
  ['katalog', 'Katalog', 'catalog'],
  ['testimoni', 'Testimoni', 'chat'],
  ['loyalty', 'Loyalty', 'gift'],
  ['garansi', 'Garansi', 'shield'],
  ['bantuan', 'Bantuan', 'phone'],
]

export default function App() {
  const [entered, setEntered] = useState(false)
  const [showPromo, setShowPromo] = useState(false)
  const [now, setNow] = useState(() => new Date())
  const [choice, setChoice] = useState(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date())
    }, 15000)

    return () => clearInterval(timer)
  }, [])

  // Welcome loading otomatis
  useEffect(() => {
    const timer = setTimeout(() => {
      const currentDate = new Date()
      const dailyVoucher = getDailyVoucher(currentDate)

      setNow(currentDate)
      setEntered(true)
      setShowPromo(Boolean(dailyVoucher))

      window.scrollTo({
        top: 0,
        behavior: 'instant',
      })
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    document.body.style.overflow = choice ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [choice])

  const open = isOpen(now)
  const voucher = getDailyVoucher(now)

  if (!entered) {
    return (
      <main className="welcome welcome-new">
        <Clouds />

        <div className="welcome-cloud-card">
          <div className="welcome-avatar">
            <Img
              file="avaama.png"
              alt="Profil Kedai Salma"
            />
          </div>

          <h1 className="welcome-title">
            Kedai Salma ♡
          </h1>

          <p className="welcome-peep">
            peep, peep! ♡
          </p>

          <p className="welcome-description">
            Di tengah pencarian aplikasi premium kamu,
            toko kecil penuh euforia ini punya semua
            yang kamu butuhin.
          </p>

          <p className="welcome-highlight">
            Lengkap, terpercaya, dan prosesnya sat-set!
          </p>

          <p className="welcome-sign">
            Welcome to Kedai Salma ♡
          </p>

          <div
            className="welcome-loading"
            role="status"
            aria-label="Sedang menyiapkan Kedai Salma"
          >
            <div className="loading-squares">
              {Array.from({ length: 8 }, (_, i) => (
                <span key={i} style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>

            <p>Preparing your lovely experience...</p>
          </div>
        </div>

        <p className="welcome-bottom">
          Have a lovely day ♡
        </p>
      </main>
    )
  }

  return (
    <div className="page">
      <Clouds />

      <header id="profil" className="panel profile">
        <Img
          file="headerama.png"
          alt="Header Kedai Salma"
          className="banner"
        />

        <div className="ava">
          <i className="cloud mini" />
          <Img
            file="avaama.png"
            alt="Foto profil Kedai Salma"
          />
        </div>

        <h1>Kedai Salma</h1>

        <p className="bio">{BIO}</p>

        <p className={`status ${open ? 'open' : 'closed'}`}>
          {open ? 'OPEN' : 'CLOSED'} · 07.00–22.00 WIB
        </p>

        {!open && (
          <p>
            We will be available again at 07.00 WIB.
          </p>
        )}
      </header>

      <nav
        className="top-nav"
        aria-label="Navigasi utama"
      >
        {MENU.map(([id, label, icon]) => (
          <a key={id} href={`#${id}`}>
            <Icon name={icon} />
            <span>{label}</span>
          </a>
        ))}
      </nav>

      {voucher && (
        <section className="promo-banner">
          <span>
            DAILY PROMO · {voucher.day.toUpperCase()}
          </span>

          <strong>{voucher.code}</strong>

          <p>
            Potongan {rupiah(VOUCHER_DISCOUNT)} untuk paket pilihan.
          </p>
        </section>
      )}

      <Catalog onBuy={setChoice} />

      <Checkout
        choice={choice}
        setChoice={setChoice}
        now={now}
      />

      <Testimonials />

      <Loyalty />

      <Warranty />

      <Help />

      <footer>
        Kedai Salma © 2027
      </footer>

      {showPromo && voucher && (
        <div
          className="promo-overlay"
          onClick={() => setShowPromo(false)}
        >
          <div
            className="promo-popup"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="promo-close"
              onClick={() => setShowPromo(false)}
            >
              ×
            </button>

            <p>♡ SPECIAL DAILY PROMO ♡</p>

            <h2>Today's Voucher</h2>

            <strong>{voucher.code}</strong>

            <p>
              Gunakan kode ini untuk mendapatkan potongan{' '}
              {rupiah(VOUCHER_DISCOUNT)} pada paket pilihan.
            </p>

            <button onClick={() => setShowPromo(false)}>
              Mengerti, yuk belanja!
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
