
import { useEffect, useState } from 'react'
import { PAYMENTS, VOUCHER_DISCOUNT } from '../data/config.js'
import {
  rupiah,
  voucherError,
  isOpen,
  orderId,
  tanggal,
  waLink,
  asset,
  getDailyVoucher
} from '../utils.js'
import Img from './Img.jsx'

const EMPTY = {
  nama: '',
  device: '',
  domisili: '',
  catatan: '',
  email: ''
}

const FIELDS = [
  ['nama', 'Nama', 'Masukkan nama kamu'],
  ['device', 'Device', 'Contoh: iPhone 12, Samsung TV'],
  ['domisili', 'Domisili', 'Contoh: Bogor'],
  ['catatan', 'Catatan', 'Catatan untuk admin']
]

const SCREENSHOT_PRODUCTS = [
  'Netflix',
  'Disney+',
  'HBO Max',
  'Spotify',
  'Loklok',
  'WeTV',
  'YouTube',
  'CapCut',
  'iQIYI',
  'Prime Video',
  'Vidio Platinum',
  'VIU',
  'GPT Plus',
  'Youku',
  'Bstation'
]

const PICSART_RENEWAL_NOTE =
  'Menggunakan sistem renewal, jadi akun akan diperbarui dengan akun baru secara berkala sesuai jadwal sistem. Tenang, pergantian akun bukan setiap hari, ya! Admin akan menginformasikan jika ada pergantian akun.'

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

  const product = choice?.product

  useEffect(() => {
    if (!product) return

    setData(EMPTY)
    setQty(1)
    setPay('')
    setCode('')
    setApplied('')
    setMsg('')
    setError('')
    setCopied('')
    setZoom(false)
  }, [product])

  if (!choice) return null

  const { pi, oi } = choice
  const plan = product.plans[pi]
  const opt = plan.options[oi]
  const open = isOpen(now)
  const dailyVoucher = getDailyVoucher(now)

  const active = Boolean(
    applied && !voucherError(applied, opt.voucher, now)
  )

  const subtotal = opt.price * qty
  const discount = active ? VOUCHER_DISCOUNT : 0
  const total = subtotal - discount
  const method = PAYMENTS.find((x) => x.id === pay)

  const showScreenshotNote = SCREENSHOT_PRODUCTS.includes(product.name)

  const showPicsartRenewalNote =
    product.name === 'PicsArt' &&
    plan.name === 'PRIVATE — RENEWAL'

  const set = (k) => (e) =>
    setData((old) => ({
      ...old,
      [k]: e.target.value
    }))

  const apply = () => {
    const c = code.trim().toUpperCase()
    const err = voucherError(c, opt.voucher, now)

    setApplied(err ? '' : c)
    setMsg(
      err || `Voucher dipakai, potongan ${rupiah(VOUCHER_DISCOUNT)}.`
    )
  }

  const copyVoucher = async () => {
    if (!dailyVoucher) return

    try {
      await navigator.clipboard.writeText(dailyVoucher.code)
      setCopied('voucher')
    } catch {
      setCopied('voucher-failed')
    }
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(
        method.number.replaceAll(' ', '')
      )
      setCopied(pay)
    } catch {
      setCopied('gagal')
    }
  }

  const order = () => {
    if (!isOpen(new Date())) {
      return setError(
        'Kedai sedang tutup. Order bisa dilakukan pukul 07.00–22.00 WIB.'
      )
    }

    const required = [
      'nama',
      'device',
      'domisili',
      ...(product.needsEmail ? ['email'] : [])
    ]

    if (required.some((k) => !data[k].trim())) {
      return setError('Lengkapi semua data yang wajib diisi.')
    }

    if (
      product.needsEmail &&
      !/^\S+@\S+\.\S+$/.test(data.email.trim())
    ) {
      return setError('Format email belum benar.')
    }

    if (!pay) {
      return setError('Pilih metode pembayaran dulu.')
    }

    const d = new Date()

    if (applied && voucherError(applied, opt.voucher, d)) {
      setApplied('')
      setMsg('')
      return setError(
        'Voucher sudah tidak berlaku karena hari berganti. Cek total lalu tekan order lagi.'
      )
    }

    const text = [
      'PESANAN KEDAI SALMA ♡',
      '',
      `Nomor Pesanan: ${orderId(d)}`,
      `Tanggal: ${tanggal(d)}`,
      '',
      'DATA PELANGGAN',
      `Nama: ${data.nama}`,
      `Device: ${data.device}`,
      `Domisili: ${data.domisili}`,
      `Catatan: ${data.catatan || '-'}`,
      ...(product.needsEmail ? [`Send Email: ${data.email}`] : []),
      '',
      'DETAIL PESANAN',
      `Produk: ${product.name}`,
      `Paket: ${plan.name}`,
      `Durasi: ${opt.duration}`,
      `Jumlah: ${qty}`,
      `Harga Satuan: ${rupiah(opt.price)}`,
      `Subtotal: ${rupiah(subtotal)}`,
      `Diskon: ${discount ? `${rupiah(discount)} (${applied})` : rupiah(0)}`,
      `Total Pembayaran: ${rupiah(total)}`,
      `Metode Pembayaran: ${method.label}`,
      '',
      'Tolong dicek dan diproses yaa kak. Terima kasih! 🍅'
    ].join('\n')

    window.location.href = waLink(text)
  }

  return (
    <>
      <div
        className="order-modal-backdrop"
        onClick={() => setChoice(null)}
      >
        <div
          className="order-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`Pesan ${product.name}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="order-modal-header">
            <h2>Pesan {product.name}</h2>
            <button
              type="button"
              className="close-modal"
              onClick={() => setChoice(null)}
            >
              ×
            </button>
          </div>

          <div className="order-modal-content">
            <div className="order-product">
              <Img
                file={product.image}
                alt={product.name}
                className="logo"
              />
              <strong>{product.name}</strong>
            </div>

            {showScreenshotNote && (
              <p className="warranty-note">
                Wajib kirim screenshot bukti login setelah berhasil masuk.
                Tidak ada screenshot bukti login = tidak ada garansi.
              </p>
            )}

            {product.notes?.length > 0 && (
              <div className="product-notes">
                <strong>Catatan produk</strong>
                {product.notes.map((note, i) => (
                  <p key={i}>{note}</p>
                ))}
              </div>
            )}

            {showPicsartRenewalNote && (
              <div className="product-notes">
                <strong>Informasi Renewal</strong>
                <p>{PICSART_RENEWAL_NOTE}</p>
              </div>
            )}

            <label>
              Paket
              <select
                value={pi}
                onChange={(e) =>
                  setChoice({
                    product,
                    pi: +e.target.value,
                    oi: 0
                  })
                }
              >
                {product.plans.map((x, i) => (
                  <option key={x.name} value={i}>
                    {x.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Durasi
              <select
                value={oi}
                onChange={(e) =>
                  setChoice({
                    product,
                    pi,
                    oi: +e.target.value
                  })
                }
              >
                {plan.options.map((x, i) => (
                  <option key={x.duration} value={i}>
                    {x.duration}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Jumlah
              <input
                type="number"
                min="1"
                max="99"
                value={qty}
                onChange={(e) =>
                  setQty(
                    Math.min(
                      99,
                      Math.max(1, Math.floor(+e.target.value) || 1)
                    )
                  )
                }
              />
            </label>

            <div className="price-summary">
              <p>
                Harga satuan <strong>{rupiah(opt.price)}</strong>
              </p>
              <p>
                Subtotal <strong>{rupiah(subtotal)}</strong>
              </p>
            </div>

            {dailyVoucher && (
              <div className="voucher-reminder">
                <span>Voucher hari {dailyVoucher.day}</span>
                <strong>{dailyVoucher.code}</strong>
                <button type="button" onClick={copyVoucher}>
                  {copied === 'voucher' ? 'Tersalin ♡' : 'Salin kode'}
                </button>

                {copied === 'voucher-failed' && (
                  <small>
                    Gagal menyalin. Kamu bisa salin kode secara manual.
                  </small>
                )}

                {!opt.voucher && (
                  <small>
                    Paket ini tidak termasuk paket promo.
                  </small>
                )}
              </div>
            )}

            {opt.voucher && (
              <div className="voucher-area">
                <label>
                  Kode voucher (opsional)
                  <input
                    placeholder="Masukkan kode voucher"
                    value={code}
                    onChange={(e) => {
                      setCode(e.target.value)
                      setApplied('')
                      setMsg('')
                    }}
                  />
                </label>

                <button type="button" onClick={apply}>
                  Pakai Voucher
                </button>

                {msg && (
                  <p className={active ? 'ok' : 'err'}>
                    {msg}
                  </p>
                )}
              </div>
            )}

            <div className="price-summary final-total">
              <p>
                Diskon <strong>{rupiah(discount)}</strong>
              </p>
              <p className="big">
                Total pembayaran <strong>{rupiah(total)}</strong>
              </p>
            </div>

            <h3>Data pelanggan</h3>

            {FIELDS.map(([k, label, placeholder]) => (
              <label key={k}>
                {label}
                <input
                  value={data[k]}
                  placeholder={placeholder}
                  onChange={set(k)}
                />
              </label>
            ))}

            {product.needsEmail && (
              <label>
                Send Email
                <input
                  type="email"
                  required
                  value={data.email}
                  placeholder="Masukkan email kamu"
                  onChange={set('email')}
                />
              </label>
            )}

            <h3>Metode pembayaran</h3>

            <fieldset id="pembayaran">
              <legend>Pilih pembayaran</legend>

              {PAYMENTS.map((x) => (
                <label
                  key={x.id}
                  className={`chip ${pay === x.id ? 'on' : ''}`}
                >
                  <input
                    type="radio"
                    name="pay"
                    checked={pay === x.id}
                    onChange={() => {
                      setPay(x.id)
                      setCopied('')
                    }}
                  />
                  {x.label}
                </label>
              ))}
            </fieldset>

            {method?.number && (
              <div className="paybox">
                <span>
                  {method.label}
                  <b>{method.number}</b>
                </span>

                <button type="button" onClick={copy}>
                  {copied === pay ? 'Tersalin ♡' : 'Salin nomor'}
                </button>

                {copied === 'gagal' && (
                  <p className="err">
                    Gagal menyalin. Tekan lama nomornya.
                  </p>
                )}
              </div>
            )}

            {pay === 'QRIS' && (
              <div className="qris">
                <button
                  type="button"
                  className="plain"
                  onClick={() => setZoom(true)}
                >
                  <Img
                    file="qrisama.png"
                    alt="QRIS Kedai Salma"
                  />
                </button>
                <p>
                  Scan QRIS sesuai total pembayaran.
                  Ketuk gambar untuk memperbesar.
                </p>
              </div>
            )}

            {error && (
              <p className="err" role="alert">
                {error}
              </p>
            )}

            <button
              type="button"
              className="order"
              onClick={order}
              disabled={!open}
            >
              ORDER VIA WHATSAPP
            </button>

            {!open && (
              <p className="err">
                Kedai sedang tutup. Order dibuka lagi pukul 07.00 WIB.
              </p>
            )}
          </div>
        </div>
      </div>

      {zoom && (
        <div
          className="qris-zoom"
          onClick={() => setZoom(false)}
        >
          <img
            src={asset('qrisama.png')}
            alt="QRIS diperbesar"
          />
          <button
            type="button"
            onClick={() => setZoom(false)}
          >
            Tutup
          </button>
        </div>
      )}
    </>
  )
}
