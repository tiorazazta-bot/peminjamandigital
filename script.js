const books = [
  {
    title: "Laskar Pelangi",
    author: "Andrea Hirata",
    img: "https://covers.openlibrary.org/b/id/8231996-L.jpg",
    desc: "Kisah perjuangan anak-anak Belitung untuk mendapatkan pendidikan."
  },
  {
    title: "Bumi",
    author: "Tere Liye",
    img: "https://covers.openlibrary.org/b/id/10521270-L.jpg",
    desc: "Petualangan remaja dengan kekuatan misterius."
  },
  {
    title: "Dilan 1990",
    author: "Pidi Baiq",
    img: "https://covers.openlibrary.org/b/id/8228691-L.jpg",
    desc: "Cerita cinta remaja yang romantis dan ikonik."
  }
];

const terbaru = [
  {
    title: "Atomic Habits",
    author: "James Clear",
    img: "https://covers.openlibrary.org/b/id/11153291-L.jpg",
    desc: "Cara membangun kebiasaan kecil yang berdampak besar."
  },
  {
    title: "Filosofi Teras",
    author: "Henry Manampiring",
    img: "https://covers.openlibrary.org/b/id/10523338-L.jpg",
    desc: "Pendekatan stoikisme untuk kehidupan modern."
  }
];

let loans = [];
let role = 'user';

function displayBooks(list, elementId) {
  const container = document.getElementById(elementId);
  container.innerHTML = '';
  list.forEach(book => {
    container.innerHTML += `
      <div class="card">
        <img src="${book.img}" alt="${book.title}">
<h3>${book.title}</h3>
<p><b>${book.author}</b></p>
<p class="desc">${book.desc}</p>
        <button onclick="pinjam('${book}')">Pinjam</button>
      </div>
    `;
  });
}

function pinjam(buku) {
  document.getElementById('katalogPage').classList.add('hidden');
  document.getElementById('pinjamPage').classList.remove('hidden');
  document.getElementById('buku').value = buku;
}

function kembaliKatalog() {
  document.getElementById('pinjamPage').classList.add('hidden');
  document.getElementById('katalogPage').classList.remove('hidden');
}

function ajukanPinjam() {
  const nama = document.getElementById('nama').value;
  const buku = document.getElementById('buku').value;
  const tanggal = document.getElementById('tanggal').value;

  loans.push({
    id: Date.now(),
    nama,
    buku,
    tanggal,
    status: 'Menunggu Persetujuan'
  });

  renderLoans();
}

function setRole(r) {
  role = r;
  document.getElementById('roleLabel').innerText = r;
  renderLoans();
}

function approve(id) {
  loans = loans.map(l => {
    if (l.id === id) l.status = 'Disetujui';
    return l;
  });
  renderLoans();
}

function renderLoans() {
  const container = document.getElementById('loanList');
  container.innerHTML = '';

  loans.forEach(l => {
    let action = '';

    if (role === 'pustakawan' && l.status === 'Menunggu Persetujuan') {
      action = `<button onclick="approve(${l.id})">Setujui</button>`;
    }

    container.innerHTML += `
  <div class="card">
    <img src="${book.img}" alt="${book.title}">
    <h3>${book.title}</h3>
    <p><b>${book.author}</b></p>
    <p class="desc">${book.desc}</p>
    <button onclick="pinjam('${book.title}')">Pinjam</button>
  </div>
`;
  });
}

 displayBooks(books, 'bookList');
 displayBooks(terbaru, 'newBooks');
