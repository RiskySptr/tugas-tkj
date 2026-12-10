// Mengambil semua halaman
const pages = document.querySelectorAll(".page");

// Mengambil semua link navigasi
const navLinks = document.querySelectorAll(
  '.navbar nav a, .footer a, a[href^="#"]'
);

// Fungsi untuk menampilkan halaman
function showPage() {
  let currentPage = window.location.hash;

  // Jika belum ada halaman yang dipilih, tampilkan beranda
  if (!currentPage) {
    currentPage = "#beranda";
  }

  // Sembunyikan semua halaman
  pages.forEach((page) => {
    page.classList.remove("active");
  });

  // Tampilkan halaman yang dipilih
  const selectedPage = document.querySelector(currentPage);

  if (selectedPage && selectedPage.classList.contains("page")) {
    selectedPage.classList.add("active");
  } else {
    document.querySelector("#beranda").classList.add("active");
  }

  // Tutup menu setelah memilih halaman
  navigation.classList.remove("open");
}

// Navigasi ketika link diklik
window.addEventListener("hashchange", showPage);

// Jalankan saat website pertama kali dibuka
showPage();


// MENU MOBILE
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function () {
  navigation.classList.toggle("open");
});