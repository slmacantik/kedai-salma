import { TESTIMONI_URL } from '../data/config.js'
import { waLink } from '../utils.js'
import Img from './Img.jsx'

export const Testimonials = () => <section id="testimoni" className="panel center">
  <h2>What They Said ♡</h2>
  <a className="btn" href={TESTIMONI_URL} target="_blank" rel="noreferrer">See All Testimonials</a></section>

export const Loyalty = () => <section id="loyalty" className="panel center">
  <h2>☁️ LOYALTY CARD ♡</h2>
  <Img file="loyaltycard.jpg" alt="Loyalty card" className="loyalty" />
  <p>Every order brings you closer to a little reward!</p>
  <p>Setiap pembelian minimal Rp15.000 akan mendapatkan 1 stamp.</p>
  <p>Kumpulkan 10 stamps dan kamu berhak mendapatkan 1 aplikasi premium GRATIS dari aku!</p>
  <p>Thank you for always supporting my little shop. ♡</p>
  <small>Stamp dicatat manual oleh admin, tidak tersimpan otomatis di website.</small></section>

export const Help = () => <section id="bantuan" className="panel center">
  <h2>☁️ Need a Little Help?</h2>
  <p>Having trouble placing your order or need some assistance?</p>
  <p>No worries! Feel free to contact me through WhatsApp. I'll be happy to help you. ♡</p>
  <a className="btn" href={waLink()} target="_blank" rel="noreferrer">Chat Me on WhatsApp</a></section>
