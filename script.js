/* =============================================
   HEALTHY LIFE FOR STUDENTS - script.js
   File JavaScript untuk semua fitur interaktif dan animasi.

   Daftar fitur:
   1.  Kumpulan Tips Kesehatan (data)
   2.  Modal / Popup Tips Acak
   3.  Navigasi: Hamburger Menu & Smooth Scroll
   4.  Header: Shrink saat di-scroll
   5.  Highlight menu aktif saat scroll
   6.  Tab Makanan
   7.  Scroll Reveal Animation
   8.  Counter Animasi (angka naik)
   9.  Particle / Bintang di Hero
   10. Efek 3D Tilt pada Kartu
   11. Efek Typing Teks di Hero
   12. Animasi Progress Bar
   13. Tombol Scroll to Top
   14. Ripple Effect pada Tombol
   15. Animasi Stagger kartu saat masuk layar
   ============================================= */


/* =============================================
   1. DATA TIPS KESEHATAN ACAK
   Kumpulan tips yang akan tampil secara random
   di popup saat tombol "Tips Sehat Hari Ini" diklik
   ============================================= */
const healthTips = [
  { icon: "💧", text: "Minum segelas air putih setiap kali bangun tidur! Tubuhmu kehilangan cairan saat tidur, jadi rehidrasi di pagi hari membuat otakmu lebih segar dan fokus." },
  { icon: "🌅", text: "Bangun 30 menit lebih awal untuk peregangan ringan. 5 menit stretching di pagi hari meningkatkan aliran darah dan membuatmu lebih berenergi sepanjang hari." },
  { icon: "🥦", text: "Ganti cemilan gorengan dengan buah atau kacang-kacangan. Satu genggam kacang almond sudah cukup untuk menambah energi dan nutrisi otakmu!" },
  { icon: "📵", text: "Simpan HP 1 jam sebelum tidur! Cahaya biru dari layar menghambat produksi melatonin—hormon yang butuh kamu untuk tidur nyenyak." },
  { icon: "🚶", text: "Berjalan kaki 10 menit setelah makan siang. Kebiasaan kecil ini membantu pencernaan, menurunkan gula darah, dan meningkatkan konsentrasi di siang hari." },
  { icon: "🧠", text: "Belajar dengan metode Pomodoro: 25 menit fokus, 5 menit istirahat. Otak lebih mudah menyerap informasi dengan sesi belajar yang terfokus dan teratur." },
  { icon: "😊", text: "Tertawa adalah obat terbaik! Tonton video lucu atau berbincang dengan teman selama 5 menit untuk mengurangi hormon stres kortisol dalam tubuhmu." },
  { icon: "🌿", text: "Letakkan tanaman hijau kecil di meja belajarmu. Tanaman terbukti mengurangi stres, meningkatkan kreativitas, dan membuat udara di sekitarmu lebih bersih." },
  { icon: "🎵", text: "Dengarkan musik instrumental saat belajar. Musik tanpa lirik (seperti lo-fi atau musik klasik) membantu otak berkonsentrasi lebih lama tanpa terdistraksi." },
  { icon: "👁️", text: "Ingat aturan 20-20-20! Setiap 20 menit menatap layar, lihat objek sejauh 6 meter selama 20 detik. Matamu akan berterima kasih padamu." },
  { icon: "🥗", text: "Tambahkan minimal 1 porsi sayuran berwarna dalam setiap makanan utamamu. Semakin berwarna piringmu, semakin beragam nutrisi yang masuk ke tubuhmu!" },
  { icon: "💤", text: "Tidur dan bangun di jam yang sama setiap hari—bahkan di akhir pekan. Konsistensi jadwal tidur memperbaiki kualitas istirahat dan membuatmu lebih produktif." },
  { icon: "🧘", text: "Coba latihan napas 4-7-8: hirup 4 detik, tahan 7 detik, hembuskan 8 detik. Lakukan 3 kali untuk menenangkan pikiran yang cemas sebelum ujian." },
  { icon: "🤝", text: "Jangan simpan masalah sendiri! Berbicara dengan teman, guru, atau orang tua tentang perasaanmu adalah tanda keberanian, bukan kelemahan." },
  { icon: "☀️", text: "Dapatkan sinar matahari pagi selama 10-15 menit. Sinar UV pagi membantu produksi vitamin D, meningkatkan mood, dan mengatur jam biologis tidurmu." },
  { icon: "📓", text: "Sebelum tidur, tulis 3 hal yang kamu syukuri hari ini. Praktik gratitude terbukti secara ilmiah meningkatkan kebahagiaan dan kualitas tidur." },
  { icon: "💪", text: "Lakukan 10 push-up saat kamu mulai merasa mengantuk saat belajar. Gerakan fisik singkat ini meningkatkan denyut jantung dan mengembalikan fokusmu!" },
  { icon: "🍌", text: "Makan pisang 30 menit sebelum ujian atau presentasi. Pisang kaya kalium dan glukosa alami yang memberikan energi stabil dan mengurangi rasa gugup." }
];

