const WA_NUMBER = "628115066673";

const items = [
  {
    id: 1,
    name: "Kopi Susu Gula Aren & Minuman",
    cat: "Kuliner & F&B",
    price: 15000,
    unit: "/ cup",
    tag: "Favorit",
    icon: "☕",
    desc: "Contoh tampilan menu minuman dengan harga jelas dan tombol order langsung.",
    specs: { "Varian": "Es atau Hangat", "Cocok Untuk": "Kuliner & minuman", "Alur Order": "Masuk daftar atau WA" }
  },
  {
    id: 2,
    name: "Dessert & Snack Nongkrong",
    cat: "Kuliner & F&B",
    price: 22000,
    unit: "/ porsi",
    tag: "Best Seller",
    icon: "🍨",
    desc: "Contoh kartu camilan & dessert untuk usaha kuliner atau kafe.",
    specs: { "Tipe": "Porsi satuan atau paket", "Cocok Untuk": "Camilan & dessert", "Info Tambahan": "Bisa tampilkan varian" }
  },
  {
    id: 3,
    name: "Cetak Foto, Dokumen & Tugas",
    cat: "Jasa & Cetak",
    price: 5000,
    unit: "mulai",
    tag: "Cepat",
    icon: "🖨️",
    desc: "Contoh katalog jasa cetak dokumen, foto, dan kebutuhan berkas harian.",
    specs: { "Layanan": "Dokumen, foto & cetak", "Cocok Untuk": "Jasa cetak & fotokopi", "Pengiriman File": "Via WhatsApp atau lokasi" }
  },
  {
    id: 4,
    name: "Cetak Banner, Stiker & Promo",
    cat: "Jasa & Cetak",
    price: 25000,
    unit: "mulai",
    tag: "Promo",
    icon: "🏷️",
    desc: "Contoh layanan cetak banner, label kemasan, dan stiker promosi usaha.",
    specs: { "Kebutuhan": "Banner, stiker & label", "Cocok Untuk": "Percetakan & UMKM", "Ukuran": "Menyesuaikan pesanan" }
  },
  {
    id: 5,
    name: "Perlengkapan & Retail Harian",
    cat: "Produk & Retail",
    price: 18000,
    unit: "/ paket",
    tag: "Retail",
    icon: "🛍️",
    desc: "Contoh katalog barang dagang dengan fitur cari dan filter kategori.",
    specs: { "Kategori": "Barang retail & harian", "Cocok Untuk": "Toko & reseller", "Pencarian": "Nama, kategori & harga" }
  },
  {
    id: 6,
    name: "Paket Bundling / Promo Spesial",
    cat: "Produk & Retail",
    price: 35000,
    unit: "/ paket",
    tag: "Hemat",
    icon: "📦",
    desc: "Contoh paket bundling untuk mempermudah pelanggan memilih pilihan.",
    specs: { "Format": "Paket bundling atau hemat", "Cocok Untuk": "Segala jenis bisnis", "Aksi": "Langsung chat ke WA" }
  },
  {
    id: 7,
    name: "Booking Jadwal & Konsultasi Jasa",
    cat: "Jasa & Cetak",
    price: 30000,
    unit: "/ sesi",
    tag: "Jadwal",
    icon: "🗓️",
    desc: "Contoh tampilan slot layanan atau konsultasi agar pelanggan mudah atur waktu.",
    specs: { "Format": "Sesi / jadwal janji temu", "Cocok Untuk": "Jasa teknisi, studio & layanan", "Konfirmasi": "Langsung via WhatsApp" }
  },
  {
    id: 8,
    name: "Paket Langganan / Bulanan Usaha",
    cat: "Produk & Retail",
    price: 75000,
    unit: "/ bulan",
    tag: "Rutin",
    icon: "🔄",
    desc: "Contoh katalog paket berulang atau bulanan untuk kebutuhan pelanggan tetap.",
    specs: { "Skema": "Paket rutin / bulanan", "Cocok Untuk": "Katering, suplai & jasa rutin", "Catatan": "Bisa disesuaikan per bisnis" }
  },
  {
    id: 9,
    name: "Perawatan & Cek Perangkat",
    cat: "Jasa IT & Servis",
    price: 45000,
    unit: "/ unit",
    tag: "Teknis",
    icon: "🛠️",
    desc: "Contoh item katalog layanan perawatan dan pengecekan perangkat.",
    specs: { "Kategori": "Jasa IT & Servis", "Cocok Untuk": "Layanan teknis & bengkel", "Alur Order": "Masuk daftar atau WA" }
  }
];

