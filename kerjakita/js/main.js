const jobs = [
  {
    id: 1,
    title: "Operator Produksi",
    company: "PT Maju Bersama",
    location: "Bekasi",
    salary: "Rp4.500.000 - Rp5.500.000",
    category: "Pabrik",
    description: "Bertanggung jawab menjalankan proses produksi dan menjaga kualitas produk.",
    requirement: "Pendidikan SMA/SMK, disiplin dan siap bekerja dalam tim."
  },
  {
    id: 2,
    title: "Pekerja Perkebunan",
    company: "PT Sawit Makmur",
    location: "Medan",
    salary: "Rp3.500.000 - Rp4.500.000",
    category: "Perkebunan",
    description: "Melakukan pemeliharaan dan perawatan area perkebunan.",
    requirement: "Sehat jasmani dan mampu bekerja di lapangan."
  },
  {
    id: 3,
    title: "Staff Administrasi",
    company: "PT Digital Nusantara",
    location: "Jakarta",
    salary: "Rp5.000.000 - Rp6.000.000",
    category: "Administrasi",
    description: "Mengelola dokumen dan data administrasi perusahaan.",
    requirement: "Pendidikan minimal SMA/SMK dan mampu menggunakan komputer."
  },
  {
    id: 4,
    title: "Web Developer",
    company: "PT Teknologi Indonesia",
    location: "Bandung",
    salary: "Rp6.000.000 - Rp8.000.000",
    category: "Teknologi",
    description: "Mengembangkan dan memelihara aplikasi website.",
    requirement: "Memahami HTML, CSS dan JavaScript."
  }
];

const jobList = document.getElementById("jobList");
const searchInput = document.getElementById("searchInput");
const locationFilter = document.getElementById("locationFilter");
const categoryFilter = document.getElementById("categoryFilter");

let savedJobs = [];

function tampilkanLowongan(data) {
  jobList.innerHTML = "";

  if (data.length === 0) {
    jobList.innerHTML = "<p>Lowongan tidak ditemukan.</p>";
    return;
  }

  data.forEach(job => {
    const card = document.createElement("article");
    card.className = "job-card";

    card.innerHTML = `
      <span class="category">${job.category}</span>
      <h3>${job.title}</h3>
      <p class="job-company">${job.company}</p>
      <p class="job-location">📍 ${job.location}</p>
      <p class="salary">${job.salary}</p>
      <div class="job-actions">
        <button class="detail-btn"
          onclick="lihatDetail(${job.id})">
          Detail
        </button>
        <button class="save-btn"
          onclick="simpanLowongan(${job.id})">
          ${savedJobs.includes(job.id) ? "♥" : "♡"}
        </button>
      </div>
    `;

    jobList.appendChild(card);
  });
}

function cariLowongan() {
  const keyword = searchInput.value.toLowerCase();
  const lokasi = locationFilter.value;
  const kategori = categoryFilter.value;

  const hasil = jobs.filter(job => {
    return (
      job.title.toLowerCase().includes(keyword) &&
      (lokasi === "" || job.location === lokasi) &&
      (kategori === "" || job.category === kategori)
    );
  });

  tampilkanLowongan(hasil);
}

function lihatDetail(id) {
  const job = jobs.find(item => item.id === id);

  document.getElementById("jobDetail").innerHTML = `
    <h2>${job.title}</h2>
    <p>${job.company}</p>
    <p>📍 ${job.location}</p>
    <h3>${job.salary}</h3>
    <br>
    <h3>Deskripsi pekerjaan</h3>
    <p>${job.description}</p>
    <br>
    <h3>Persyaratan</h3>
    <p>${job.requirement}</p>
    <button class="apply-btn"
      onclick="lamarPekerjaan(${job.id})">
      Lamar Sekarang
    </button>
  `;

  document.getElementById("jobModal").classList.remove("hidden");
}

function simpanLowongan(id) {
  if (savedJobs.includes(id)) {
    savedJobs = savedJobs.filter(item => item !== id);
  } else {
    savedJobs.push(id);
  }

  cariLowongan();
}

function lamarPekerjaan(id) {
  const job = jobs.find(item => item.id === id);
  alert("Fitur formulir lamaran untuk " + job.title + " segera hadir.");
}

document.getElementById("searchButton")
  .addEventListener("click", cariLowongan);

searchInput.addEventListener("input", cariLowongan);
locationFilter.addEventListener("change", cariLowongan);
categoryFilter.addEventListener("change", cariLowongan);

document.getElementById("closeModal")
  .addEventListener("click", () => {
    document.getElementById("jobModal")
      .classList.add("hidden");
  });

document.getElementById("jobModal")
  .addEventListener("click", event => {
    if (event.target.id === "jobModal") {
      event.currentTarget.classList.add("hidden");
    }
  });

tampilkanLowongan(jobs);
