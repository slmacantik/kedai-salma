import { OPEN_HOUR, CLOSE_HOUR, VOUCHERS, ADMIN_WA } from './data/config.js'
export const rupiah = (n) => 'Rp' + n.toLocaleString('id-ID')
export const asset = (f) => `${import.meta.env.BASE_URL}assets/${f}`
export const waLink = (text = '') => `https://wa.me/${ADMIN_WA}` + (text ? `?text=${encodeURIComponent(text)}` : '')
const wib = (date, opts) => new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jakarta', ...opts }).format(date)
export const isOpen = (d) => { const h = Number(wib(d, { hour: '2-digit', hourCycle: 'h23' })); return h >= OPEN_HOUR && h < CLOSE_HOUR }
export function voucherError(code, eligible, now) {
  if (!eligible) return 'Paket ini tidak bisa memakai voucher.'
  const day = Object.keys(VOUCHERS).find((k) => VOUCHERS[k][0] === code)
  if (!day) return 'Kode voucher salah.'
  if (day !== wib(now, { weekday: 'long' })) return `Kode ${code} hanya berlaku hari ${VOUCHERS[day][1]} (WIB).`
  return ''
}
export function orderId(d) {
  const ymd = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(d).replaceAll('-', '')
  return `KS-${ymd}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
}
export const tanggal = (d) => new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta', dateStyle: 'long', timeStyle: 'short' }).format(d) + ' WIB'