let activeCat = "Semua";
let cart = [];
let selPkg = "template";
let selAi = "none";
let selDom = "no";
let lastQ = "";
let plainSummary = "";

function formatRp(n) {
  return "Rp " + n.toLocaleString("id-ID");
}

function makeWa(msg) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}

function esc(s) {
  return s.replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function notify(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 1600);
}

function replyAi(text) {
  const q = text.toLowerCase();
  if (q.includes("50.000") || q.includes("50rb") || q.includes("50 ribu") || q.includes("template") || q.includes("domain") || q.includes("hosting") || q.includes("revisi")) {
    return "Paket Starter Template Rp 50.000 adalah jasa pasang & isi konten pada template siap pakai (tanpa revisi, belum termasuk domain & hosting). Domain bukan paket terpisah, melainkan add-on opsional yang tersedia di beberapa paket termasuk Custom.";
  }
  if (q.includes("paketan lain") || q.includes("layanan lain") || q.includes("jasa lain") || q.includes("selain website") || q.includes("servis") || q.includes("laptop") || q.includes("pc") || q.includes("vps") || q.includes("server") || q.includes("cetak") || q.includes("top-up") || q.includes("properti")) {
    return "Selain website & fitur AI, MYHINK STORE (Sumber Porong, Lawang) juga melayani servis/perawatan & perbaikan laptop, PC, dan HP, rakit/upgrade PC, jual-beli & sewa perangkat, setup VPS/server, cetak/edit dokumen, top-up digital, serta layanan sewa/properti.";
  }
  if (q.includes("fitur ai") || q.includes("asisten") || q.includes("rekomendasi") || q.includes("draf") || q.includes("tambah ai")) {
    return "Fitur AI di website klien bisa disesuaikan dengan alur bisnis—seperti asisten tanya jawab item/info, pemilah rekomendasi, atau bantu draf & ringkasan sebelum diteruskan ke WA 08115066673.";
  }
  return `Untuk kebutuhan "${text.trim()}", Anda bisa menyesuaikan paket website (Starter Rp 50.000, Bisnis/Katalog, atau Custom), opsi fitur AI, serta add-on domain bila diperlukan. Klik tombol Chat WA (08115066673) untuk diskusi detail.`;
}

