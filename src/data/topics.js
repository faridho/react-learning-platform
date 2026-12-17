export const CATEGORIES = [
  { id: 'jsx', label: 'JSX & Dasar' },
  { id: 'components', label: 'Komponen & Props' },
  { id: 'interaction', label: 'Interaksi & Rendering' },
  { id: 'forms', label: 'Formulir (Forms)' },
  { id: 'advanced', label: 'Lanjutan (Advanced)' },
  { id: 'styling-routing', label: 'Styling & Routing' },
  { id: 'hooks', label: 'React Hooks' },
  { id: 'state-management', label: 'State Management (Redux)' },
];

export const TOPICS = [
  {
    id: 'jsx-intro',
    num: 1,
    category: 'jsx',
    title: 'React JSX Intro',
    subtitle: 'Mengenal JavaScript XML (JSX) — cara menulis markup UI langsung di dalam kode JavaScript.',
    explanation:
      'JSX (JavaScript XML) adalah ekstensi sintaks untuk JavaScript yang memungkinkan kita menulis struktur mirip HTML langsung di dalam file React. Di balik layar, compiler seperti Babel atau Vite mengubah kode JSX menjadi pemanggilan fungsi React.createElement(). JSX membuat kode UI jauh lebih mudah dibaca, ditulis, dan di-debug.',
    points: [
      'JSX harus mengembalikan satu elemen induk (root element) atau dibungkus dengan Fragment (<>...</>).',
      'Semua tag dalam JSX wajib ditutup, termasuk self-closing tag seperti <img /> atau <input />.',
      'JSX menghasilkan React Element yang ringan sebelum dirender ke DOM asli.',
    ],
    code: `function Greeting() {
  return (
    <div className="card">
      <h2>Halo, React!</h2>
      <p>Ini ditulis menggunakan sintaks JSX.</p>
    </div>
  );
}`,
  },
  {
    id: 'jsx-expressions',
    num: 2,
    category: 'jsx',
    title: 'React JSX Expressions',
    subtitle: 'Menyisipkan variabel, operasi matematika, dan pemanggilan fungsi ke dalam JSX dengan kurung kurawal {}.',
    explanation:
      'Di dalam JSX, kamu dapat menuliskan ekspresi JavaScript apa pun yang menghasilkan nilai di dalam tanda kurung kurawal { ... }. Contohnya termasuk variabel, operasi aritmatika, pemanggilan fungsi, hingga method array seperti .toUpperCase().',
    points: [
      'Gunakan {ekspresi} untuk menyisipkan nilai dinamis di dalam teks atau atribut JSX.',
      'Hanya ekspresi (yang menghasilkan nilai) yang boleh masuk ke {}, bukan statement seperti if atau for.',
      'React otomatis melakukan escaping pada nilai di dalam {} untuk mencegah serangan XSS.',
    ],
    code: `function PriceTag() {
  const harga = 50000;
  const diskon = 0.2;
  const formatRupiah = (n) => 'Rp ' + n.toLocaleString('id-ID');

  return (
    <div>
      <p>Harga Awal: {formatRupiah(harga)}</p>
      <p>Harga Akhir: {formatRupiah(harga * (1 - diskon))}</p>
    </div>
  );
}`,
  },
  {
    id: 'jsx-attributes',
    num: 3,
    category: 'jsx',
    title: 'React JSX Attributes',
    subtitle: 'Aturan penulisan atribut HTML di JSX menggunakan camelCase dan nilai dinamis.',
    explanation:
      'Karena JSX sebenarnya adalah JavaScript, beberapa nama atribut HTML yang bentrok dengan kata kunci JavaScript diubah menjadi format camelCase. Misalnya, class menjadi className, for menjadi htmlFor, dan tabindex menjadi tabIndex. Nilai atribut bisa berupa string statis "..." atau ekspresi dinamis {...}.',
    points: [
      'Gunakan className (bukan class) dan htmlFor (bukan for).',
      'Atribut style menerima objek JavaScript, misalnya style={{ color: "blue", fontSize: "16px" }}.',
      'Atribut boolean seperti disabled={isDisabled} bisa dikontrol langsung oleh state.',
    ],
    code: `function ActionButton({ isDisabled }) {
  return (
    <button
      className="btn-primary"
      disabled={isDisabled}
      title="Klik untuk melanjutkan"
      style={{ padding: '8px 16px', borderRadius: '6px' }}
    >
      Kirim Data
    </button>
  );
}`,
  },
  {
    id: 'jsx-if-statements',
    num: 4,
    category: 'jsx',
    title: 'React JSX If Statements',
    subtitle: 'Cara menerapkan logika percabangan if/else saat merender JSX.',
    explanation:
      'React tidak mengizinkan statement if/else ditulis langsung di dalam kurung kurawal JSX {}. Sebagai gantinya, kita memiliki dua pendekatan utama: menulis if/else di luar return JSX (untuk menyimpan elemen ke variabel atau early return), atau menggunakan operator ternary (kondisi ? a : b) langsung di dalam JSX.',
    points: [
      'Gunakan if/else sebelum statement return jika kondisinya kompleks atau memiliki banyak cabang.',
      'Gunakan ternary operator (cond ? <A /> : <B />) untuk percabangan ringkas di dalam JSX.',
      'Hindari nested ternary yang terlalu dalam agar kode tetap mudah dibaca.',
    ],
    code: `function ScoreBadge({ score }) {
  // Pendekatan 1: if di luar JSX
  let status = 'Perlu Belajar Lagi';
  if (score >= 80) {
    status = 'Lulus Sangat Baik';
  } else if (score >= 60) {
    status = 'Lulus';
  }

  return (
    <div>
      <p>Status: {status}</p>
      {/* Pendekatan 2: Ternary di dalam JSX */}
      <span>{score >= 60 ? '✅ Lulus' : '❌ Belum Lulus'}</span>
    </div>
  );
}`,
  },
  {
    id: 'components',
    num: 5,
    category: 'components',
    title: 'React Components',
    subtitle: 'Membangun blok UI yang independen, modular, dan dapat digunakan kembali (reusable).',
    explanation:
      'Komponen adalah fondasi utama React. Komponen berfungsi seperti fungsi JavaScript yang mengembalikan elemen UI (JSX). Dengan memecah tampilan menjadi komponen-komponen kecil (misalnya Navbar, Card, Button), kode menjadi lebih terstruktur, mudah dirawat, dan bisa dipakai ulang di berbagai halaman.',
    points: [
      'Nama komponen React WAJIB diawali huruf kapital (PascalCase), misalnya UserCard.',
      'Function Component adalah standar modern di React (menggunakan fungsi + Hooks).',
      'Komponen bisa disusun di dalam komponen lain (component composition).',
    ],
    code: `function Badge({ text }) {
  return <span className="badge">{text}</span>;
}

function ProfileCard() {
  return (
    <div className="card">
      <h3>Rina Wijaya</h3>
      <Badge text="Frontend Developer" />
    </div>
  );
}`,
  },
  {
    id: 'class-components',
    num: 6,
    category: 'components',
    title: 'React Class',
    subtitle: 'Memahami Class Component warisan React beserta constructor, this.state, dan render().',
    explanation:
      'Sebelum Hooks diperkenalkan di React 16.8, fitur state dan lifecycle hanya bisa digunakan di dalam Class Component yang mewarisi React.Component. Meskipun proyek baru lebih memilih Function Component, memahami Class Component sangat penting saat membaca atau memelihara kode React lama.',
    points: [
      'Class Component harus mewarisi React.Component dan memiliki method render().',
      'State diinisialisasi di dalam constructor(props) melalui this.state = { ... }.',
      'Untuk mengubah state, wajib memanggil this.setState(), bukan mengubah this.state secara langsung.',
    ],
    code: `import React from 'react';

class CounterClass extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState((prev) => ({ count: prev.count + 1 }));
  };

  render() {
    return (
      <button onClick={this.increment}>
        Hitungan Class: {this.state.count}
      </button>
    );
  }
}`,
  },
  {
    id: 'props',
    num: 7,
    category: 'components',
    title: 'React Props',
    subtitle: 'Mengirim data dari komponen induk (parent) ke komponen anak (child) secara read-only.',
    explanation:
      'Props (singkatan dari Properties) adalah argumen yang dikirimkan ke komponen React, mirip seperti atribut HTML atau parameter fungsi. Props membuat satu komponen bisa menampilkan data yang berbeda-beda. Sifat props adalah read-only (immutable), artinya komponen anak tidak boleh mengubah nilai props yang diterimanya.',
    points: [
      'Aliran data props bersifat satu arah (one-way data flow: dari parent ke child).',
      'Props bisa berupa tipe data apa saja: string, number, boolean, array, object, bahkan fungsi.',
      'Komponen anak mengakses props melalui parameter pertama fungsi: function Card(props).',
    ],
    code: `function ProductCard(props) {
  return (
    <div className="card">
      <h4>{props.name}</h4>
      <p>Harga: Rp {props.price.toLocaleString('id-ID')}</p>
      <small>{props.inStock ? 'Tersedia' : 'Habis'}</small>
    </div>
  );
}

// Pemakaian:
// <ProductCard name="Keyboard Mekanik" price={750000} inStock={true} />`,
  },
  {
    id: 'props-destructuring',
    num: 8,
    category: 'components',
    title: 'React Props Destructuring',
    subtitle: 'Menulis kode komponen lebih ringkas dengan membongkar objek props dan memberi nilai default.',
    explanation:
      'Daripada menulis props.title, props.author, berulang kali, kita bisa langsung melakukan destructuring pada parameter fungsi komponen: function Book({ title, author = "Anonim" }). Ini membuat kode lebih bersih dan memudahkan pemberian nilai default jika prop tidak dikirim.',
    points: [
      'Destructuring langsung di parameter: function User({ name, role = "Member" }).',
      'Nilai default otomatis dipakai ketika prop bernilai undefined.',
      'Bisa juga menggunakan rest operator (...rest) untuk meneruskan sisa atribut ke elemen HTML.',
    ],
    code: `function CourseCard({ title, level = 'Pemula', duration = 30 }) {
  return (
    <div className="course">
      <h4>{title}</h4>
      <p>Level: {level} • Durasi: {duration} menit</p>
    </div>
  );
}`,
  },
  {
    id: 'props-children',
    num: 9,
    category: 'components',
    title: 'React Props Children',
    subtitle: 'Menyisipkan konten JSX bebas di antara tag pembuka dan penutup komponen.',
    explanation:
      'Prop spesial bernama children berisi elemen apa pun yang diletakkan di antara tag pembuka <Komponen> dan tag penutup </Komponen>. Pola ini sangat berguna untuk membuat komponen pembungkus (wrapper) seperti Card, Modal, Layout, atau AlertBox.',
    points: [
      'children otomatis tersedia pada objek props tanpa perlu dikirim sebagai atribut eksplisit.',
      'Konten children bisa berupa teks, elemen tunggal, beberapa elemen, atau komponen lain.',
      'Sangat ideal untuk memisahkan kerangka tata letak (shell) dari isi kontennya.',
    ],
    code: `function AlertBox({ type = 'info', children }) {
  return (
    <div className={\`alert alert-\${type}\`}>
      {children}
    </div>
  );
}

// Pemakaian:
// <AlertBox type="warning">
//   <strong>Perhatian!</strong> Data belum disimpan.
// </AlertBox>`,
  },
  {
    id: 'events',
    num: 10,
    category: 'interaction',
    title: 'React Events',
    subtitle: 'Menangani interaksi pengguna seperti klik, ketikan keyboard, dan hover dengan SyntheticEvent.',
    explanation:
      'React menangani event DOM menggunakan sintaks camelCase (seperti onClick, onChange, onMouseEnter) dan menerima fungsi sebagai event handler, bukan string. React membungkus event browser asli ke dalam SyntheticEvent agar perilakunya konsisten di semua browser.',
    points: [
      'Kirim referensi fungsi onClick={handleClick}, jangan langsung memanggilnya onClick={handleClick()}.',
      'Jika perlu mengirim argumen ke handler, gunakan arrow function: onClick={() => hapus(id)}.',
      'Objek event (e) menyediakan info seperti e.target, e.key, dan method e.preventDefault().',
    ],
    code: `function EventDemo() {
  const handleClick = (nama) => {
    alert(\`Tombol \${nama} diklik!\`);
  };

  return (
    <button onClick={() => handleClick('Simpan')}>
      Klik Saya
    </button>
  );
}`,
  },
  {
    id: 'conditionals',
    num: 11,
    category: 'interaction',
    title: 'React Conditionals',
    subtitle: 'Menampilkan atau menyembunyikan bagian UI berdasarkan kondisi state menggunakan &&, ternary, atau if.',
    explanation:
      'Conditional rendering memungkinkan komponen menampilkan tampilan yang berbeda tergantung kondisi aplikasi (misalnya status login, loading, atau jumlah item). Selain if/else dan ternary (? :), React sangat sering memakai operator logika AND (&&) untuk merender elemen hanya saat kondisi bernilai true.',
    points: [
      'Gunakan kondisi && <Elemen /> untuk menampilkan sesuatu hanya jika kondisi terpenuhi.',
      'Hati-hati dengan angka 0 di sisi kiri && (misal items.length && ...); gunakan items.length > 0 && ... agar angka 0 tidak ikut tercetak.',
      'Mengembalikan null dari komponen akan membuat komponen tersebut tidak merender apa pun.',
    ],
    code: `function NotificationBell({ unreadCount, isLoggedIn }) {
  if (!isLoggedIn) {
    return <p>Silakan masuk untuk melihat notifikasi.</p>;
  }

  return (
    <div>
      <span>🔔 Notifikasi</span>
      {unreadCount > 0 && (
        <span className="badge">{unreadCount} baru</span>
      )}
    </div>
  );
}`,
  },
  {
    id: 'lists',
    num: 12,
    category: 'interaction',
    title: 'React Lists',
    subtitle: 'Merender kumpulan data array menjadi daftar elemen UI menggunakan .map() dan prop key.',
    explanation:
      'Untuk menampilkan daftar data (seperti daftar tugas, produk, atau komentar), React menggunakan method array JavaScript .map() untuk mengubah setiap item menjadi elemen JSX. Setiap elemen di dalam list wajib memiliki atribut key yang unik dan stabil.',
    points: [
      'Prop key membantu React mengidentifikasi item mana yang berubah, ditambah, atau dihapus secara efisien.',
      'Gunakan ID unik dari data (seperti item.id) sebagai key, hindari menggunakan index array jika daftar bisa diurutkan ulang atau dihapus.',
      'Kombinasikan .filter() sebelum .map() untuk menampilkan daftar yang tersaring.',
    ],
    code: `function TodoList({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.title} {item.done ? '✅' : '⏳'}
        </li>
      ))}
    </ul>
  );
}`,
  },
  {
    id: 'forms',
    num: 13,
    category: 'forms',
    title: 'React Forms',
    subtitle: 'Mengelola input formulir dengan pola Controlled Component menggunakan state React.',
    explanation:
      'Dalam HTML biasa, elemen form menyimpan nilainya sendiri di DOM. Di React, praktik terbaiknya adalah Controlled Component: nilai input dikontrol sepenuhnya oleh state React melalui prop value dan diperbarui lewat event onChange.',
    points: [
      'Controlled Component menjadikan state React sebagai satu-satunya sumber kebenaran (single source of truth).',
      'Setiap ketikan pengguna memicu onChange={(e) => setValue(e.target.value)}.',
      'Dengan Controlled Component, kita mudah melakukan validasi real-time atau memformat teks saat diketik.',
    ],
    code: `import { useState } from 'react';

function NameForm() {
  const [name, setName] = useState('');

  return (
    <div>
      <label htmlFor="name">Nama Lengkap:</label>
      <input
        id="name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Ketik nama..."
      />
      <p>Halo, {name || 'Tamu'}!</p>
    </div>
  );
}`,
  },
  {
    id: 'forms-submit',
    num: 14,
    category: 'forms',
    title: 'React Forms Submit',
    subtitle: 'Menangani pengiriman formulir dengan onSubmit dan mencegah reload halaman menggunakan preventDefault().',
    explanation:
      'Secara default, mengirimkan form HTML (<form>) akan me-refresh seluruh halaman. Di aplikasi React (SPA), kita mencegat proses tersebut pada event onSubmit dengan memanggil e.preventDefault(), lalu memvalidasi dan memproses data di JavaScript.',
    points: [
      'Pasang handler pada <form onSubmit={handleSubmit}>, bukan hanya pada onClick tombol, agar tombol Enter juga bekerja.',
      'Selalu panggil e.preventDefault() di awal fungsi handleSubmit.',
      'Gunakan tombol dengan type="submit" di dalam elemen <form>.',
    ],
    code: `function LoginForm() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      alert('Email tidak valid!');
      return;
    }
    alert(\`Login berhasil untuk: \${email}\`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />
      <button type="submit">Masuk</button>
    </form>
  );
}`,
  },
  {
    id: 'textarea',
    num: 15,
    category: 'forms',
    title: 'React Textarea',
    subtitle: 'Perbedaan penulisan <textarea> di React yang menggunakan prop value, bukan teks di dalam tag.',
    explanation:
      'Di HTML biasa, teks awal <textarea> diletakkan di antara tag pembuka dan penutupnya. Di React, <textarea> bekerja seperti <input> dengan menggunakan atribut value dan onChange.',
    points: [
      'Gunakan <textarea value={bio} onChange={(e) => setBio(e.target.value)} />.',
      'Jangan menaruh state di dalam children <textarea>{bio}</textarea> pada React.',
      'Sangat cocok untuk input komentar, catatan, atau deskripsi panjang dengan penghitung karakter.',
    ],
    code: `function BioEditor() {
  const [bio, setBio] = useState('Saya suka belajar React!');

  return (
    <div>
      <textarea
        rows={4}
        value={bio}
        onChange={(e) => setBio(e.target.value)}
      />
      <p>Panjang karakter: {bio.length}</p>
    </div>
  );
}`,
  },
  {
    id: 'select',
    num: 16,
    category: 'forms',
    title: 'React Select',
    subtitle: 'Mengontrol dropdown <select> di React menggunakan prop value pada tag induk <select>.',
    explanation:
      'Pada HTML biasa, opsi yang terpilih ditandai dengan atribut selected pada tag <option>. Di React, kita cukup mengatur prop value pada elemen induk <select> dan memperbaruinya lewat onChange.',
    points: [
      'Atur value={selectedOption} pada <select>, bukan selected pada <option>.',
      'Nilai awal state menentukan opsi mana yang aktif pertama kali.',
      'Pastikan setiap <option> memiliki atribut value yang jelas.',
    ],
    code: `function FrameworkSelect() {
  const [tech, setTech] = useState('react');

  return (
    <select value={tech} onChange={(e) => setTech(e.target.value)}>
      <option value="react">React</option>
      <option value="nextjs">Next.js</option>
      <option value="remix">Remix</option>
    </select>
  );
}`,
  },
  {
    id: 'multiple-inputs',
    num: 17,
    category: 'forms',
    title: 'React Multiple Inputs',
    subtitle: 'Mengelola banyak field formulir sekaligus dalam satu objek state dan satu fungsi handler.',
    explanation:
      'Saat formulir memiliki banyak input (nama, email, kota, pekerjaan), membuat satu useState untuk masing-masing input bisa terasa berulang. Kita bisa menyimpan semuanya dalam satu objek state dan memakai atribut name pada tiap input bersama computed property name: [e.target.name]: e.target.value.',
    points: [
      'Beri atribut name pada setiap input yang cocok dengan key pada objek state.',
      'Gunakan spread operator { ...prev, [name]: value } agar field lain tidak terhapus saat satu field berubah.',
      'Pendekatan ini membuat kode form besar tetap ringkas dan terukur.',
    ],
    code: `function ProfileForm() {
  const [form, setForm] = useState({ nama: '', kota: '', peran: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form>
      <input name="nama" value={form.nama} onChange={handleChange} />
      <input name="kota" value={form.kota} onChange={handleChange} />
      <input name="peran" value={form.peran} onChange={handleChange} />
    </form>
  );
}`,
  },
  {
    id: 'checkbox',
    num: 18,
    category: 'forms',
    title: 'React Checkbox',
    subtitle: 'Mengikat state boolean atau array ke elemen <input type="checkbox"> menggunakan checked.',
    explanation:
      'Berbeda dengan input teks yang membaca e.target.value, checkbox membaca status centangnya melalui e.target.checked (boolean true/false) dan dikontrol melalui prop checked.',
    points: [
      'Gunakan prop checked={isChecked} dan baca e.target.checked di onChange.',
      'Untuk banyak checkbox (multi-pilih), simpan pilihan dalam array state lalu tambah/hapus item saat dicentang.',
      'Selalu bungkus atau hubungkan checkbox dengan <label> agar area klik lebih luas dan aksesibel.',
    ],
    code: `function TermsCheckbox() {
  const [agreed, setAgreed] = useState(false);

  return (
    <label>
      <input
        type="checkbox"
        checked={agreed}
        onChange={(e) => setAgreed(e.target.checked)}
      />
      Saya menyetujui syarat & ketentuan
    </label>
  );
}`,
  },
  {
    id: 'radio',
    num: 19,
    category: 'forms',
    title: 'React Radio',
    subtitle: 'Membuat grup pilihan tunggal (mutually exclusive) dengan <input type="radio">.',
    explanation:
      'Radio button digunakan ketika pengguna hanya boleh memilih satu opsi dari beberapa pilihan. Di React, semua radio dalam satu grup berbagi state string yang sama, menggunakan atribut name yang sama, dan menentukan status aktif lewat checked={selected === optionValue}.',
    points: [
      'Semua radio button dalam satu grup harus memiliki atribut name yang sama.',
      'Gunakan checked={pilihan === "nilai"} dan onChange={(e) => setPilihan(e.target.value)}.',
      'Cocok untuk pilihan metode pembayaran, paket langganan, atau tingkat kesulitan.',
    ],
    code: `function PlanSelector() {
  const [plan, setPlan] = useState('pro');

  return (
    <div>
      {['free', 'pro', 'enterprise'].map((item) => (
        <label key={item}>
          <input
            type="radio"
            name="plan"
            value={item}
            checked={plan === item}
            onChange={(e) => setPlan(e.target.value)}
          />
          {item.toUpperCase()}
        </label>
      ))}
    </div>
  );
}`,
  },
  {
    id: 'portals',
    num: 20,
    category: 'advanced',
    title: 'React Portals',
    subtitle: 'Merender komponen anak ke node DOM di luar hierarki komponen induk dengan createPortal.',
    explanation:
      'Secara normal, komponen React dirender ke dalam DOM induknya. Namun untuk UI seperti Modal, Tooltip, atau Toast, terkadang parent memiliki overflow: hidden atau z-index rendah yang memotong tampilan. ReactDOM.createPortal(children, domNode) memungkinkan kita memindahkan hasil render ke elemen DOM lain (seperti document.body) sambil tetap menjaga event bubbling React.',
    points: [
      'createPortal(jsx, document.body) merender elemen langsung di bawah <body>.',
      'Meskipun berpindah posisi di DOM, komponen tetap berada di React tree yang sama (tetap menerima context & props).',
      'Event klik di dalam Portal tetap merambat (bubble) ke komponen induk di React.',
    ],
    code: `import { createPortal } from 'react-dom';

function ModalPortal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.body
  );
}`,
  },
  {
    id: 'suspense',
    num: 21,
    category: 'advanced',
    title: 'React Suspense',
    subtitle: 'Menampilkan UI fallback (seperti skeleton atau spinner) sementara komponen lazy atau data sedang dimuat.',
    explanation:
      '<Suspense fallback={...}> memungkinkan kita mendeklarasikan tampilan sementara secara rapi ketika komponen di dalamnya belum siap dirender—paling umum dipadukan dengan React.lazy() untuk code-splitting (memuat komponen hanya saat dibutuhkan).',
    points: [
      'React.lazy(() => import("./Komponen")) memecah bundle JavaScript agar muat awal lebih cepat.',
      'Prop fallback menerima elemen JSX apa saja (teks loading, spinner, atau skeleton card).',
      'Satu <Suspense> bisa membungkus beberapa komponen lazy sekaligus.',
    ],
    code: `import { Suspense, lazy } from 'react';

const HeavyChart = lazy(() => import('./HeavyChart'));

function Dashboard() {
  return (
    <Suspense fallback={<div>Memuat grafik...</div>}>
      <HeavyChart />
    </Suspense>
  );
}`,
  },
  {
    id: 'css-styling',
    num: 22,
    category: 'styling-routing',
    title: 'React CSS Styling',
    subtitle: 'Berbagai cara memberi gaya pada komponen React: Inline Style Object dan External Stylesheet.',
    explanation:
      'React mendukung beberapa cara styling bawaan. Kamu bisa mengimpor file .css biasa dan memakai className, atau memberikan objek JavaScript langsung ke prop style={{ ... }}. Pada inline style, properti CSS ditulis dalam camelCase (backgroundColor, bukan background-color).',
    points: [
      'Inline style (style={{ color: "red" }}) cocok untuk nilai dinamis berbasis state.',
      'External CSS (import "./Style.css") mendukung pseudo-class seperti :hover dan media query.',
      'Nilai angka pada inline style (misal padding: 16) otomatis dianggap piksel (px) oleh React.',
    ],
    code: `function StyledBox({ bg, radius }) {
  const boxStyle = {
    backgroundColor: bg,
    borderRadius: \`\${radius}px\`,
    padding: '16px 24px',
    color: '#ffffff',
  };

  return <div style={boxStyle}>Kotak Dinamis</div>;
}`,
  },
  {
    id: 'css-modules',
    num: 23,
    category: 'styling-routing',
    title: 'React CSS Modules',
    subtitle: 'Menulis CSS yang terisolasi (locally scoped) per komponen agar nama class tidak saling bentrok.',
    explanation:
      'CSS Modules adalah file CSS dengan akhiran .module.css. Saat diimpor ke React (import styles from "./Button.module.css"), bundler otomatis mengubah nama class menjadi unik (misal _primary_1a2b3_1). Ini mencegah konflik gaya antar komponen di proyek besar.',
    points: [
      'Nama file wajib berakhiran .module.css (didukung langsung oleh Vite & Create React App).',
      'Class diakses sebagai properti objek JavaScript: className={styles.button}.',
      'Aman dari bentrokan nama class global walaupun dua komponen sama-sama memakai .title.',
    ],
    code: `/* DemoButton.module.css */
.btn {
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: 600;
}

/* Komponen */
import styles from './DemoButton.module.css';

export function ModuleButton() {
  return <button className={styles.btn}>Tombol CSS Module</button>;
}`,
  },
  {
    id: 'css-in-js',
    num: 24,
    category: 'styling-routing',
    title: 'React CSS-in-JS',
    subtitle: 'Menulis gaya CSS langsung di dalam file JavaScript dengan dukungan props dan tema dinamis.',
    explanation:
      'CSS-in-JS (seperti styled-components atau Emotion) memungkinkan kita membuat komponen yang sudah membawa gaya CSS-nya sendiri di dalam JavaScript. Keunggulannya adalah styling bisa langsung membaca props komponen, terisolasi otomatis, dan mudah dihubungkan dengan ThemeProvider.',
    points: [
      'Gaya ditulis dekat dengan logika komponen (colocation) menggunakan template literal atau objek.',
      'Mendukung adaptasi gaya langsung dari props, misalnya variant="primary" atau size="lg".',
      'Catatan modern: perhatikan overhead runtime pada aplikasi besar atau pertimbangkan zero-runtime CSS-in-JS.',
    ],
    code: `// Contoh pola styled-components:
// const StyledButton = styled.button\`
//   background: \${(props) => (props.primary ? '#0284c7' : '#e2e8f0')};
//   color: \${(props) => (props.primary ? '#fff' : '#0f172a')};
//   padding: 10px 18px;
//   border-radius: 8px;
// \`;

function DynamicButton({ primary, children }) {
  return (
    <button style={{
      background: primary ? '#0284c7' : '#e2e8f0',
      color: primary ? '#fff' : '#0f172a',
      padding: '10px 18px',
      borderRadius: '8px',
    }}>
      {children}
    </button>
  );
}`,
  },
  {
    id: 'router',
    num: 25,
    category: 'styling-routing',
    title: 'React Router',
    subtitle: 'Menavigasi antar halaman di Single Page Application (SPA) tanpa me-reload browser.',
    explanation:
      'Aplikasi React umumnya berupa Single Page Application (SPA) yang hanya memiliki satu file index.html. React Router (react-router-dom) memetakan URL browser ke komponen tertentu menggunakan <BrowserRouter>, <Routes>, <Route>, dan komponen <Link> untuk berpindah halaman secara instan tanpa refresh.',
    points: [
      'Gunakan <Link to="/profil"> atau <NavLink> daripada <a href="..."> agar halaman tidak reload.',
      'Gunakan useParams() untuk membaca parameter URL dinamis (misalnya /produk/:id).',
      'Platform belajar ini sendiri juga berjalan menggunakan React Router!',
    ],
    code: `import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Beranda</Link>
        <Link to="/tentang">Tentang</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tentang" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}`,
  },
  {
    id: 'what-is-hooks',
    num: 26,
    category: 'hooks',
    title: 'What is Hooks?',
    subtitle: 'Mengenal Hooks — fungsi spesial React yang memungkinkan Function Component memakai state dan fitur React lainnya.',
    explanation:
      'Hooks diperkenalkan di React 16.8 agar kita bisa menggunakan state, efek samping (lifecycle), context, dan fitur React lainnya di dalam Function Component tanpa perlu menulis Class Component. Nama Hook selalu diawali kata "use", seperti useState, useEffect, dan useContext.',
    points: [
      'Hooks hanya boleh dipanggil di dalam Function Component atau Custom Hook (bukan di fungsi JavaScript biasa atau Class Component).',
      'Hooks wajib dipanggil di tingkat paling atas (top-level) komponen — jangan pernah di dalam if, loop, atau fungsi bersarang.',
      'Kamu bisa membuat Custom Hook sendiri (misal useFetch atau useLocalStorage) untuk membagikan logika antar komponen.',
    ],
    code: `import { useState, useEffect } from 'react';

function StatusBelajar() {
  // ✅ Dipanggil di top-level Function Component
  const [jam, setJam] = useState(1);

  useEffect(() => {
    document.title = \`Belajar \${jam} jam\`;
  }, [jam]);

  return (
    <button onClick={() => setJam((j) => j + 1)}>
      Tambah Jam Belajar ({jam})
    </button>
  );
}`,
  },
  {
    id: 'use-state',
    num: 27,
    category: 'hooks',
    title: 'React useState',
    subtitle: 'Menyimpan dan memperbarui data lokal (state) di dalam Function Component.',
    explanation:
      'useState adalah Hook paling fundamental untuk melacak state dalam komponen fungsi. Saat dipanggil dengan nilai awal, useState mengembalikan array berisi dua hal: nilai state saat ini, dan fungsi setter untuk mengubahnya. Setiap kali fungsi setter dipanggil dengan nilai baru, React akan me-render ulang komponen tersebut.',
    points: [
      'Sintaks destructuring: const [nilai, setNilai] = useState(nilaiAwal).',
      'Jika nilai baru bergantung pada nilai sebelumnya, gunakan functional update: setCount((prev) => prev + 1).',
      'Untuk state berbentuk objek atau array, selalu buat salinan baru menggunakan spread operator (...prev), jangan mutasi langsung.',
    ],
    code: `import { useState } from 'react';

function UserProgress() {
  const [user, setUser] = useState({ nama: 'Raka', poin: 10 });

  const tambahPoin = () => {
    setUser((prev) => ({
      ...prev,
      poin: prev.poin + 10,
    }));
  };

  return (
    <div>
      <p>{user.nama} — {user.poin} poin</p>
      <button onClick={tambahPoin}>+10 Poin</button>
    </div>
  );
}`,
  },
  {
    id: 'use-effect',
    num: 28,
    category: 'hooks',
    title: 'React useEffect',
    subtitle: 'Menjalankan side effects (fetch data, timer, subscription, manipulasi DOM) dan cleanup setelah render.',
    explanation:
      'useEffect memungkinkan komponen melakukan sinkronisasi dengan sistem di luar React (side effects), seperti mengambil data dari API, menyetel timer (setInterval), atau mendengarkan event browser. Hook ini menerima dua argumen: fungsi efek (yang bisa mengembalikan fungsi cleanup) dan dependency array.',
    points: [
      'Tanpa dependency array: efek berjalan setiap kali komponen selesai render.',
      'Dependency array kosong []: efek hanya berjalan sekali saat komponen pertama kali dipasang (mount).',
      'Dependency array [a, b]: efek berjalan saat mount dan setiap kali nilai a atau b berubah.',
      'Kembalikan fungsi cleanup (return () => clearInterval(id)) untuk mencegah memory leak saat komponen unmount atau sebelum efek berjalan ulang.',
    ],
    code: `import { useState, useEffect } from 'react';

function Stopwatch() {
  const [detik, setDetik] = useState(0);
  const [aktif, setAktif] = useState(false);

  useEffect(() => {
    if (!aktif) return;
    const id = setInterval(() => {
      setDetik((d) => d + 1);
    }, 1000);

    // Cleanup dijalankan saat pause/unmount
    return () => clearInterval(id);
  }, [aktif]);

  return (
    <button onClick={() => setAktif((a) => !a)}>
      {aktif ? 'Jeda' : 'Mulai'} ({detik}d)
    </button>
  );
}`,
  },
  {
    id: 'redux',
    num: 29,
    category: 'state-management',
    title: 'React Redux (Alur Lengkap)',
    subtitle: 'Memahami satu alur utuh Redux: UI Component → Action → Reducer → Store (State) menggunakan Redux Toolkit.',
    explanation:
      'Redux mengelola state global dalam satu alur data satu arah yang utuh: (1) UI Component memicu event dan memanggil dispatch(action) lewat useDispatch(), (2) Action membawa tipe kejadian dan payload, (3) Reducer di dalam createSlice() memproses action menjadi state baru secara aman, dan (4) Store (State) menyimpan hasil akhirnya lalu memberi tahu UI Component yang memakai useSelector() untuk render ulang.',
    points: [
      '1. Store & Slice (createSlice + configureStore): Mendefinisikan state awal dan fungsi reducer di satu tempat.',
      '2. Provider (<Provider store={store}>): Membungkus aplikasi agar semua komponen bisa mengakses Store.',
      '3. UI Component → Action (useDispatch): Komponen mengirim action, misalnya dispatch(increment()).',
      '4. Reducer → Store → UI (useSelector): Store diperbarui dan komponen otomatis menampilkan state terbaru.',
    ],
    code: `import { configureStore, createSlice } from '@reduxjs/toolkit';
import { Provider, useDispatch, useSelector } from 'react-redux';

// 1. Slice (Action + Reducer) & Store
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1; },
    addBy: (state, action) => { state.value += action.payload; },
    reset: (state) => { state.value = 0; },
  },
});

const store = configureStore({
  reducer: { counter: counterSlice.reducer },
});

// 2. UI Component (useSelector + useDispatch)
function CounterApp() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Nilai di Store: {count}</h3>
      <button onClick={() => dispatch(counterSlice.actions.increment())}>+1</button>
      <button onClick={() => dispatch(counterSlice.actions.addBy(5))}>+5</button>
    </div>
  );
}

// 3. Hubungkan dengan Provider
export default function App() {
  return (
    <Provider store={store}>
      <CounterApp />
    </Provider>
  );
}`,
  },
];

export function getTopicById(id) {
  return TOPICS.find((t) => t.id === id);
}
