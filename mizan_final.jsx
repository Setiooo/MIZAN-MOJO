import { useState, useMemo } from "react";

const DIMENSI = [
  {
    id: "1", nama: "Keberlangsungan Usaha", tag: "U",
    penjelasan: "Apakah usaha berjalan terus dan bisa memenuhi pesanan?",
    indikator: [
      { id: "1.1", nama: "Usaha berjalan rutin", tag: "U", pilihan: ["Sering berhenti atau tidak tentu", "Jalan tapi kadang berhenti", "Jalan terus minimal 6 bulan"] },
      { id: "1.2", nama: "Pesanan atau penjualan", tag: "U", pilihan: ["Tidak tahu polanya", "Naik turun tapi bisa dijelaskan", "Cukup tetap atau bisa diprediksi"] },
      { id: "1.3", nama: "Kemampuan melayani", tag: "U", pilihan: ["Sering tidak bisa penuhi", "Kadang terkendala", "Umumnya bisa penuhi"] },
    ]
  },
  {
    id: "2", nama: "Pencatatan Keuangan", tag: "U",
    penjelasan: "Apakah uang usaha dicatat dan dipisah dari uang pribadi?",
    indikator: [
      { id: "2.1", nama: "Uang usaha terpisah", tag: "U", pilihan: ["Campur dengan uang rumah tangga", "Kadang dipisah kadang campur", "Selalu dipisah lewat rekening/catatan"] },
      { id: "2.2", nama: "Kebiasaan mencatat", tag: "U", pilihan: ["Tidak pernah mencatat", "Catat tapi tidak rutin", "Catat rutin setiap hari/minggu"] },
      { id: "2.3", nama: "Kelengkapan catatan", tag: "U", pilihan: ["Utang, stok, biaya tidak tercatat", "Sebagian saja yang dicatat", "Semua yang penting sudah dicatat"] },
    ]
  },
  {
    id: "3", nama: "Kondisi Uang Kas", tag: "U",
    penjelasan: "Apakah pemasukan cukup untuk menutup pengeluaran?",
    indikator: [
      { id: "3.1", nama: "Bulan untung", tag: "U", pilihan: ["Cuma 0-2 bulan dari 6 bulan terakhir", "Sekitar 3-4 bulan", "Hampir semua: 5-6 bulan"] },
      { id: "3.2", nama: "Bayar tagihan tepat waktu", tag: "U", pilihan: ["Sering telat bayar", "Kadang-kadang telat", "Umumnya tepat waktu"] },
      { id: "3.3", nama: "Tahu posisi uang", tag: "U", pilihan: ["Tidak bisa perkirakan", "Kira-kira saja", "Bisa jelaskan dari catatan"] },
    ]
  },
  {
    id: "4", nama: "Kejelasan Kebutuhan Dana", tag: "S",
    penjelasan: "Apakah tujuan dana jelas? Barang apa, dari siapa, berapa harganya?",
    indikator: [
      { id: "4.1", nama: "Tujuan dan barang/jasa", tag: "S", pilihan: ["Belum jelas mau buat apa", "Ada tujuan tapi barangnya belum rinci", "Jelas: mau beli apa, untuk apa"] },
      { id: "4.2", nama: "Dasar hitung jumlah dana", tag: "S", pilihan: ["Asal tebak saja", "Ada perkiraan tapi belum lengkap", "Ada daftar harga dan rincian biaya"] },
      { id: "4.3", nama: "Pemasok dan jadwal", tag: "S", pilihan: ["Belum tahu dari siapa dan kapan", "Sebagian bisa dijelaskan", "Tahu pemasoknya, jadwalnya, dan ada bukti awal"] },
    ]
  },
  {
    id: "5", nama: "Izin Usaha dan Kesesuaian Syariah", tag: "U+S",
    penjelasan: "Apakah izin usaha lengkap dan usaha sesuai prinsip syariah?",
    indikator: [
      { id: "5.1", nama: "Surat izin usaha", tag: "U", pilihan: ["Belum punya", "Sedang proses / sebagian ada", "Sudah lengkap"] },
      { id: "5.2", nama: "Izin khusus (halal dll.)", tag: "U", pilihan: ["Belum punya padahal perlu", "Sedang proses", "Sudah punya atau memang tidak perlu"] },
      { id: "5.3", nama: "Kesesuaian dengan syariah", tag: "S", pilihan: ["Ada hal yang belum jelas/berisiko", "Secara umum sesuai tapi perlu dicek", "Bisa dijelaskan sesuai prinsip syariah"] },
    ]
  },
  {
    id: "6", nama: "Kesiapan Pakai Aplikasi", tag: "U",
    penjelasan: "Bisakah mengisi formulir, kirim berkas, dan pantau lewat HP?",
    indikator: [
      { id: "6.1", nama: "Mengisi dan kirim berkas", tag: "U", pilihan: ["Tidak bisa sama sekali", "Bisa tapi perlu dibantu", "Bisa sendiri"] },
      { id: "6.2", nama: "Paham perjanjian di HP", tag: "U", pilihan: ["Tidak paham apa itu", "Tahu fungsinya tapi belum detail", "Paham apa yang harus dibaca sebelum setuju"] },
      { id: "6.3", nama: "Pantau cicilan sendiri", tag: "U", pilihan: ["Tidak punya cara pantau", "Mengandalkan pengingat orang lain", "Punya catatan/pengingat sendiri"] },
    ]
  },
  {
    id: "7", nama: "Pemahaman Biaya, Risiko, dan Data", tag: "U+S",
    penjelasan: "Apakah paham biaya pembiayaan, risiko gagal bayar, dan keamanan data?",
    indikator: [
      { id: "7.1", nama: "Paham komponen biaya", tag: "S", pilihan: ["Tidak tahu ada biaya apa saja", "Tahu sebagian", "Paham margin, bagi hasil, dan biaya lainnya"] },
      { id: "7.2", nama: "Paham risiko", tag: "U", pilihan: ["Merasa pasti diterima/aman", "Tahu ada risiko secara umum", "Paham bisa ditolak, telat bayar ada akibatnya"] },
      { id: "7.3", nama: "Jaga data pribadi", tag: "U", pilihan: ["Kasih semua data tanpa pikir", "Tahu sebagian data yang sensitif", "Paham data mana yang boleh dan tidak boleh dibagi"] },
    ]
  }
];