function addBubble(text, who) {
  const box = document.getElementById("chatBox");
  const div = document.createElement("div");
  div.className = `msg ${who}`;
  div.textContent = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function askSandbox(qText) {
  const clean = qText.trim();
  if (!clean) return;
  lastQ = clean;
  addBubble(clean, "user");
  addBubble(replyAi(clean), "bot");
  document.getElementById("sandboxWa").href = makeWa(`Halo Kak Andra (MYHINK STORE), saya habis coba simulasi AI di preview:\n"${clean}"`);
  updateAdvisor();
}

function updateAdvisor() {
  const note = document.getElementById("noteInput").value.trim();
  let pkgName = "Starter Template — Rp 50.000";
  let desc = "Pasang cepat template siap pakai; opsi fitur AI bisa disesuaikan pada paket custom.";
  let bullets = [];

  if (selPkg === "template") {
    pkgName = "Starter Template — Rp 50.000";
    bullets.push("Pasang & isi konten template siap pakai (tanpa revisi)");
    bullets.push(selDom === "yes" ? "Dengan opsi add-on domain" : "Belum termasuk domain & hosting");
  } else if (selPkg === "bisnis") {
    pkgName = "Paket Bisnis / Katalog";
    desc = "Struktur katalog usaha lebih rapi dan siap dipadukan dengan fitur AI maupun add-on domain.";
    bullets.push("Kategori produk/layanan & detail item terstruktur");
    bullets.push(selDom === "yes" ? "Termasuk opsi add-on domain" : "Domain tersedia sebagai add-on opsional");
  } else {
    pkgName = "Paket Custom";
    desc = "Fleksibel untuk alur halaman khusus, penambahan fitur AI, dan add-on domain.";
    bullets.push("Alur & tampilan menyesuaikan kebutuhan usaha");
    bullets.push(selDom === "yes" ? "Bisa digabung dengan add-on domain" : "Domain tersedia sebagai add-on opsional");
  }

  let aiText = "Tanpa AI Dulu";
  if (selAi === "assistant") {
    aiText = "+ AI Asisten & Rekomendasi";
    bullets.push("Diskusi penambahan fitur AI asisten tanya jawab & rekomendasi");
  } else if (selAi === "draft") {
    aiText = "+ AI Draf & Ringkasan";
    bullets.push("Diskusi penambahan fitur AI bantu draf & ringkasan");
  } else {
    bullets.push("Bisa tambah fitur AI kapan saja sesuai kebutuhan");
  }

  const domText = selDom === "yes" ? "+ Add-On Domain" : "Tanpa Domain Dulu";

  document.getElementById("sumTitle").textContent = `${pkgName} ${selAi !== "none" ? "• " + aiText : ""}`;
  document.getElementById("sumDesc").textContent = desc;
  document.getElementById("sumList").innerHTML = bullets.map(b => `<li>${esc(b)}</li>`).join("");

  const msg =
    `Halo Kak Andra (MYHINK STORE), ringkasan pilihan saya:\n` +
    `• Paket: *${pkgName}*\n` +
    `• Fitur AI: *${aiText}*\n` +
    `• Domain: *${domText}*\n` +
    (note ? `• Catatan: *${note}*\n` : "") +
    (lastQ ? `• Topik Tanya AI: *${lastQ}*\n` : "") +
    `\nBoleh info detail & prosesnya?`;

  plainSummary = msg.replace(/\*/g, "");
  document.getElementById("advWaBtn").href = makeWa(msg);
}

function renderCatalog() {
  const q = document.getElementById("searchInput").value.toLowerCase().trim();
  const sort = document.getElementById("sortSelect").value;
  const grid = document.getElementById("catGrid");

  let list = items.filter(it =>
    (activeCat === "Semua" || it.cat === activeCat) &&
    (it.name.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q) || it.cat.toLowerCase().includes(q))
  );

  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:20px;color:#374151;font-size:13.5px;">Item tidak ditemukan.</div>`;
    return;
  }

  grid.innerHTML = list.map(it => {
    const waMsg = `Halo Kak Andra (MYHINK STORE), saya tertarik buat website dengan contoh katalog seperti *${it.name}*. Boleh info paket & opsi fitur AI-nya?`;
    return `
      <article class="sample-card">
        <div>
          <div class="sample-top" onclick="openDetail(${it.id})">
            <span class="sample-tag">${esc(it.tag)}</span>
            <span>${it.icon}</span>
          </div>
          <div class="sample-body">
            <span class="sample-cat">${esc(it.cat)}</span>
            <div class="sample-title" onclick="openDetail(${it.id})">${esc(it.name)}</div>
            <p class="sample-desc">${esc(it.desc)}</p>
            <div class="sample-price-row">
              <span class="sample-price">${formatRp(it.price)} <small style="font-size:12px;color:#374151;font-weight:600;">${esc(it.unit)}</small></span>
              <button type="button" class="link-plain" onclick="openDetail(${it.id})">Lihat Detail</button>
            </div>
          </div>
        </div>
        <div class="sample-foot">
          <button type="button" class="btn-mini-list" onclick="addToCart(${it.id})">+ Daftar</button>
          <a href="${makeWa(waMsg)}" class="btn-mini-wa" target="_blank" rel="noopener">Order WA</a>
        </div>
      </article>
    `;
  }).join("");
}