// Menyimpan indeks tips yang sedang ditampilkan
let currentTipIndex = 0;


/* =============================================
   2. MODAL / POPUP TIPS ACAK
   ============================================= */

// Ambil elemen-elemen modal dari HTML
const tipsModal    = document.getElementById("tipsModal");
const modalContent = document.getElementById("modalContent");
const modalIcon    = document.getElementById("modalIcon");
const closeModal   = document.getElementById("closeModal");
const nextTipBtn   = document.getElementById("nextTipBtn");

/**
 * Fungsi untuk menampilkan tips secara acak
 * Mengambil tips dari array healthTips dan menampilkan di modal
 */
function showRandomTip() {
  // Pilih indeks acak yang berbeda dari yang sebelumnya
  let newIndex;
  do {
    newIndex = Math.floor(Math.random() * healthTips.length);
  } while (newIndex === currentTipIndex && healthTips.length > 1);

  currentTipIndex = newIndex;
  const tip = healthTips[currentTipIndex];

  // Update isi modal
  modalIcon.textContent    = tip.icon;
  modalContent.textContent = tip.text;

  // Animasi ikon saat ganti tips
  modalIcon.style.animation = "none";
  setTimeout(() => {
    modalIcon.style.animation = "bounceIn 0.5s ease";
  }, 10);

  // Tampilkan modal dengan menambahkan class 'active'
  tipsModal.classList.add("active");
  document.body.style.overflow = "hidden"; // Cegah scroll saat modal terbuka
}

/**
 * Fungsi untuk menutup modal
 */
function closeTipsModal() {
  tipsModal.classList.remove("active");
  document.body.style.overflow = ""; // Kembalikan scroll
}

// Event listener tombol "Tips Sehat Hari Ini" di hero
document.getElementById("randomTipsBtn").addEventListener("click", showRandomTip);

// Event listener tombol di bawah halaman (CTA section)
const randomTipsBtnBottom = document.getElementById("randomTipsBtnBottom");
if (randomTipsBtnBottom) {
  randomTipsBtnBottom.addEventListener("click", showRandomTip);
}

// Tombol tutup modal
closeModal.addEventListener("click", closeTipsModal);

// Tombol "Tips Lainnya"
nextTipBtn.addEventListener("click", showRandomTip);

// Tutup modal saat klik di luar kotak modal
tipsModal.addEventListener("click", function (e) {
  if (e.target === tipsModal) {
    closeTipsModal();
  }
});

// Tutup modal dengan tombol Escape
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && tipsModal.classList.contains("active")) {
    closeTipsModal();
  }
});


/* =============================================
   3. HAMBURGER MENU (Menu Mobile / HP)
   ============================================= */