const BUKTI = [
  { id: "B01", nama: "Buku kas atau catatan keuangan", tag: "U" },
  { id: "B02", nama: "Nota jual/beli", tag: "U" },
  { id: "B03", nama: "Catatan utang dan piutang", tag: "U" },
  { id: "B04", nama: "Catatan stok barang", tag: "U" },
  { id: "B05", nama: "Rekening khusus usaha", tag: "U" },
  { id: "B06", nama: "Daftar kebutuhan dan rincian biaya", tag: "S" },
  { id: "B07", nama: "Surat penawaran harga dari pemasok", tag: "S" },
  { id: "B08", nama: "Surat pesanan atau perjanjian kerja", tag: "S" },
  { id: "B09", nama: "NIB atau surat izin usaha", tag: "U" },
  { id: "B10", nama: "Sertifikat halal atau izin khusus", tag: "S" },
  { id: "B11", nama: "Berkas digital yang tertata", tag: "U" },
  { id: "B12", nama: "Riwayat pernah daftar di aplikasi pinjaman", tag: "U" },
];

const KUADRAN = {
  "tinggi-andal": { nama: "Siap dan Terbukti", warna: "#059669", latar: "#ecfdf5", ikon: "✓", saran: "Bisa mulai menyusun berkas pengajuan." },
  "tinggi-belum": { nama: "Paham Tapi Bukti Kurang", warna: "#d97706", latar: "#fffbeb", ikon: "⚠", saran: "Kumpulkan dan rapikan bukti selama 1-2 bulan, baru ajukan." },
  "rendah-andal": { nama: "Bukti Ada, Tata Kelola Lemah", warna: "#2563eb", latar: "#eff6ff", ikon: "◐", saran: "Nota dan struk sudah ada, tapi pencatatan perlu diperbaiki." },
  "rendah-belum": { nama: "Perlu Dibangun dari Awal", warna: "#dc2626", latar: "#fef2f2", ikon: "✗", saran: "Mulai dari hal dasar: pisahkan uang, urus izin, dan mulai mencatat." },
};