function openDetail(id) {
  const it = items.find(x => x.id === id);
  if (!it) return;
  const rows = Object.entries(it.specs).map(([k, v]) => `
    <div class="detail-line">
      <span style="color:#374151;">${esc(k)}</span>
      <strong style="text-align:right;">${esc(v)}</strong>
    </div>
  `).join("");
  const waMsg = `Halo Kak Andra (MYHINK STORE), saya lihat detail *${it.name}* (${formatRp(it.price)} ${it.unit}). Boleh info paket pembuatan website & fitur AI-nya?`;

  document.getElementById("detailTitle").textContent = it.name;
  document.getElementById("detailBody").innerHTML = `
    <div style="font-size:40px;text-align:center;background:var(--surface-alt);padding:14px;border-radius:12px;">${it.icon}</div>
    <div style="font-size:12px;font-weight:800;color:var(--accent-deep);margin-top:8px;">${esc(it.cat)} • ${esc(it.tag)}</div>
    <div style="font-size:19px;font-weight:900;margin:2px 0 6px;">${formatRp(it.price)} <span style="font-size:12px;color:#374151;font-weight:600;">${esc(it.unit)}</span></div>
    <p style="font-size:13px;color:#374151;">${esc(it.desc)}</p>
    <div class="detail-meta">${rows}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
      <button type="button" class="btn-mini-list" style="padding:10px;" onclick="addToCart(${it.id});closeDetail()">+ Masukkan Daftar</button>
      <a href="${makeWa(waMsg)}" class="btn-mini-wa" style="padding:10px;" target="_blank" rel="noopener">Chat WA</a>
    </div>
  `;
  document.getElementById("detailModal").classList.add("open");
}

function closeDetail() {
  document.getElementById("detailModal").classList.remove("open");
}

function addToCart(id) {
  const found = items.find(x => x.id === id);
  if (!found) return;
  const ex = cart.find(x => x.id === id);
  if (ex) ex.qty += 1;
  else cart.push({ ...found, qty: 1 });
  updateFloat();
  notify(`${found.name} masuk daftar`);
}

function stepQty(id, delta) {
  const idx = cart.findIndex(x => x.id === id);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateFloat();
  renderCart();
}

function updateFloat() {
  const qty = cart.reduce((s, x) => s + x.qty, 0);
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  document.getElementById("floatCount").innerHTML = `Daftar Demo: <strong>${qty} item</strong>`;
  document.getElementById("floatInfo").textContent = qty > 0 ? `Estimasi ${formatRp(total)}` : "Order website & fitur AI ke 08115066673";
}