const hamburgerBtn = document.getElementById("hamburgerBtn");
const navLinks     = document.getElementById("navLinks");

hamburgerBtn.addEventListener("click", function () {
  // Toggle class 'active' pada hamburger untuk animasi ikon
  this.classList.toggle("active");
  // Toggle class 'open' pada nav-links untuk menampilkan menu
  navLinks.classList.toggle("open");
});

// Tutup menu saat salah satu link diklik
navLinks.querySelectorAll(".nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    hamburgerBtn.classList.remove("active");
    navLinks.classList.remove("open");
  });
});


/* =============================================
   4. HEADER SHRINK SAAT SCROLL
   Header akan mengecil saat user scroll ke bawah
   ============================================= */
const header = document.getElementById("header");

window.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});


/* =============================================
   5. HIGHLIGHT MENU AKTIF SAAT SCROLL
   Menandai menu mana yang sedang dilihat user
   ============================================= */
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-link");

/**
 * Fungsi untuk update menu aktif berdasarkan posisi scroll
 */
function updateActiveNav() {
  let currentSection = "";
  const scrollPos = window.scrollY + 120; // Offset header

  sections.forEach(function (section) {
    const sectionTop    = section.offsetTop;
    const sectionHeight = section.offsetHeight;

    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      currentSection = section.getAttribute("id");
    }
  });

  navItems.forEach(function (item) {
    item.classList.remove("active");
    if (item.getAttribute("href") === "#" + currentSection) {
      item.classList.add("active");
    }
  });
}

window.addEventListener("scroll", updateActiveNav);
updateActiveNav(); // Jalankan sekali saat halaman pertama dimuat


/* =============================================
   6. TAB MAKANAN
   Menampilkan konten tab yang dipilih
   ============================================= */
const tabBtns     = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const targetTab = this.getAttribute("data-tab");

    // Hapus class active dari semua tombol tab
    tabBtns.forEach(function (b) { b.classList.remove("active"); });
    // Hapus class active dari semua konten tab
    tabContents.forEach(function (c) { c.classList.remove("active"); });

    // Tambahkan class active ke tombol yang diklik
    this.classList.add("active");
    // Tampilkan konten tab yang sesuai
    document.getElementById("tab-" + targetTab).classList.add("active");

    // Animasi kartu dalam tab yang baru aktif
    const newCards = document.getElementById("tab-" + targetTab).querySelectorAll(".food-card");
    newCards.forEach(function (card, index) {
      card.style.animation = "none";
      setTimeout(function () {
        card.style.animation = "staggerFadeIn 0.4s ease " + (index * 0.07) + "s both";
      }, 10);
    });
  });
});


/* =============================================
   7. SCROLL REVEAL ANIMATION
   Elemen muncul dengan animasi saat masuk ke layar
   Menggunakan Intersection Observer API
   ============================================= */

/**
 * Intersection Observer: mengamati kapan elemen masuk viewport
 */
const revealObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        // Elemen masuk layar: tambahkan class 'revealed'
        entry.target.classList.add("revealed");
        // Hentikan pengamatan setelah animasi selesai
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,   // Animasi dimulai saat 12% elemen terlihat
    rootMargin: "0px 0px -50px 0px" // Animasi dimulai sedikit sebelum elemen masuk penuh
  }
);

/**
 * Tambahkan class 'reveal' pada semua elemen yang ingin dianimasikan
 * saat scroll, lalu daftarkan ke observer
 */
function initScrollReveal() {
  const revealTargets = document.querySelectorAll(
    ".card, .food-card, .benefit-card, .exercise-card, " +
    ".timeline-item, .section-header, .sleep-recommendation, " +
    ".exercise-info, .food-tabs, .sleep-benefits, .sleep-tips, .cta-content"
  );

  revealTargets.forEach(function (el, index) {
    el.classList.add("reveal");
    // Stagger delay berdasarkan urutan elemen dalam parent yang sama
    const siblings = Array.from(el.parentNode.children);
    const sibIndex = siblings.indexOf(el);
    if (siblings.length > 1) {
      el.style.transitionDelay = (sibIndex * 0.08) + "s";
    }
    revealObserver.observe(el);
  });
}

