:root {
font-family: Arial, sans-serif;
color: #294766;
background: #edf5fc;
font-synthesis: none;
text-rendering: optimizeLegibility;
--ink: #294766;
--blue: #6596c9;
--sky: #b8d3ed;
--pale: #edf5fc;
--white: #fff;
--line: #d5e4f2;
--muted: #6e8297;
}

- {
  box-sizing: border-box;
  }

html {
scroll-behavior: smooth;
scroll-padding-top: 20px;
}

body {
margin: 0;
min-width: 320px;
color: var(--ink);
background-color: #dceeff;
background-image: repeating-linear-gradient(
90deg,
transparent 0px,
transparent 17px,
#ffffff 17px,
#ffffff 18px,
transparent 18px,
transparent 36px
);
padding-bottom: 100px;
}

button,
input,
select,
textarea {
font: inherit;
}

button,
.btn {
border: 0;
border-radius: 13px;
background: var(--blue);
color: white;
padding: 12px 18px;
font-weight: 700;
cursor: pointer;
text-decoration: none;
display: inline-block;
transition: .2s ease;
}

button:hover,
.btn:hover {
filter: brightness(.95);
transform: translateY(-1px);
}

button:disabled {
opacity: .5;
cursor: not-allowed;
transform: none;
}

input,
select,
textarea {
width: 100%;
border: 1px solid var(--line);
border-radius: 11px;
padding: 12px;
color: var(--ink);
background: white;
outline: none;
margin-top: 7px;
}

input:focus,
select:focus,
textarea:focus {
border-color: var(--blue);
box-shadow: 0 0 0 3px #6596c922;
}

textarea {
resize: vertical;
}

label {
display: block;
font-size: 14px;
font-weight: 600;
margin: 12px 0;
}

h1,
h2,
h3,
p {
line-height: 1.5;
}

h2 {
margin-top: 0;
text-align: center;
}

section,
header {
scroll-margin-top: 20px;
}

/* Latar dan awan */

.sky {
position: fixed;
inset: 0;
pointer-events: none !important;
overflow: hidden;
z-index: 0;
}

.page,
.welcome {
position: relative;
z-index: 1;
}

