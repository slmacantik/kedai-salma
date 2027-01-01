
// Format: ['durasi', harga, true jika boleh pakai voucher]
const p = (name, ...options) => ({
  name,
  options: options.map(([duration, price, voucher]) => ({
    duration,
    price,
    voucher: !!voucher,
  })),
})

const m = '1 bulan'

const otp =
  'Pelanggan harus mengatur waktu login bersama admin. Pelanggan dan admin harus sama-sama standby karena proses login membutuhkan OTP.'

export const PRODUCTS = [
  {
    name: 'Netflix',
    image: 'netflix.jpg',
    plans: [
      p('1U',
        ['1 hari', 7000],
        ['3 hari', 14000],
        ['7 hari', 18000],
        [m, 45000, 1]
      ),
      p('2U', [m, 30000, 1]),
      p('SEMI PRIVATE', [m, 55000, 1]),
      p('PRIVATE', [m, 180000, 1]),
    ],
    notes: [
      '1U (1 Profil, 1 User): Jika 4 orang menonton secara bersamaan, pengguna lain akan terkena limit screen dan harus menunggu sampai ada yang selesai menonton.',
      '2U (1 Profil, 2 User): Jika 4 orang menonton secara bersamaan, 6 pengguna lainnya akan terkena limit screen dan harus menunggu sampai slot tersedia.',
      'SEMI PRIVATE: Satu akun digunakan bersama oleh 5 orang. Setiap orang boleh login maksimal 2 perangkat, tetapi hanya boleh menonton secara aktif pada 1 perangkat. Tidak boleh menonton secara bersamaan dari 2 perangkat.',
      'PRIVATE: Satu orang mendapatkan satu akun pribadi dengan 5 profil dan dapat login maksimal di 5 perangkat.',
    ],
  },

  {
    name: 'Disney+',
    image: 'disney.jpeg',
    plans: [
      p('SHARING',
        ['1 hari', 7000],
        ['3 hari', 13000],
        ['7 hari', 20000],
        [m, 35000, 1]
      ),
    ],
    notes: ['Keterangan OTP: ' + otp],
  },

  {
    name: 'HBO Max',
    image: 'hbomax.jpg',
    plans: [
      p('ULTIMATE SHARING 8 USER', [m, 25000]),
      p('ULTIMATE SHARING 6 USER', [m, 30000]),
      p('ULTIMATE PRIVATE', [m, 130000]),
      p('STANDARD SHARING', [m, 24000]),
      p('STANDARD PRIVATE', [m, 85000]),
    ],
  },

  {
    name: 'Canva',
    image: 'canva.png',
    needsEmail: true,
    plans: [
      p('DESIGNER',
        ['1 hari', 3000],
        ['3 hari', 5000],
        ['7 hari', 7000],
        [m, 12000, 1],
        ['2 bulan', 14000, 1],
        ['3 bulan', 17000, 1],
        ['4 bulan', 20000, 1]
      ),
    ],
  },

  {
    name: 'Loklok',
    image: 'loklok.png',
    plans: [
      p('BASIC', [m, 25000, 1]),
      p('STANDARD', [m, 30000, 1]),
    ],
    notes: [
      'BASIC tidak bisa login di TV.',
      'STANDARD bisa login dan digunakan di TV.',
    ],
  },

  {
    name: 'Spotify',
    image: 'spotify.jpeg',
    plans: [
      p('FAMPLAN', [m, 25000]),
      p('INDPLAN', [m, 30000]),
    ],
  },

  {
    name: 'YouTube',
    image: 'youtube.jpeg',
    plans: [
      p('FAMILY PLAN — BACK FREE ONLY',
        [m, 12000],
        ['2 bulan', 20000]
      ),
      p('FAMILY PLAN — FULL GAR (BACK FREE + HOUSEHOLD)',
        [m, 17000],
        ['2 bulan', 28000]
      ),
      p('INDPLAN', [m, 23000]),
    ],
    notes: [
      'FAMILY PLAN hanya untuk ACC BUYER/CUSTOMER menggunakan email milik pelanggan sendiri. Bukan akun dari seller.',
      'INDPLAN menggunakan ACC SELLER dan admin membantu proses aktivasi.',
      'Untuk aktivasi Premium Family, satu email hanya dapat digunakan maksimal 2 kali dalam periode 1 tahun pada satu akun YouTube, sesuai ketentuan yang disampaikan penjual. Jika sudah digunakan 2 kali, pelanggan harus menggunakan email lain untuk aktivasi berikutnya.',
    ],
  },

  {
    name: 'WeTV',
    image: 'wetv.jpg',
    plans: [
      p('SHARING',
        ['1 hari', 5000],
        ['3 hari', 7000],
        ['7 hari', 10000],
        [m, 15000, 1]
      ),
      p('ANLIM', [m, 25000, 1]),
      p('PRIVATE', [m, 40000, 1]),
    ],
  },

  {
    name: 'CapCut',
    image: 'capcut.png',
    plans: [
      p('SHARING',
        ['7 hari', 18000],
        [m, 30000, 1]
      ),
      p('PRIVATE',
        ['7 hari', 26000, 1],
        [m, 45000, 1]
      ),
    ],
    notes: [
      'Login menggunakan laptop/PC hanya bisa menggunakan PRIVATE.',
      'SHARING tidak bisa digunakan untuk laptop atau PC.',
    ],
  },

  {
    name: 'iQIYI',
    image: 'iqiyi.jpg',
    plans: [
      p('SHARING',
        ['1 hari', 4000],
        ['3 hari', 8000],
        ['7 hari', 10000],
        [m, 15000, 1]
      ),
      p('ANLIM', [m, 25000, 1]),
      p('PRIVATE', [m, 45000, 1]),
    ],
  },

  {
    name: 'Prime Video',
    image: 'prime-video.png',
    plans: [
      p('SHARING',
        ['1 hari', 4000],
        ['3 hari', 8000],
        ['7 hari', 12000],
        [m, 15000, 1]
      ),
      p('ANLIM', [m, 20000, 1]),
      p('PRIVATE', [m, 35000, 1]),
    ],
  },

  {
    name: 'Vidio Platinum',
    image: 'vidio.png',
    plans: [
      p('MOBILE PRIVATE',
        ['1 hari', 10000],
        ['3 hari', 15000],
        ['7 hari', 20000],
        [m, 38000]
      ),
      p('MOBILE SHARING (2U)', [m, 28000]),
      p('ALL DEVICE PRIVATE',
        ['1 hari', 14000],
        ['3 hari', 21000],
        ['7 hari', 32000],
        [m, 56000]
      ),
      p('ALL DEVICE SHARING (2U)', [m, 35000]),
    ],
    notes: [
      'MOBILE hanya bisa digunakan di HP dan tablet, tidak bisa digunakan di TV atau laptop.',
      'ALL DEVICE bisa digunakan di HP, tablet, TV, dan laptop.',
    ],
  },

  {
    name: 'VIU',
    image: 'Viu.jpg',
    plans: [
      p('ANLIM',
        ['1 hari', 3000],
        ['3 hari', 6000],
        ['7 hari', 10000],
        [m, 15000, 1]
      ),
    ],
    notes: ['PRIVATE — ANTI LIMIT.'],
  },

  {
    name: 'GPT Plus',
    image: 'gpt.jpg',
    plans: [
      p('SHAR 5U',
        ['1 hari', 15000],
        ['3 hari', 20000],
        ['7 hari', 30000],
        [m, 55000, 1]
      ),
    ],
    notes: [
      'Keterangan OTP: Pelanggan harus mengatur waktu login dengan admin. Keduanya harus standby untuk proses OTP.',
    ],
  },

  {
    name: 'Microsoft 365',
    image: 'ms365.jpeg',
    needsEmail: true,
    plans: [
      p('FAMPLAN', [m, 15000, 1]),
    ],
  },

  {
    name: 'PicsArt',
    image: 'picsart.jpeg',
    plans: [
      p('SHARING', [m, 15000]),
      p('PRIVATE — RENEWAL', [m, 30000, 1]),
      p('PRIVATE — NON-RENEWAL', [m, 52000, 1]),
    ],
  },

  {
    name: 'Youku',
    image: 'youku.png',
    plans: [
      p('SHARING', [m, 15000, 1]),
    ],
  },

  {
    name: 'Wattpad',
    image: 'wattpad.jpg',
    plans: [
      p('SHARING', [m, 15000, 1]),
    ],
  },

  {
    name: 'Bstation',
    image: 'bstation.jpeg',
    plans: [
      p('SHARING', [m, 15000, 1]),
      p('PRIVATE', [m, 43000, 1]),
    ],
  },

  {
    name: 'Duolingo',
    image: 'duolingo.png',
    plans: [
      p('FAMPLAN', [m, 20000, 1]),
    ],
  },
]