initScrollReveal();


/* =============================================
   8. COUNTER ANIMASI
   Angka di hero section naik dari 0 ke nilai target
   ============================================= */

/**
 * Animasi angka naik dari start ke end dalam durasi tertentu
 * @param {HTMLElement} el - Elemen yang akan dianimasikan
 * @param {number} start - Nilai awal
 * @param {number} end - Nilai akhir
 * @param {number} duration - Durasi animasi (ms)
 * @param {string} suffix - Akhiran teks, mis: "L", " jam"
 */
function animateCounter(el, start, end, duration, suffix) {
  suffix = suffix || "";
  const startTime = performance.now();
  const range = end - start;

  function update(currentTime) {
    const elapsed  = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Easing: ease-out (melambat di akhir)
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(start + range * eased);
    el.textContent = value + suffix;

    if (progress < 1) {
      requestAnimationFrame(update); // Lanjutkan animasi
    }
  }

  requestAnimationFrame(update);
}

// Jalankan counter ketika hero masuk layar
const heroSection = document.getElementById("home");
const statNumbers = document.querySelectorAll(".stat-number");

const counterObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      // Counter: 8 jam tidur, 30 menit olahraga, 2L air
      const targets  = [8, 30, 2];
      const suffixes = ["", "", "L"];

      statNumbers.forEach(function (el, i) {
        animateCounter(el, 0, targets[i], 1800, suffixes[i]);
      });

      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

if (heroSection) counterObserver.observe(heroSection);


/* =============================================
   9. PARTICLE / BINTANG DI HERO SECTION
   Membuat partikel bintang yang bergerak di background hero
   ============================================= */

/**
 * Membuat dan menambahkan partikel ke hero section
 */
function createParticles() {
  const hero = document.querySelector(".hero");
  if (!hero) return;

  const particleCount = 35; // Jumlah partikel

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");

    // Posisi acak
    const x    = Math.random() * 100; // persen horizontal
    const y    = Math.random() * 100; // persen vertikal
    // Ukuran acak (2px - 6px)
    const size = Math.random() * 4 + 2;
    // Durasi animasi acak (4-12 detik)
    const dur  = Math.random() * 8 + 4;
    // Delay acak (0-5 detik)
    const del  = Math.random() * 5;
    // Opacity acak
    const op   = Math.random() * 0.5 + 0.1;

    particle.style.cssText = `
      position: absolute;
      left: ${x}%;
      top: ${y}%;
      width: ${size}px;
      height: ${size}px;
      background: rgba(255,255,255,${op});
      border-radius: 50%;
      animation: particleFloat ${dur}s ${del}s ease-in-out infinite;
      pointer-events: none;
      z-index: 0;
    `;

    hero.appendChild(particle);
  }

  // Tambahkan partikel berbentuk ikon kesehatan
  const emojis = ["🌿", "💧", "⭐", "✨", "🍃", "💫"];
  emojis.forEach(function (emoji, i) {
    const emojiEl = document.createElement("div");
    emojiEl.classList.add("particle-emoji");
    emojiEl.textContent = emoji;

    const x   = Math.random() * 80 + 10;
    const y   = Math.random() * 80 + 10;
    const dur = Math.random() * 6 + 5;
    const del = Math.random() * 3;

    emojiEl.style.cssText = `
      position: absolute;
      left: ${x}%;
      top: ${y}%;
      font-size: ${Math.random() * 10 + 12}px;
      opacity: 0.15;
      animation: emojiFloat ${dur}s ${del}s ease-in-out infinite;
      pointer-events: none;
      z-index: 0;
      user-select: none;
    `;

    hero.appendChild(emojiEl);
  });
}

createParticles();