.cloud {
position: absolute;
width: 105px;
height: 34px;
border-radius: 40px;
background: #fff;
opacity: .85;
filter: drop-shadow(0 3px 5px #8baecc20);
pointer-events: none;
}

.cloud::before,
.cloud::after {
content: "";
position: absolute;
background: inherit;
border-radius: 50%;
}

.cloud::before {
width: 43px;
height: 43px;
left: 15px;
top: -19px;
}

.cloud::after {
width: 53px;
height: 53px;
right: 12px;
top: -25px;
}

.c1 {
top: 12%;
left: -30px;
}

.c2 {
top: 36%;
right: -40px;
transform: scale(.8);
}

.c3 {
top: 68%;
left: 5%;
transform: scale(.6);
}

.c4 {
top: 85%;
right: 8%;
transform: scale(.7);
}

/* Halaman pembuka */

.welcome {
min-height: 100svh;
display: grid;
place-items: center;
padding: 24px;
text-align: center;
overflow: hidden;
}

.hello {
width: min(100%, 470px);
padding: 42px 25px;
border: 1px solid var(--line);
border-radius: 26px;
background: #ffffffed;
box-shadow: 0 12px 40px #29476618;
}

.hello h1 {
font-size: clamp(34px, 8vw, 48px);
margin: 8px 0;
}

.welcome-label {
letter-spacing: 2px;
font-size: 11px;
color: var(--muted);
}

.welcome-tagline {
font-weight: 700;
}

.welcome-description,
.welcome-footer {
color: var(--muted);
font-size: 14px;
}

.hello button {
margin: 16px 0;
min-width: 160px;
}

/* Konten utama */

.page {
max-width: 900px;
margin: auto;
padding: 22px 16px 35px;
}

.panel {
background: #ffffffed;
border: 1px solid var(--line);
border-radius: 20px;
padding: 22px;
margin: 18px 0;
box-shadow: 0 5px 20px #29476610;
}

.center {
text-align: center;
}

/* Profil */

.profile {
text-align: center;
overflow: hidden;
padding: 0 0 22px;
}

.banner {
display: block;
width: 100%;
max-height: 220px;
object-fit: cover;
}

.ava {
width: 112px;
height: 112px;
margin: -55px auto 8px;
position: relative;
border-radius: 50%;
border: 5px solid white;
background: white;
overflow: hidden;
}

.ava img {
width: 100%;
height: 100%;
object-fit: cover;
}

.ava .mini {
display: none;
}

.profile h1 {
margin: 5px 0;
}

.bio {
max-width: 600px;
margin: 8px auto;
padding: 0 18px;
color: var(--muted);
font-size: 14px;
}

.status {
display: inline-block;
border-radius: 30px;
padding: 6px 15px;
font-size: 12px;
font-weight: 800;
letter-spacing: 1px;
}

.status.open {
color: #286b4a;
background: #e3f5eb;
}

.status.closed {
color: #a24b4b;
background: #fbeaea;
}

/* Navigasi bawah */

.bottom-nav {
position: fixed !important;
z-index: 100;
bottom: 0;
left: 50%;
transform: translateX(-50%);
width: min(100%, 900px);
min-height: 68px;
padding: 8px 5px calc(8px + env(safe-area-inset-bottom));
display: flex;
justify-content: space-around;
align-items: center;
gap: 2px;
background: #ffffffed;
border: 1px solid var(--line);
border-bottom: 0;
border-radius: 17px 17px 0 0;
box-shadow: 0 -5px 22px #29476615;
backdrop-filter: blur(12px);
}

.bottom-nav a {
flex: 1;
min-width: 0;
display: flex;
flex-direction: column;
align-items: center;
justify-content: center;
gap: 4px;
color: var(--ink);
text-decoration: none;
font-size: 10px;
font-weight: 600;
}

.bottom-nav svg {
width: 21px;
height: 21px;
fill: none;
stroke: currentColor;
stroke-width: 1.7;
stroke-linecap: round;
stroke-linejoin: round;
}

.bottom-nav a:active {
color: var(--blue);
}

/* Promo voucher */

.promo-banner {
background: #ffffffed;
border: 1px solid var(--line);
border-radius: 17px;
text-align: center;
padding: 17px;
margin: 18px 0;
box-shadow: 0 5px 18px #2947660b;
}

.promo-banner span,
.promo-popup > p:first-of-type {
color: var(--muted);
font-size: 11px;
letter-spacing: 1.5px;
font-weight: 700;
}

.promo-banner strong,
.promo-popup > strong {
display: block;
font-size: 25px;
letter-spacing: 2px;
color: var(--blue);
margin: 5px;
}

.promo-banner p {
font-size: 13px;
margin: 3px 0;
}

.promo-overlay {
position: fixed;
inset: 0;
z-index: 60;
display: grid;
place-items: center;
padding: 20px;
background: #1c304b88;
}

.promo-popup {
position: relative;
width: min(100%, 390px);
background: white;
border: 1px solid var(--line);
border-radius: 22px;
padding: 30px 23px;
text-align: center;
box-shadow: 0 15px 50px #0002;
}

.promo-popup h2 {
margin: 8px 0;
}

.promo-popup > p:not(:first-of-type) {
color: var(--muted);
font-size: 14px;
}

.promo-close {
position: absolute;
right: 12px;
top: 12px;
padding: 4px 10px;
background: transparent;
color: var(--ink);
font-size: 24px;
}

/* Katalog */

#katalog > h2 {
margin: 25px 0 14px;
}

.search {
display: block;
margin: 0 0 16px;
}

.grid {
display: grid;
grid-template-columns: repeat(2, minmax(0, 1fr));
gap: 12px;
}

.card {
background: #ffffffed;
border: 1px solid var(--line);
border-radius: 17px;
padding: 13px;
text-align: center;
min-width: 0;
box-shadow: 0 4px 14px #2947660d;
}

.card h3 {
font-size: 15px;
margin: 8px 0;
}

.card .logo {
width: 100%;
height: 95px;
object-fit: contain;
border-radius: 10px;
}

.card button {
width: 100%;
padding: 10px 6px;
font-size: 12px;
position: relative;
z-index: 2;
pointer-events: auto;
}

.warranty-note {
background: #f0f6fc;
border: 1px solid #dce9f5;
color: #526e89;
border-radius: 10px;
padding: 9px;
font-size: 10px;
line-height: 1.5;
text-align: left;
}

/* Modal checkout */

.order-modal-backdrop {
position: fixed;
inset: 0;
z-index: 40;
background: #1c304b88;
display: grid;
place-items: center;
padding: 12px;
}

.order-modal {
width: min(100%, 540px);
max-height: 92dvh;
background: white;
border-radius: 20px;
overflow: hidden;
display: flex;
flex-direction: column;
box-shadow: 0 15px 50px #0002;
}

.order-modal-header {
display: flex;
align-items: center;
justify-content: space-between;
padding: 13px 18px;
border-bottom: 1px solid var(--line);
}

.order-modal-header h2 {
margin: 0;
font-size: 18px;
text-align: left;
}