function hitungKanal(kunci, skorX) {
  if (kunci === "rendah-belum") return { kode: "K0", status: "Belum Bisa", ket: "Bangun dulu fondasi usaha dan pencatatan." };
  if (kunci === "rendah-andal") return { kode: "K1", status: "Belum Siap", ket: "Perbaiki tata kelola dan pencatatan dulu." };
  if (kunci === "tinggi-belum") return { kode: "K2", status: "Siap Bersyarat", ket: "Lengkapi bukti dulu, baru siapkan berkas." };
  if (kunci === "tinggi-andal" && skorX <= 32) return { kode: "K3", status: "Siap Susun Berkas", ket: "Data cukup untuk mulai merangkum berkas pengajuan." };
  if (kunci === "tinggi-andal" && skorX > 32) return { kode: "K4", status: "Siap Dirujuk", ket: "Siap dibawa ke penyelenggara resmi untuk dicek lebih lanjut." };
  return { kode: "K1", status: "Belum Siap", ket: "" };
}

function Label({ tag }) {
  const s = tag === "S";
  return (<span style={{ display: "inline-block", fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 4, marginLeft: 6, background: s ? "#fef3c7" : "#e0e7ff", color: s ? "#92400e" : "#3730a3", border: `1px solid ${s ? "#fbbf24" : "#a5b4fc"}` }}>{s ? "SYARAT AKAD" : "SYARAT UMUM"}</span>);
}

function Tombol({ n, aktif, klik, teks }) {
  const w = [{ bg: "#fef2f2", g: "#fca5a5", a: "#dc2626" }, { bg: "#fffbeb", g: "#fcd34d", a: "#d97706" }, { bg: "#ecfdf5", g: "#6ee7b7", a: "#059669" }];
  const c = w[n]; const on = aktif === n;
  return (<button onClick={() => klik(n)} style={{ flex: 1, padding: "8px 4px", fontSize: 12, lineHeight: 1.3, cursor: "pointer", border: `2px solid ${on ? c.a : c.g}`, borderRadius: 8, background: on ? c.a : c.bg, color: on ? "#fff" : "#374151", fontWeight: on ? 700 : 400 }}><div style={{ fontWeight: 700, fontSize: 14 }}>{n}</div><div>{teks}</div></button>);
}

function TBukti({ n, aktif, klik }) {
  const l = { R0: "Tidak ada bukti", R1: "Ada sebagian", R2: "Lengkap & baru" };
  const ic = { R0: "⊘", R1: "◑", R2: "●" };
  const w = { R0: "#dc2626", R1: "#d97706", R2: "#059669" };
  const on = aktif === n;
  return (<button onClick={() => klik(n)} style={{ flex: 1, padding: "8px 6px", fontSize: 12, cursor: "pointer", border: `2px solid ${on ? w[n] : "#d1d5db"}`, borderRadius: 8, background: on ? w[n] : "#f9fafb", color: on ? "#fff" : "#374151", fontWeight: on ? 700 : 400 }}><div style={{ fontWeight: 700 }}>{ic[n]}</div><div>{l[n]}</div></button>);
}