/* =============================================
   10. EFEK 3D TILT PADA KARTU
   Kartu akan sedikit miring mengikuti gerakan mouse
   ============================================= */

/**
 * Inisialisasi efek tilt 3D pada semua kartu
 */
function initTiltEffect() {
  // Pilih kartu yang ingin diberi efek tilt
  const tiltCards = document.querySelectorAll(".card-tip, .benefit-card, .food-card");

  tiltCards.forEach(function (card) {
    // Saat mouse masuk ke kartu
    card.addEventListener("mousemove", function (e) {
      const rect    = card.getBoundingClientRect();
      const centerX = rect.left + rect.width  / 2;
      const centerY = rect.top  + rect.height / 2;
      // Hitung sudut tilt berdasarkan posisi mouse relatif ke tengah kartu
      const deltaX  = (e.clientX - centerX) / (rect.width  / 2);
      const deltaY  = (e.clientY - centerY) / (rect.height / 2);
      const tiltX   = deltaY * -8;  // Max 8 derajat di sumbu X
      const tiltY   = deltaX *  8;  // Max 8 derajat di sumbu Y

      card.style.transform = `
        translateY(-8px)
        rotateX(${tiltX}deg)
        rotateY(${tiltY}deg)
        scale(1.02)
      `;
      card.style.boxShadow = "0 20px 50px rgba(0,0,0,0.15)";
    });

    // Saat mouse keluar: kembalikan ke posisi normal
    card.addEventListener("mouseleave", function () {
      card.style.transform = "";
      card.style.boxShadow = "";
      card.style.transition = "all 0.5s ease";
    });

    // Saat mouse masuk, kurangi transition agar tilt responsif
    card.addEventListener("mouseenter", function () {
      card.style.transition = "box-shadow 0.2s ease";
    });

    // Perspektif 3D untuk parent elemen
    card.style.transformStyle = "preserve-3d";
  });
}

initTiltEffect();


/* =============================================
   11. EFEK TYPING TEKS DI HERO
   Teks subtitle di hero diketik satu per satu
   ============================================= */

/**
 * Animasi mengetik teks karakter demi karakter
 * @param {HTMLElement} el - Elemen target
 * @param {string[]} texts - Array kalimat yang akan bergantian ditampilkan
 * @param {number} typingSpeed - Kecepatan ketik (ms/karakter)
 * @param {number} pauseDuration - Jeda sebelum teks dihapus (ms)
 */
function initTypingEffect() {
  // Buat elemen cursor berkedip
  const subtitleEl = document.querySelector(".hero-subtitle");
  if (!subtitleEl) return;

  // Kalimat motivasi yang bergantian tampil
  const motivations = [
    "Tubuh sehat adalah pondasi prestasi terbaik.",
    "Mulailah kebiasaan baik hari ini! 🌟",
    "Sehat fisik = otak lebih tajam. 🧠",
    "Investasi terbaik adalah kesehatan dirimu!",
  ];

  let motIndex   = 0;
  let charIndex  = 0;
  let isDeleting = false;
  let isPaused   = false;

  // Buat elemen span untuk teks dinamis dan cursor
  const dynamicSpan = document.createElement("span");
  dynamicSpan.id = "typing-text";
  const cursorSpan = document.createElement("span");
  cursorSpan.id = "typing-cursor";
  cursorSpan.textContent = "|";

  // Simpan konten asli dan ganti dengan teks typing
  subtitleEl.innerHTML = "";
  subtitleEl.appendChild(dynamicSpan);
  subtitleEl.appendChild(cursorSpan);

  function typeLoop() {
    if (isPaused) return;

    const currentText = motivations[motIndex];

    if (!isDeleting) {
      // Mode pengetikan: tambah satu karakter
      charIndex++;
      dynamicSpan.textContent = currentText.slice(0, charIndex);

      if (charIndex === currentText.length) {
        // Selesai mengetik: jeda sebelum hapus
        isPaused = true;
        setTimeout(function () {
          isPaused  = false;
          isDeleting = true;
          typeLoop();
        }, 2200);
        return;
      }
    } else {
      // Mode penghapusan: hapus satu karakter
      charIndex--;
      dynamicSpan.textContent = currentText.slice(0, charIndex);

      if (charIndex === 0) {
        // Selesai dihapus: pindah ke kalimat berikutnya
        isDeleting = false;
        motIndex   = (motIndex + 1) % motivations.length;
      }
    }

    // Tentukan kecepatan: lebih cepat saat hapus, lebih lambat saat ketik
    const speed = isDeleting ? 40 : 70;
    setTimeout(typeLoop, speed);
  }

  // Mulai setelah 1 detik
  setTimeout(typeLoop, 1000);
}