function renderCart() {
  const el = document.getElementById("cartList");
  if (!cart.length) {
    el.innerHTML = `<p style="font-size:13px;color:#374151;padding:8px 0;">Belum ada item di daftar demo. Anda bisa langsung kirim pesan ke WA 08115066673.</p>`;
    return;
  }
  el.innerHTML = cart.map(x => `
    <div class="list-row">
      <div>
        <div style="font-size:13px;font-weight:700;">${esc(x.name)}</div>
        <div style="font-size:12px;color:#374151;">${formatRp(x.price)} × ${x.qty}</div>
      </div>
      <div class="step-grp">
        <button type="button" class="step-btn" onclick="stepQty(${x.id}, -1)">-</button>
        <span style="font-size:13px;font-weight:700;">${x.qty}</span>
        <button type="button" class="step-btn" onclick="stepQty(${x.id}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

document.querySelectorAll("#quickRow .prompt-chip").forEach(b => b.addEventListener("click", () => askSandbox(b.dataset.q)));
document.getElementById("chatForm").addEventListener("submit", e => {
  e.preventDefault();
  const inp = document.getElementById("chatInput");
  askSandbox(inp.value);
  inp.value = "";
});

document.querySelectorAll("#pkgChips .choice-btn").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll("#pkgChips .choice-btn").forEach(x => x.classList.remove("active"));
  b.classList.add("active");
  selPkg = b.dataset.pkg;
  updateAdvisor();
}));

document.querySelectorAll("#aiChips .choice-btn").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll("#aiChips .choice-btn").forEach(x => x.classList.remove("active"));
  b.classList.add("active");
  selAi = b.dataset.ai;
  updateAdvisor();
}));

document.querySelectorAll("#domChips .choice-btn").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll("#domChips .choice-btn").forEach(x => x.classList.remove("active"));
  b.classList.add("active");
  selDom = b.dataset.dom;
  updateAdvisor();
}));

document.getElementById("noteInput").addEventListener("input", updateAdvisor);

document.getElementById("copyBtn").addEventListener("click", () => {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(plainSummary).then(() => notify("Ringkasan disalin")).catch(() => notify("Siap dikirim via WA"));
  } else {
    notify("Siap dikirim via WA");
  }
});

document.querySelectorAll("#catList .tab-btn").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll("#catList .tab-btn").forEach(x => x.classList.remove("active"));
  b.classList.add("active");
  activeCat = b.dataset.cat;
  renderCatalog();
}));

document.getElementById("searchInput").addEventListener("input", renderCatalog);
document.getElementById("sortSelect").addEventListener("change", renderCatalog);

document.querySelectorAll(".faq-trigger").forEach(b => b.addEventListener("click", () => {
  const box = b.closest(".faq-item");
  box.classList.toggle("open");
  b.querySelector("span:last-child").textContent = box.classList.contains("open") ? "−" : "+";
}));

document.getElementById("closeDetailBtn").addEventListener("click", closeDetail);
document.getElementById("detailModal").addEventListener("click", e => { if (e.target.id === "detailModal") closeDetail(); });

document.getElementById("openCartBtn").addEventListener("click", () => { renderCart(); document.getElementById("cartModal").classList.add("open"); });
document.getElementById("closeCartBtn").addEventListener("click", () => document.getElementById("cartModal").classList.remove("open"));
document.getElementById("cartModal").addEventListener("click", e => { if (e.target.id === "cartModal") e.currentTarget.classList.remove("open"); });

document.getElementById("sendCartBtn").addEventListener("click", () => {
  let msg = "Halo Kak Andra (MYHINK STORE), saya sudah cek preview websitenya:\n\n";
  if (cart.length) {
    cart.forEach((x, i) => { msg += `${i + 1}. *${x.name}* (${x.qty}x) — ${formatRp(x.price * x.qty)}\n`; });
    msg += "\n";
  }
  msg += "Saya mau tanya / order paket pembuatan website & opsi fitur AI untuk usaha saya.";
  window.open(makeWa(msg), "_blank", "noopener");
});

document.getElementById("heroWa").href = makeWa("Halo Kak Andra (MYHINK STORE), saya mau konsultasi pembuatan website & opsi fitur AI untuk usaha saya.");
document.getElementById("sandboxWa").href = makeWa("Halo Kak Andra (MYHINK STORE), saya mau tanya soal fitur AI di website & paket yang tersedia.");
document.getElementById("floatWaBtn").href = makeWa("Halo Kak Andra (MYHINK STORE), saya mau order website untuk usaha saya.");
document.getElementById("pkg50kBtn").href = makeWa("Halo Kak Andra (MYHINK STORE), saya mau order *Starter Template Rp 50.000* (template siap pakai, tanpa revisi, belum termasuk domain & hosting).");
document.getElementById("pkgBisnisBtn").href = makeWa("Halo Kak Andra (MYHINK STORE), saya tertarik *Paket Bisnis / Katalog* (termasuk opsi add-on domain / fitur AI jika diperlukan).");
document.getElementById("pkgCustomBtn").href = makeWa("Halo Kak Andra (MYHINK STORE), saya mau konsultasi *Paket Custom & Fitur AI* (termasuk opsi add-on domain jika diperlukan).");

updateAdvisor();
renderCatalog();
updateFloat();