export default function App() {
  const [lk, setLk] = useState(0);
  const [kode, setKode] = useState("UMKM-01");
  const [sk, setSk] = useState({});
  const [bk, setBk] = useState({});

  const h = useMemo(() => {
    let tX = 0;
    const ds = DIMENSI.map(d => { let j = 0; d.indikator.forEach(i => { j += (sk[i.id] ?? 0); }); tX += j; return { ...d, nilai: j, pct: Math.round((j / 6) * 100) }; });
    const bS = BUKTI.filter(b => b.tag === "S");
    const lS = bS.map(b => bk[b.id]).filter(v => v);
    const rM = { R0: 0, R1: 1, R2: 2 };
    let mR = lS.length > 0 ? Math.min(...lS.map(v => rM[v])) : 0;
    const lY = ["R0", "R1", "R2"][mR]; const an = lY === "R2"; const tg = tX > 21;
    const kK = `${tg ? "tinggi" : "rendah"}-${an ? "andal" : "belum"}`;
    const kd = KUADRAN[kK]; const kn = hitungKanal(kK, tX);
    const lm = [...ds].sort((a, b) => a.nilai - b.nilai).slice(0, 3);
    const sI = DIMENSI.flatMap(d => d.indikator).filter(i => i.tag === "S");
    const sL = sI.filter(i => (sk[i.id] ?? 0) < 2).map(i => ({ ...i, ns: sk[i.id] ?? 0 }));
    let ak = [];
    if (kK === "tinggi-andal") {
      const f4 = ds.find(d => d.id === "4")?.nilai ?? 0;
      const f3 = ds.find(d => d.id === "3")?.nilai ?? 0;
      const f2 = ds.find(d => d.id === "2")?.nilai ?? 0;
      if (f4 >= 4) ak.push({ nm: "Jual-Beli (Murabahah)", al: "Barang yang mau dibeli jelas, pemasok diketahui, dan harga bisa ditelusuri." });
      if (f3 >= 4 && f2 >= 4) ak.push({ nm: "Bagi Hasil (Musyarakah/Mudharabah)", al: "Arus kas teratur dan pencatatan keuntungan bisa diperiksa." });
    }
    return { tX, ds, lY, an, tg, kK, kd, kn, lm, sL, ak };
  }, [sk, bk]);

  const dl = ["Mulai", ...DIMENSI.map(d => d.id), "Bukti", "Hasil"];
  const dim = lk >= 1 && lk <= 7 ? DIMENSI[lk - 1] : null;
  const pr = Math.round((lk / (dl.length - 1)) * 100);

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", maxWidth: 520, margin: "0 auto", minHeight: "100vh", background: "#f8fafc" }}>
      <div style={{ background: "linear-gradient(135deg, #1e3a5f 0%, #0f766e 100%)", color: "#fff", padding: "20px 16px 16px" }}>
        <div style={{ fontSize: 11, letterSpacing: 1.5, opacity: 0.7, marginBottom: 2 }}>MIZAN-MOJO P2P</div>
        <div style={{ fontSize: 17, fontWeight: 700 }}>Cek Kesiapan Pembiayaan Syariah</div>
        <div style={{ fontSize: 11, opacity: 0.7, marginTop: 2 }}>Untuk UMKM Kota Mojokerto</div>
        <div style={{ marginTop: 12, background: "rgba(255,255,255,0.15)", borderRadius: 6, height: 6, overflow: "hidden" }}>
          <div style={{ width: `${pr}%`, height: "100%", background: "#34d399", borderRadius: 6, transition: "width 0.3s" }} />
        </div>
        <div style={{ fontSize: 10, opacity: 0.6, marginTop: 4 }}>Langkah {lk + 1} dari {dl.length}</div>
      </div>

      <div style={{ padding: "16px" }}>
        {lk === 0 && (<div>
          <h3 style={{ fontSize: 16, margin: "0 0 12px" }}>Kode UMKM Anda</h3>
          <select value={kode} onChange={e => setKode(e.target.value)} style={{ width: "100%", padding: 12, borderRadius: 8, border: "1px solid #d1d5db", fontSize: 15, marginBottom: 16 }}>
            {["UMKM-01","UMKM-02","UMKM-03","UMKM-04","UMKM-05"].map(c => <option key={c}>{c}</option>)}
          </select>
          <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 8, padding: 12, fontSize: 13, lineHeight: 1.6 }}>
            <strong>Perlu diketahui:</strong> Alat ini bukan pengajuan pinjaman. Hasilnya bukan keputusan diterima atau ditolak. Ini hanya membantu Anda mengetahui apa yang perlu disiapkan sebelum mengajukan pembiayaan syariah.
          </div>
          <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 8, padding: 12, fontSize: 13, lineHeight: 1.6, marginTop: 10 }}>
            <strong>Dua hal yang diperiksa:</strong>
            <div style={{ marginTop: 6 }}>① <strong>Tata kelola usaha</strong> — apakah pencatatan dan pengelolaan sudah berjalan?</div>
            <div style={{ marginTop: 4 }}>② <strong>Bukti pendukung</strong> — apakah ada dokumen yang bisa membuktikannya?</div>
            <div style={{ marginTop: 6, fontSize: 12, color: "#6b7280" }}>Keduanya diperiksa terpisah karena bisa saja usaha rajin mencatat tapi buktinya hilang, atau sebaliknya.</div>
          </div>
        </div>)}

        {dim && (<div>
          <div style={{ marginBottom: 6 }}>
            <h3 style={{ fontSize: 15, margin: "0 0 2px" }}>Bagian {dim.id}: {dim.nama}</h3>
            <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 8 }}>{dim.penjelasan}</div>
          </div>
          {dim.indikator.map((ind, idx) => (
            <div key={ind.id} style={{ background: "#fff", borderRadius: 10, padding: 12, marginBottom: 12, border: ind.tag === "S" ? "2px solid #fbbf24" : "1px solid #e5e7eb" }}>
              <div style={{ display: "flex", alignItems: "center", marginBottom: 8, flexWrap: "wrap", gap: 4 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>{idx + 1}. {ind.nama}</span>
                <Label tag={ind.tag} />
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                {[0, 1, 2].map(v => (<Tombol key={v} n={v} aktif={sk[ind.id]} klik={val => setSk(p => ({ ...p, [ind.id]: val }))} teks={ind.pilihan[v]} />))}
              </div>
            </div>
          ))}
          <div style={{ background: "#f3f4f6", borderRadius: 8, padding: 10, fontSize: 13, textAlign: "center", color: "#6b7280" }}>
            Nilai bagian ini: <strong>{dim.indikator.reduce((s, i) => s + (sk[i.id] ?? 0), 0)}</strong> dari 6
          </div>
        </div>)}

        {lk === 8 && (<div>
          <h3 style={{ fontSize: 15, margin: "0 0 4px" }}>Pemeriksaan Bukti Dokumen</h3>
          <p style={{ fontSize: 12, color: "#6b7280", margin: "0 0 12px" }}>Tandai berdasarkan dokumen yang benar-benar bisa ditunjukkan. Bukti bertanda <span style={{ background: "#fef3c7", padding: "1px 4px", borderRadius: 3, fontWeight: 700, fontSize: 10 }}>SYARAT AKAD</span> sangat penting untuk pembiayaan syariah.</p>
          {BUKTI.map(b => (
            <div key={b.id} style={{ background: "#fff", borderRadius: 10, padding: 10, marginBottom: 8, border: b.tag === "S" ? "2px solid #fbbf24" : "1px solid #e5e7eb" }}>
              <div style={{ display: "flex", alignItems: "center", marginBottom: 6, flexWrap: "wrap", gap: 4 }}>
                <span style={{ fontSize: 12, fontWeight: 600 }}>{b.id}</span>
                <Label tag={b.tag} />
                <span style={{ fontSize: 12 }}>{b.nama}</span>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                {["R0", "R1", "R2"].map(r => (<TBukti key={r} n={r} aktif={bk[b.id]} klik={val => setBk(p => ({ ...p, [b.id]: val }))} />))}
              </div>
            </div>
          ))}
        </div>)}

        {lk === 9 && (<div>
          <h3 style={{ fontSize: 16, margin: "0 0 12px" }}>Hasil Pemeriksaan — {kode}</h3>
          <div style={{ background: h.kd.latar, border: `2px solid ${h.kd.warna}`, borderRadius: 12, padding: 16, marginBottom: 16 }}>
            <div style={{ fontSize: 28, textAlign: "center" }}>{h.kd.ikon}</div>
            <div style={{ fontSize: 18, fontWeight: 700, textAlign: "center", color: h.kd.warna }}>{h.kd.nama}</div>
            <div style={{ fontSize: 13, textAlign: "center", marginTop: 6, color: "#374151" }}>{h.kd.saran}</div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
            <div style={{ background: "#fff", borderRadius: 10, padding: 12, border: "1px solid #e5e7eb", textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "#6b7280" }}>TATA KELOLA</div>
              <div style={{ fontSize: 28, fontWeight: 700, color: h.tg ? "#059669" : "#dc2626" }}>{h.tX}</div>
              <div style={{ fontSize: 12 }}>dari 42 — {h.tg ? "Cukup Baik" : "Perlu Perbaikan"}</div>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: 12, border: "1px solid #e5e7eb", textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "#6b7280" }}>BUKTI DOKUMEN</div>
              <div style={{ fontSize: 28, fontWeight: 700, color: h.an ? "#059669" : "#dc2626" }}>{h.lY === "R0" ? "⊘" : h.lY === "R1" ? "◑" : "●"}</div>
              <div style={{ fontSize: 12 }}>{h.an ? "Lengkap & Baru" : h.lY === "R1" ? "Masih Kurang" : "Belum Ada Bukti"}</div>
            </div>
          </div>

          <div style={{ background: "#fff", borderRadius: 10, padding: 12, border: "1px solid #e5e7eb", marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: "#6b7280", marginBottom: 4 }}>STATUS KESIAPAN MENGAJUKAN</div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{h.kn.kode} — {h.kn.status}</div>
            <div style={{ fontSize: 13, color: "#4b5563", marginTop: 2 }}>{h.kn.ket}</div>
            <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 6, fontStyle: "italic" }}>Ini bukan persetujuan pembiayaan. Keputusan ada di pihak penyelenggara resmi.</div>
          </div>

          {h.ak.length > 0 && (<div style={{ background: "#fff", borderRadius: 10, padding: 12, border: "1px solid #e5e7eb", marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: "#6b7280", marginBottom: 8 }}>JENIS PEMBIAYAAN YANG MUNGKIN COCOK</div>
            {h.ak.map((a, i) => (<div key={i} style={{ background: "#f0fdf4", borderRadius: 8, padding: 10, marginBottom: i < h.ak.length - 1 ? 8 : 0 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#065f46" }}>{a.nm}</div>
              <div style={{ fontSize: 12, color: "#374151", marginTop: 2 }}>{a.al}</div>
            </div>))}
            <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 8, fontStyle: "italic" }}>Ini hanya kemungkinan awal. Jenis akad yang benar ditentukan oleh penyelenggara dan Dewan Pengawas Syariah.</div>
          </div>)}
          {h.ak.length === 0 && (<div style={{ background: "#f3f4f6", borderRadius: 10, padding: 12, marginBottom: 16, fontSize: 13, color: "#6b7280" }}>Jenis pembiayaan belum bisa ditentukan. Perbaiki tata kelola dan bukti terlebih dahulu.</div>)}

          <div style={{ background: "#fff", borderRadius: 10, padding: 12, border: "1px solid #e5e7eb", marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: "#6b7280", marginBottom: 8 }}>NILAI TIAP BAGIAN</div>
            {h.ds.map(d => (<div key={d.id} style={{ marginBottom: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3 }}>
                <span style={{ fontWeight: 600 }}>{d.id}. {d.nama}</span>
                <span style={{ fontWeight: 700 }}>{d.nilai}/6</span>
              </div>
              <div style={{ background: "#f3f4f6", borderRadius: 4, height: 8, overflow: "hidden" }}>
                <div style={{ width: `${d.pct}%`, height: "100%", borderRadius: 4, background: d.pct >= 67 ? "#059669" : d.pct >= 34 ? "#d97706" : "#dc2626" }} />
              </div>
            </div>))}
          </div>

          <div style={{ background: "#fff", borderRadius: 10, padding: 12, border: "1px solid #e5e7eb", marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: "#6b7280", marginBottom: 8 }}>YANG PERLU DIPERBAIKI DULU</div>
            {h.lm.map((d, i) => (<div key={d.id} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
              <div style={{ background: "#dc2626", color: "#fff", borderRadius: "50%", width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{d.nama} (nilai {d.nilai} dari 6)</div>
                <div style={{ fontSize: 11, color: "#6b7280" }}>Perbaiki: {d.indikator.filter(x => (sk[x.id] ?? 0) < 2).map(x => x.nama).join(", ")}</div>
              </div>
            </div>))}
          </div>

          {h.sL.length > 0 && (<div style={{ background: "#fffbeb", borderRadius: 10, padding: 12, border: "1px solid #fbbf24", marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: "#92400e", marginBottom: 8 }}>SYARAT KHUSUS AKAD YANG BELUM TERPENUHI</div>
            {h.sL.map(sp => (<div key={sp.id} style={{ fontSize: 13, marginBottom: 4 }}>• <strong>{sp.nama}</strong> (nilai {sp.ns} dari 2)</div>))}
            <div style={{ fontSize: 11, color: "#92400e", marginTop: 8, fontStyle: "italic" }}>Hal-hal ini berkaitan langsung dengan sahnya akad syariah. Wajib dipenuhi sebelum mengajukan.</div>
          </div>)}

          <div style={{ background: "#f3f4f6", borderRadius: 8, padding: 12, fontSize: 11, lineHeight: 1.5, color: "#6b7280" }}>
            <strong>Keterangan penting:</strong> MIZAN-MOJO P2P adalah alat bantu periksa mandiri. Alat ini bukan penentu diterima atau tidaknya pengajuan. Keputusan resmi ada di tangan penyelenggara pembiayaan berizin dan Dewan Pengawas Syariah.
          </div>
        </div>)}

        <div style={{ display: "flex", gap: 10, marginTop: 20, paddingBottom: 20 }}>
          {lk > 0 && (<button onClick={() => setLk(s => s - 1)} style={{ flex: 1, padding: "14px", borderRadius: 10, border: "1px solid #d1d5db", background: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer", color: "#374151" }}>← Kembali</button>)}
          {lk < dl.length - 1 && (<button onClick={() => setLk(s => s + 1)} style={{ flex: 2, padding: "14px", borderRadius: 10, border: "none", background: "linear-gradient(135deg, #1e3a5f, #0f766e)", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
            {lk === 0 ? "Mulai Periksa →" : lk === 8 ? "Lihat Hasil →" : "Lanjut →"}
          </button>)}
          {lk === dl.length - 1 && (<button onClick={() => { setLk(0); setSk({}); setBk({}); }} style={{ flex: 1, padding: "14px", borderRadius: 10, border: "1px solid #d1d5db", background: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer", color: "#374151" }}>Periksa Ulang</button>)}
        </div>
      </div>
    </div>
  );
}