.close-modal {
padding: 3px 10px;
background: transparent;
color: var(--ink);
font-size: 25px;
}

.order-modal-content {
padding: 17px;
overflow-y: auto;
}

.order-product {
display: flex;
align-items: center;
gap: 12px;
margin-bottom: 12px;
}

.order-product .logo {
width: 55px;
height: 55px;
object-fit: contain;
}

.order-modal-content h3 {
font-size: 15px;
margin: 22px 0 8px;
}

.price-summary {
background: #f5f9fd;
border-radius: 12px;
padding: 9px 13px;
margin: 12px 0;
}

.price-summary p {
display: flex;
justify-content: space-between;
gap: 10px;
margin: 7px 0;
font-size: 13px;
}

.final-total {
border: 1px solid var(--line);
}

.final-total .big {
font-size: 16px;
font-weight: 800;
}

.voucher-reminder {
display: flex;
flex-wrap: wrap;
align-items: center;
gap: 8px;
padding: 12px;
margin: 13px 0;
border: 1px solid var(--line);
border-radius: 12px;
background: #f5f9fd;
font-size: 12px;
}

.voucher-reminder strong {
color: var(--blue);
letter-spacing: 1px;
font-size: 15px;
}

.voucher-reminder button {
margin-left: auto;
padding: 8px 12px;
font-size: 11px;
}

.voucher-reminder small {
width: 100%;
color: var(--muted);
}

.voucher-area {
padding: 12px;
background: #f5f9fd;
border-radius: 12px;
margin: 12px 0;
}

.voucher-area button {
margin-top: 9px;
}

.ok {
color: #26764e;
font-size: 13px;
}

.err {
color: #b34343;
font-size: 13px;
}

fieldset {
border: 1px solid var(--line);
border-radius: 12px;
padding: 12px;
}

fieldset legend {
font-size: 13px;
font-weight: 700;
}

.chip {
display: inline-flex;
align-items: center;
gap: 6px;
width: auto;
margin: 4px;
border: 1px solid var(--line);
border-radius: 30px;
padding: 8px 11px;
font-size: 12px;
}

.chip input {
width: auto;
margin: 0;
}

.chip.on {
background: #eaf3fc;
border-color: var(--blue);
}

.paybox {
display: flex;
justify-content: space-between;
align-items: center;
gap: 10px;
flex-wrap: wrap;
background: #f5f9fd;
border-radius: 12px;
padding: 13px;
margin: 12px 0;
font-size: 13px;
}

.paybox b {
display: block;
margin-top: 5px;
}

.paybox button {
padding: 9px 12px;
font-size: 11px;
}

.qris {
text-align: center;
margin: 16px 0;
}

.qris img {
width: min(100%, 230px);
display: block;
margin: auto;
}

.qris p {
font-size: 12px;
color: var(--muted);
}

.plain {
background: transparent;
padding: 0;
width: 100%;
}

.order {
display: block;
width: 100%;
margin-top: 17px;
padding: 14px;
}

.qris-zoom {
position: fixed;
inset: 0;
z-index: 70;
background: #17283dcc;
display: grid;
place-items: center;
padding: 20px;
}

.qris-zoom img {
width: min(90vw, 500px);
max-height: 75vh;
object-fit: contain;
background: white;
border-radius: 15px;
}

.qris-zoom button {
margin-top: 15px;
}

/* Garansi dan bantuan */

.warranty-section {
scroll-margin-top: 18px;
}

.form-intro {
text-align: center;
color: var(--muted);
font-size: 13px;
}

.warranty-form {
max-width: 520px;
margin: auto;
}

.warranty-section > small {
display: block;
text-align: center;
color: var(--muted);
font-size: 11px;
margin-top: 13px;
line-height: 1.6;
}

/* Loyalty dan footer */

.loyalty {
width: min(100%, 430px);
height: auto;
border-radius: 14px;
display: block;
margin: 15px auto;
}

.fallback {
display: grid;
place-items: center;
background: #e8f1fa;
color: var(--muted);
padding: 15px;
border-radius: 12px;
text-align: center;
}

footer {
text-align: center;
color: var(--muted);
font-size: 12px;
padding: 25px 10px 15px;
}

/* Tampilan tablet dan desktop */

@media (min-width: 650px) {
.grid {
grid-template-columns: repeat(3, minmax(0, 1fr));
}

.card .logo {
height: 120px;
}
}

/* Tampilan HP kecil */

@media (max-width: 380px) {
.bottom-nav a {
font-size: 9px;
}

.bottom-nav svg {
width: 19px;
height: 19px;
}

.card {
padding: 9px;
}

.warranty-note {
font-size: 9px;
}
}