initTypingEffect();


/* =============================================
   12. ANIMASI PROGRESS BAR (Saat scroll ke section olahraga)
   ============================================= */

/**
 * Menggambar progress bar untuk setiap jenis olahraga
 */
function createProgressBars() {
  const exerciseSection = document.getElementById("olahraga");
  if (!exerciseSection) return;

  // Data tingkat kekuatan dan manfaat olahraga (persen)
  const progressData = [
    { name: "Bakar Kalori",    value: 65 },
    { name: "Tingkatkan Mood", value: 90 },
    { name: "Kesehatan Jantung", value: 80 },
    { name: "Kekuatan Otot",  value: 55 },
  ];

  // Buat container progress bar
  const progressContainer = document.createElement("div");
  progressContainer.classList.add("progress-container");
  progressContainer.innerHTML = "<h3 class='progress-title'>💪 Manfaat Rutin Olahraga</h3>";

  progressData.forEach(function (item) {
    const barHTML = `
      <div class="progress-item">
        <div class="progress-label">
          <span>${item.name}</span>
          <span class="progress-percent">0%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" data-value="${item.value}" style="width: 0%"></div>
        </div>
      </div>
    `;
    progressContainer.insertAdjacentHTML("beforeend", barHTML);
  });

  // Sisipkan progress bar di dalam exercise-info
  const exerciseInfo = exerciseSection.querySelector(".exercise-info");
  if (exerciseInfo) {
    exerciseInfo.appendChild(progressContainer);
  }

  // Animasikan progress bar saat masuk layar
  const progressObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const fills   = entry.target.querySelectorAll(".progress-fill");
        const percents = entry.target.querySelectorAll(".progress-percent");

        fills.forEach(function (fill, i) {
          const targetVal = parseInt(fill.getAttribute("data-value"));
          // Delay stagger per bar
          setTimeout(function () {
            fill.style.transition = "width 1.2s cubic-bezier(0.25, 1, 0.5, 1)";
            fill.style.width = targetVal + "%";
            // Update label persentase
            let start = 0;
            const interval = setInterval(function () {
              start += 2;
              percents[i].textContent = start + "%";
              if (start >= targetVal) {
                percents[i].textContent = targetVal + "%";
                clearInterval(interval);
              }
            }, 24);
          }, i * 200);
        });

        progressObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  progressObserver.observe(progressContainer);
}

createProgressBars();


/* =============================================
   13. TOMBOL SCROLL TO TOP
   Muncul saat user scroll jauh ke bawah
   ============================================= */
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", function () {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add("visible");
  } else {
    scrollTopBtn.classList.remove("visible");
  }
});

scrollTopBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


/* =============================================
   14. RIPPLE EFFECT PADA TOMBOL
   Efek gelombang melingkar saat tombol diklik
   ============================================= */

/**
 * Tambahkan ripple effect ke semua tombol .btn
 */
