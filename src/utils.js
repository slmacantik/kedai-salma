
import { OPEN_HOUR, CLOSE_HOUR, VOUCHERS, ADMIN_WA } from './data/config.js'

export const rupiah = (n) =>
  'Rp' + Number(n).toLocaleString('id-ID')

export const asset = (file) =>
  `${import.meta.env.BASE_URL}${file}`

export const waLink = (text = '') =>
  `https://wa.me/${ADMIN_WA}` +
  (text ? `?text=${encodeURIComponent(text)}` : '')

const wib = (date, options) =>
  new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jakarta',
    ...options,
  }).format(date)

export const isOpen = (date) => {
  const hour = Number(wib(date, {
    hour: '2-digit',
    hourCycle: 'h23',
  }))

  return hour >= OPEN_HOUR && hour < CLOSE_HOUR
}

export function getDailyVoucher(date = new Date()) {
  const day = wib(date, { weekday: 'long' })
  const voucher = VOUCHERS[day]

  return voucher
    ? { code: voucher[0], day: voucher[1] }
    : null
}

export function voucherError(code, eligible, now) {
  if (!eligible) return 'Paket ini tidak bisa memakai voucher.'

  const day = Object.keys(VOUCHERS).find(
    (key) => VOUCHERS[key][0] === code
  )

  if (!day) return 'Kode voucher salah.'

  if (day !== wib(now, { weekday: 'long' })) {
    return `Kode ${code} hanya berlaku hari ${VOUCHERS[day][1]} (WIB).`
  }

  return ''
}

export function orderId(date) {
  const ymd = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
  }).format(date).replaceAll('-', '')

  return `KS-${ymd}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
}

export const tanggal = (date) =>
  new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(date) + ' WIB'
