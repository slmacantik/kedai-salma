
import { useState } from 'react'
import { TESTIMONI_URL } from '../data/config.js'
import { PRODUCTS } from '../data/products.js'
import { waLink } from '../utils.js'
import Img from './Img.jsx'

export const Testimonials = () => (
  <section id="testimoni" className="panel center">
    <h2>♡ Testimoni Pelanggan</h2>
    <a
      className="btn"
      href={TESTIMONI_URL}
      target="_blank"
      rel="noreferrer"
    >
      Lihat Semua Testimoni
    </a>
  </section>
)

export const Loyalty = () => (
  <section id="loyalty" className="panel center">
    <h2>☁️ LOYALTY CARD ♡</h2>
    <Img
      file="loyaltycard.jpg"
      alt="Loyalty card"
      className="loyalty"
    />
    <p>Setiap transaksi minimal Rp15.000 = 1 stamp.</p>
    <p>
      Kumpulkan 10 stamp untuk mendapatkan 1 aplikasi premium GRATIS!
    </p>
    <small>Stamp dicatat manual oleh admin.</small>
  </section>
)

export function Warranty() {
  const [productIndex, setProductIndex] = useState(0)
  const [planIndex, setPlanIndex] = useState(0)
  const [optionIndex, setOptionIndex] = useState(0)
  const [order, setOrder] = useState('')
  const [phone, setPhone] = useState('')
  const [problem, setProblem] = useState('')
  const [error, setError] = useState('')

  const product = PRODUCTS[productIndex]
  const plan = product.plans[planIndex]
  const option = plan.options[optionIndex]

  const changeProduct = (value) => {
    setProductIndex(Number(value))
    setPlanIndex(0)
    setOptionIndex(0)
  }

  const changePlan = (value) => {
    setPlanIndex(Number(value))
    setOptionIndex(0)
  }

  const submit = (e) => {
    e.preventDefault()

    if (!order.trim() || !phone.trim() || !problem.trim()) {
      setError('Mohon lengkapi semua data garansi.')
      return
    }

    setError('')

    const message = [
      'PENGAJUAN GARANSI KEDAI SALMA ♡',
      '',
      `Aplikasi: ${product.name}`,
      `Paket: ${plan.name}`,
      `Durasi: ${option.duration}`,
      `Nomor Pesanan: ${order.trim()}`,
      `Nomor WhatsApp Pelanggan: ${phone.trim()}`,
      '',
      'KENDALA / PROBLEM',
      problem.trim(),
      '',
      'Mohon bantu cek kendala pesanan saya. Terima kasih.'
    ].join('\n')

    window.location.href = waLink(message)
  }

  return (
    <section id="garansi" className="panel warranty-section">
      <h2>♡ Form Pengajuan Garansi</h2>

      <p className="form-intro">
        Isi data pesanan dengan benar agar admin dapat membantu pengecekan.
      </p>

      <form onSubmit={submit} className="warranty-form">
        <label>
          Aplikasi yang bermasalah
          <select
            value={productIndex}
            onChange={(e) => changeProduct(e.target.value)}
          >
            {PRODUCTS.map((p, i) => (
              <option value={i} key={p.name}>
                {p.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Paket
          <select
            value={planIndex}
            onChange={(e) => changePlan(e.target.value)}
          >
            {product.plans.map((p, i) => (
              <option value={i} key={p.name}>
                {p.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Durasi
          <select
            value={optionIndex}
            onChange={(e) => setOptionIndex(Number(e.target.value))}
          >
            {plan.options.map((o, i) => (
              <option value={i} key={o.duration}>
                {o.duration}
              </option>
            ))}
          </select>
        </label>

        <label>
          Nomor pesanan
          <input
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            placeholder="Contoh: KS-20270101-ABCD"
          />
        </label>

        <label>
          Nomor WhatsApp pelanggan
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Nomor WhatsApp yang bisa dihubungi"
          />
        </label>

        <label>
          Kendala / Problem
          <textarea
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="Contoh: Tidak bisa login, akun terkena back free, akun error, atau kendala lainnya."
            rows="4"
          />
        </label>

        {error && <p className="err">{error}</p>}

        <button type="submit" className="order">
          KIRIM PENGAJUAN VIA WHATSAPP
        </button>
      </form>

      <small>
        Pengajuan akan dibuka di WhatsApp. Tekan tombol kirim di WhatsApp
        untuk mengirim pesan ke admin.
      </small>
    </section>
  )
}

export const Help = () => (
  <section id="bantuan" className="panel center">
    <h2>☁️ Butuh Bantuan?</h2>
    <p>
      Ada kendala saat order? Hubungi aku melalui WhatsApp, ya!
    </p>
    <a
      className="btn"
      href={waLink()}
      target="_blank"
      rel="noreferrer"
    >
      Chat Admin via WhatsApp ♡
    </a>
  </section>
)