function initRippleEffect() {
  const buttons = document.querySelectorAll(".btn");

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      // Hapus ripple lama (jika ada)
      const existingRipple = btn.querySelector(".ripple-wave");
      if (existingRipple) existingRipple.remove();

      // Buat elemen ripple baru
      const ripple = document.createElement("span");
      ripple.classList.add("ripple-wave");

      // Hitung ukuran ripple (harus cukup besar untuk menutup tombol)
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;

      ripple.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${e.clientX - rect.left - size/2}px;
        top: ${e.clientY - rect.top - size/2}px;
      `;

      btn.appendChild(ripple);

      // Hapus ripple setelah animasi selesai
      setTimeout(function () { ripple.remove(); }, 700);
    });
  });
}

initRippleEffect();


/* =============================================
   15. ANIMASI STAGGER (Kartu masuk berurutan)
   Kartu-kartu dalam grid tampil satu per satu
   ============================================= */

/**
 * Observer untuk animasi stagger kartu saat section terlihat
 */
function initStaggerAnimation() {
  const grids = document.querySelectorAll(".cards-grid, .food-grid, .benefits-grid");

  grids.forEach(function (grid) {
    const gridObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const cards = entry.target.querySelectorAll(".card, .food-card, .benefit-card");
          cards.forEach(function (card, index) {
            card.style.animationDelay = (index * 0.1) + "s";
            card.classList.add("stagger-animate");
          });
          gridObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    gridObserver.observe(grid);
  });
}

initStaggerAnimation();


/* =============================================
   BONUS: ANIMASI WAVE DIVIDER
   Membuat gelombang SVG di antara section
   ============================================= */

/**
 * Membuat wave SVG di atas section-alt
 */
function createWaveDividers() {
  const altSections = document.querySelectorAll(".section-alt");

  altSections.forEach(function (section) {
    const wave = document.createElement("div");
    wave.classList.add("wave-divider");
    wave.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 60" preserveAspectRatio="none">
        <path fill="#ffffff" fill-opacity="1"
          d="M0,32L60,26.7C120,21,240,11,360,16C480,21,600,43,720,48C840,53,960,43,1080,37.3C1200,32,1320,32,1380,32L1440,32L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z">
        </path>
      </svg>`;
    section.insertBefore(wave, section.firstChild);
  });
}

createWaveDividers();


/* =============================================
   BONUS: GLOW EFFECT PADA SECTION HEADER
   Judul section bersinar saat di-hover
   ============================================= */
document.querySelectorAll(".section-title").forEach(function (title) {
  title.addEventListener("mouseenter", function () {
    this.style.textShadow = "0 0 30px rgba(34,197,94,0.4)";
  });
  title.addEventListener("mouseleave", function () {
    this.style.textShadow = "none";
  });
});


/* =============================================
   BONUS: ACTIVE LINK SMOOTH INDICATOR
   Animasi indikator pada nav link aktif
   ============================================= */
function createNavIndicator() {
  const nav = document.querySelector(".nav-links");
  if (!nav || window.innerWidth <= 768) return;

  const indicator = document.createElement("div");
  indicator.id = "nav-indicator";
  indicator.style.cssText = `
    position: absolute;
    bottom: -2px;
    height: 3px;
    background: linear-gradient(90deg, #22c55e, #3b82f6);
    border-radius: 3px;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    pointer-events: none;
  `;
  nav.style.position = "relative";
  nav.appendChild(indicator);

  function moveIndicator(link) {
    const rect    = link.getBoundingClientRect();
    const navRect = nav.getBoundingClientRect();
    indicator.style.left  = (rect.left - navRect.left) + "px";
    indicator.style.width = rect.width + "px";
  }

  navItems.forEach(function (link) {
    link.addEventListener("mouseenter", function () { moveIndicator(this); });
  });
}

createNavIndicator();


/* =============================================
   BONUS: BACKGROUND GLOBAL ICONS
   Ikon-ikon kesehatan kecil di background halaman
   ============================================= */
