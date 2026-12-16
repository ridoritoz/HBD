/**
 * ✨ EDIT THIS FILE to customize the birthday greeting! ✨
 *
 * This is the ONLY file you need to modify.
 * No need to touch HTML, CSS, or any other JavaScript files.
 *
 * AVAILABLE SECTION TYPES:
 *   "greeting"      → Opening greeting with recipient's name
 *   "announcement"  → Birthday announcement text
 *   "chatbox"       → Chat message with typing animation
 *   "ideas"         → Sequential text reveals, one by one
 *   "quote"         → Styled quote card with optional author
 *   "countdown"     → Animated 3-2-1 countdown
 *   "stars"         → Twinkling stars background
 *   "fireworks"     → Colorful firework sparks burst
 *   "balloons"      → Floating balloon animation
 *   "profile"       → Profile photo with birthday wish
 *   "confetti"      → Confetti burst animation
 *   "closing"       → Closing message with replay button
 *
 * HOW TO USE:
 *   REMOVE a section  → Delete its object from the sections array
 *   DUPLICATE          → Copy-paste any section object
 *   REORDER            → Move the section object up/down in the array
 *   EDIT TEXT          → Change the string values
 */

const CONFIG = {
  // ── Recipient Info ────────────────────────────────────────────
  name: "for you",
  photo: "./img/shinta.jpg",       // Place your photo in the img/ folder
  music: "./music/aboutyou.mp3",      // Place your music in the music/ folder

  // ── Theme Colors ──────────────────────────────────────────────
  // A toggle button lets the viewer switch between dark & light mode.
  colors: {
    primary: "#b700ff",           // Main accent color (rose pink)
    accent: "#9700bd",            // Secondary accent color (sky blue)
    dark: {
      background: "rgb(48, 0, 66)",      // Slate 900
      text: "#f1f5f9",            // Slate 100
    },
    light: {
      background: "#ffffff",      // Stone 50
      text: "rgb(48, 0, 66)",            // Slate 800
    },
  },

  // ── Default Color Mode ────────────────────────────────────────
  // Options: "dark" or "light"
  defaultMode: "dark",

  // ── Sections ──────────────────────────────────────────────────
  // Add, remove, duplicate, or reorder as you wish!
  sections: [
  {
    type: "greeting",
    title: "Halooo, Kak Shinta! ✨",
    subtitle: "Ada seseorang mas-mas yang tidak tau darimana berasal wkwk, dan hari ini aku ingin menyampaikan sesuatu untukmu.",
  },
  {
    type: "countdown",
    from: 3,
    goText: "🎂",
  },
  {
    type: "announcement",
    text: "SELAMAT ULANG TAHUN KE-30, KAK SHINTA!! 🥳",
  },
  {
    type: "chatbox",
    message:
      "Sebenarnya hari spesialmu sudah berlalu sejak 1 Desember kemarin. Dan lihat, sekarang sudah tanggal 17 Desember, baru kali ini mas menyampaikan ucapan untuk kak shinta. Maaf yaa kak, karena sedikit terlambat. Tapi percayalah, meskipun ucapannya datang belakangan, doa dan harapan baik ini tetap tulus. Semoga kamu selalu menemukan alasan untuk tersenyum dan bahagia. ❤️",
    buttonText: "Buka disini kak ucapannya 💌",
  },
  {
    type: "ideas",
    lines: [
      "Tiga puluh tahun bukan perjalanan yang sebentar.",
      "Ada banyak cerita, tawa, air mata, dan pelajaran kehidupan.",
      "Ada hal-hal yang berhasil diraih,",
      "ada pula harapan yang masih diperjuangkan.",
      "Namun, setiap langkah telah membawamu",
      "menjadi pribadi yang lebih kuat dan berharga.",
      "Dan perjalanan itu masih panjang...",
    ],
    bigLetters: "30",
  },
  {
    type: "quote",
    text:
      "Hidup bukan tentang seberapa cepat kita sampai, melainkan tentang bagaimana kita menikmati setiap perjalanan dan menghargai setiap prosesnya.",
    author: "Sebuah pengingat untuk Kak Shinta",
  },
  {
    type: "stars",
    count: 40,
  },
  {
    type: "balloons",
    count: 25,
  },
  {
    type: "profile",
    wishTitle: "Untuk Kak Shinta",
    wishText:
      "Di usia yang baru ini, semoga semakin banyak kebahagiaan yang datang menghampirimu. Semoga kesehatan selalu menyertai, hati semakin tenang, langkah selalu dimudahkan, dan segala hal baik yang selama ini kamu harapkan perlahan menemukan jalannya. Semoga dipertemukan dengan orang-orang yang tulus, dikelilingi kasih sayang, serta diberikan kekuatan untuk melewati setiap hal yang tidak mudah. Jangan terlalu keras pada diri sendiri, ya. Kamu tidak harus selalu kuat dan tidak harus menyelesaikan semuanya sekaligus. Nikmati setiap proses, hargai dirimu sendiri, dan percayalah bahwa masih banyak hal indah yang menunggumu di depan sana.",
  },
  {
    type: "fireworks",
    count: 24,
  },
  {
    type: "confetti",
    count: 9,
  },
  {
    type: "closing",
    text:
      "Sekali lagi, selamat ulang tahun ke-30, Kak Shinta Hermawati! Maaf karena ucapan ini datang 16 hari terlambat. Semoga di setiap bertambahnya usia, bukan hanya angka yang berubah, tetapi juga semakin banyak alasan untuk bersyukur, semakin banyak mimpi yang terwujud, dan semakin dekat dengan kehidupan yang selama ini kamu impikan. Tetaplah menjadi Kak Shinta yang istimewa. Semoga bahagia selalu, hari ini, esok, dan seterusnya.",
    replayText: "Terima kasih udah meluangkan waktunyaa. Semoga kak shinta menyukainyaaa! 🥰",
  },
],
};
