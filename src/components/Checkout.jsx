import { useEffect, useState } from 'react'
import { PRODUCTS } from '../data/products.js'
import { PAYMENTS, VOUCHER_DISCOUNT } from '../data/config.js'
import { rupiah, voucherError, isOpen, orderId, tanggal, waLink, asset } from '../utils.js'
import Img from './Img.jsx'

const EMPTY = { nama: '', device: '', domisili: '', wa: '', catatan: '', email: '' }
const FIELDS = [['nama', 'Nama', 'Masukkan nama kamu'], ['device', 'Device', 'Contoh: iPhone 12, Samsung TV'],
  ['domisili', 'Domisili', 'Contoh: Bogor'], ['wa', 'WhatsApp', 'Contoh: 08xxxxxxxxxx'], ['catatan', 'Catatan', 'Catatan untuk admin']]

export default function Checkout({ choice, setChoice, now }) {
  const [data, setData] = useState(EMPTY)
  const [qty, setQty] = useState(1)
  const [pay, setPay] = useState('')
  const [code, setCode] = useState('')
  const [applied, setApplied] = useState('')
  const [msg, setMsg] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState('')
  const [zoom, setZoom] = useState(false)
  const { product, pi, oi } = choice
  const plan = product.plans[pi], opt = plan.options[oi]

  useEffect(() => { setApplied(''); setCode(''); setMsg(''); setError('') }, [product, pi, oi])

  const open = isOpen(now)
  const active = applied && !voucherError(applied, opt.voucher, now)
  const subtotal = opt.price * qty
  const discount = active ? VOUCHER_DISCOUNT : 0
  const total = subtotal - discount
  const method = PAYMENTS.find((x) => x.id === pay)
  const set = (k) => (e) => setData({ ...data, [k]: e.target.value })

  const apply = () => {
    const c = code.trim().toUpperCase()
    const err = voucherError(c, opt.voucher, new Date())
    setApplied(err ? '' : c)
    setMsg(err || `Voucher dipakai, potongan ${rupiah(VOUCHER_DISCOUNT)}.`)
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(method.number.replaceAll(' ', '')); setCopied(pay) }
    catch { setCopied('gagal') }
  }
  const order = () => {
    if (!isOpen(new Date())) return setError('Kedai sedang tutup. Order bisa dilakukan pukul 07.00–22.00 WIB.')
    const required = ['nama', 'device', 'domisili', 'wa', ...(product.needsEmail ? ['email'] : [])]
    if (required.some((k) => !data[k].trim())) return setError('Lengkapi nama, device, domisili, WhatsApp' + (product.needsEmail ? ', dan Send Email.' : '.'))
    if (!/^(\+?62|0)\d{8,13}$/.test(data.wa.replace(/[\s-]/g, ''))) return setError('Nomor WhatsApp belum benar. Contoh: 08xxxxxxxxxx')
    if (product.needsEmail && !/^\S+@\S+\.\S+$/.test(data.email.trim())) return setError('Format email belum benar.')
    if (!pay) return setError('Pilih metode pembayaran dulu.')
    const d = new Date()
    if (applied && voucherError(applied, opt.voucher, d)) { setApplied(''); setMsg(''); return setError('Voucher sudah tidak berlaku karena hari berganti. Cek total lalu tekan order lagi.') }
    setError('')
    const text = [
      'PESANAN KEDAI SALMA ♡', '', `Nomor Pesanan: ${orderId(d)}`, `Tanggal: ${tanggal(d)}`, '',
      'DATA PELANGGAN', `Nama: ${data.nama}`, `WhatsApp: ${data.wa}`, `Device: ${data.device}`, `Domisili: ${data.domisili}`,
      `Catatan: ${data.catatan || '-'}`, ...(product.needsEmail ? [`Send Email: ${data.email}`] : []), '',
      'DETAIL PESANAN', `Produk: ${product.name}`, `Paket: ${plan.name}`, `Durasi: ${opt.duration}`, `Jumlah: ${qty}`,
      `Harga Satuan: ${rupiah(opt.price)}`, `Subtotal: ${rupiah(subtotal)}`,
      `Diskon: ${discount ? `${rupiah(discount)} (${applied})` : rupiah(0)}`, `Total Pembayaran: ${rupiah(total)}`,
      `Metode Pembayaran: ${method.label}`, '', 'Tolong dicek dan diproses yaa kak. Terima kasih! 🍅'].join('\n')
    window.location.href = waLink(text)
  }

  return (
    <section id="checkout">
      <h2>Checkout</h2>
      <div className="panel form">
        <label>Aplikasi<select value={product.name} onChange={(e) => setChoice({ product: PRODUCTS.find((x) => x.name === e.target.value), pi: 0, oi: 0 })}>
          {PRODUCTS.map((x) => <option key={x.name}>{x.name}</option>)}</select></label>
        <label>Paket<select value={pi} onChange={(e) => setChoice({ product, pi: +e.target.value, oi: 0 })}>
          {product.plans.map((x, i) => <option key={x.name} value={i}>{x.name}</option>)}</select></label>
        <label>Durasi<select value={oi} onChange={(e) => setChoice({ product, pi, oi: +e.target.value })}>
          {plan.options.map((x, i) => <option key={x.duration} value={i}>{x.duration} · {rupiah(x.price)}</option>)}</select></label>
        <label>Jumlah<input type="number" min="1" max="99" value={qty} onChange={(e) => setQty(Math.min(99, Math.max(1, Math.floor(+e.target.value) || 1)))} /></label>
        {FIELDS.map(([k, l, ph]) => <label key={k}>{l}<input value={data[k]} placeholder={ph} onChange={set(k)} inputMode={k === 'wa' ? 'tel' : undefined} /></label>)}
        {product.needsEmail && <label>Send Email<input type="email" required value={data.email} placeholder="Masukkan email kamu" onChange={set('email')} /></label>}
        {opt.voucher && <div className="wide row">
          <input aria-label="Masukkan Kode Voucher" placeholder="Masukkan Kode Voucher" value={code} onChange={(e) => { setCode(e.target.value); setApplied(''); setMsg('') }} />
          <button type="button" onClick={apply}>Pakai</button></div>}
        {opt.voucher && msg && <p className={`wide ${active ? 'ok' : 'err'}`} role="status">{msg}</p>}

        <fieldset className="wide" id="pembayaran"><legend>Metode pembayaran</legend>
          {PAYMENTS.map((x) => <label key={x.id} className={`chip ${pay === x.id ? 'on' : ''}`}>
            <input type="radio" name="pay" checked={pay === x.id} onChange={() => { setPay(x.id); setCopied('') }} />{x.label}</label>)}
        </fieldset>
        {method?.number && <div className="wide paybox"><span>{method.label}<b>{method.number}</b></span>
          <button type="button" onClick={copy}>{copied === pay ? 'Tersalin ♡' : 'Salin nomor'}</button>
          {copied === 'gagal' && <span className="err">Gagal menyalin. Tekan lama nomornya.</span>}</div>}
        {pay === 'QRIS' && <div className="wide qris">
          <button type="button" className="plain" onClick={() => setZoom(true)} aria-label="Perbesar QRIS"><Img file="qrisama.png" alt="QRIS Kedai Salma" /></button>
          <p>Scan QRIS, bayar sesuai total, lalu kirim bukti bayar ke admin lewat WhatsApp. Ketuk gambar untuk memperbesar.</p></div>}

        <dl className="wide total">
          <dt>Harga satuan</dt><dd>{rupiah(opt.price)}</dd>
          <dt>Subtotal</dt><dd>{rupiah(subtotal)}</dd>
          <dt>Diskon</dt><dd>{rupiah(discount)}</dd>
          <dt className="big">Total pembayaran</dt><dd className="big">{rupiah(total)}</dd>
        </dl>
        {error && <p className="wide err" role="alert">{error}</p>}
        <button type="button" className="wide order" onClick={order} disabled={!open}>ORDER VIA WHATSAPP</button>
        {!open && <p className="wide err" role="status">Kedai sedang tutup. Order dibuka lagi pukul 07.00 WIB.</p>}
      </div>
      {zoom && <div className="modal" role="dialog" aria-modal="true" onClick={() => setZoom(false)}>
        <img src={asset('qrisama.png')} alt="QRIS diperbesar" /><button autoFocus>Tutup</button></div>}
    </section>
  )
}