function createBackgroundIcons() {
  const bgContainer = document.getElementById("bg-icons");
  if (!bgContainer) return;

  // Ikon-ikon bertema kesehatan
  const icons = ["🌿", "💧", "🥗", "🏃", "🧘", "🚲", "🍎", "😴", "🥦", "🚴"];
  const iconCount = 55; // Jumlah ikon lebih banyak agar terasa ramai

  for (let i = 0; i < iconCount; i++) {
    const iconEl = document.createElement("div");
    iconEl.className = "bg-icon";
    
    // Pilih ikon acak
    const iconChar = icons[Math.floor(Math.random() * icons.length)];
    const span = document.createElement("span");
    span.textContent = iconChar;
    
    // Ukuran bervariasi antara 24px - 45px (agak lebih besar agar jelas)
    const size = Math.random() * 21 + 24;
    span.style.fontSize = size + "px";
    
    iconEl.appendChild(span);

    // Posisi acak (X dari 0-100%, Y dari 0-100% dari layar)
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    
    iconEl.style.left = x + "%";
    iconEl.style.top  = y + "%";

    // Kecepatan animasi (12s - 25s) agar gerakan dinamis
    const dur = Math.random() * 13 + 12;
    iconEl.style.setProperty("--icon-dur", dur + "s");

    // Delay awal agar tidak bersamaan
    const del = Math.random() * -30;
    iconEl.style.setProperty("--icon-del", del + "s");
    
    // Opacity dibuat lebih PEKAT (0.35 - 0.55), tapi saat di atas 
    // konten tidak terlalu menutupi karena JS nanti mengaturnya
    const op = Math.random() * 0.20 + 0.35;
    iconEl.style.setProperty("--icon-op", op);

    // Varian animasi (default, B, C, D) dengan gerakan ekstensif
    const r = Math.random();
    if (r < 0.25) iconEl.classList.add("variant-b");
    else if (r < 0.50) iconEl.classList.add("variant-c");
    else if (r < 0.75) iconEl.classList.add("variant-d");

    bgContainer.appendChild(iconEl);
  }

  // --- LOGIKA MENYEMBUNYIKAN IKON DI AWAL DAN AKHIR HALAMAN ---
  // Fungsi dipanggil saat layar digulir
  function adjustBgIconVisibility() {
    const scrollY    = window.scrollY;
    const windowH    = window.innerHeight;
    const documentH  = document.body.offsetHeight;
    
    // Titik batas bawah hero section (misal: 60% dari tinggi layar)
    const heroEndPos = windowH * 0.6;
    // Titik batas atas footer/CTA (misal: 500px dari paling bawah)
    const footerStartPos = documentH - windowH - 500;

    let targetOpacity = 1; // Default: Tampil penuh
    
    if (scrollY < heroEndPos) {
      // Masih di hero section -> Sembunyikan perlahan
      const progress = scrollY / heroEndPos; 
      targetOpacity = progress;
    } else if (scrollY > footerStartPos) {
      // Sudah mendekati footer -> Sembunyikan perlahan
      const maxScroll = documentH - windowH;
      const progress = (maxScroll - scrollY) / 500;
      targetOpacity = Math.max(0, progress);
    }
    
    // Set opacity pada container global
    bgContainer.style.opacity = targetOpacity;
  }

  window.addEventListener("scroll", adjustBgIconVisibility);
  adjustBgIconVisibility(); // Panggil sekali saat load
}

createBackgroundIcons();


/* =============================================
   INISIALISASI AWAL
   Jalankan semua setup saat halaman siap
   ============================================= */
document.addEventListener("DOMContentLoaded", function () {
  // Animasi awal: elemen di viewport langsung tampil
  setTimeout(function () {
    document.querySelectorAll(".reveal").forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add("revealed");
      }
    });
  }, 300);

  console.log("✅ Healthy Life for Students - Website berhasil dimuat!");
  console.log("💡 Tips: Buka DevTools (F12) untuk melihat kode dan belajar membuat website!");
});
