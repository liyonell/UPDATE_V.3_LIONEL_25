/* =========================================================
   REVEAL ANIMATION
========================================================= */

const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

reveals.forEach(item => revealObserver.observe(item));


/* =========================================================
   NAVIGATION ACTIVE STATE
========================================================= */

const sections = [
  ...document.querySelectorAll("main section[id]")
];

const navLinks = [
  ...document.querySelectorAll(".nav-link")
];

function updateNav() {

  const point =
    window.scrollY +
    window.innerHeight * 0.35;

  let current = sections[0]?.id;

  sections.forEach(section => {
    if (point >= section.offsetTop) {
      current = section.id;
    }
  });

  navLinks.forEach(link => {

    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`
    );

  });

}

window.addEventListener(
  "scroll",
  updateNav,
  {
    passive: true
  }
);

updateNav();


/* =========================================================
   PORTRAIT TILT
========================================================= */

const portrait =
  document.querySelector(".portrait-card");

if (
  portrait &&
  matchMedia("(pointer:fine)").matches
) {

  portrait.addEventListener(
    "pointermove",
    e => {

      const r =
        portrait.getBoundingClientRect();

      const x =
        (e.clientX - r.left) / r.width - 0.5;

      const y =
        (e.clientY - r.top) / r.height - 0.5;

      portrait.style.transform =
        `perspective(900px)
         rotateX(${y * -4}deg)
         rotateY(${x * 5}deg)`;

    }
  );

  portrait.addEventListener(
    "pointerleave",
    () => {
      portrait.style.transform = "";
    }
  );

}


/* =========================================================
   LIGHTBOX
========================================================= */

const lightbox =
  document.getElementById("lightbox");

const lightboxImage =
  document.getElementById("lightbox-image");

const lightboxVideo =
  document.getElementById("lightbox-video");

const lightboxCaption =
  document.getElementById("lightbox-caption");


function openPreview(element) {

  const src =
    element.dataset.lightbox;

  if (!src) return;

  lightboxImage.src = src;

  lightboxCaption.textContent =
    element.querySelector("h3")?.textContent ||
    (
      document.documentElement.lang === "en"
        ? "Image preview"
        : "Pratinjau gambar"
    );

  const video =
    element.dataset.video;

  lightboxVideo.hidden = !video;

  lightboxVideo.href =
    video || "#";

  lightbox.classList.add("open");

  lightbox.setAttribute(
    "aria-hidden",
    "false"
  );

  document.body.classList.add(
    "modal-open"
  );

}


function closePreview() {

  lightbox.classList.remove("open");

  lightbox.setAttribute(
    "aria-hidden",
    "true"
  );

  document.body.classList.remove(
    "modal-open"
  );

  lightboxImage.src = "";

}


document
  .querySelectorAll("[data-lightbox]")
  .forEach(element => {

    element.addEventListener(
      "click",
      () => openPreview(element)
    );

    if (
      element.getAttribute("role") === "button"
    ) {

      element.addEventListener(
        "keydown",
        e => {

          if (
            e.key === "Enter" ||
            e.key === " "
          ) {

            e.preventDefault();

            openPreview(element);

          }

        }
      );

    }

  });


document
  .querySelectorAll("[data-close-lightbox]")
  .forEach(el =>
    el.addEventListener(
      "click",
      closePreview
    )
  );


document.addEventListener(
  "keydown",
  e => {

    if (e.key === "Escape") {
      closePreview();
    }

  }
);


/* =========================================================
   THEME TOGGLE
========================================================= */

const toggle =
  document.getElementById("themeToggle");

if (
  localStorage.getItem("theme") === "light"
) {

  document.body.classList.add(
    "light-mode"
  );

  toggle.textContent = "🌙";

}


toggle.addEventListener(
  "click",
  () => {

    document.body.classList.toggle(
      "light-mode"
    );

    const light =
      document.body.classList.contains(
        "light-mode"
      );

    toggle.textContent =
      light ? "🌙" : "☀️";

    localStorage.setItem(
      "theme",
      light ? "light" : "dark"
    );

  }
);


/* =========================================================
   LANGUAGE SWITCHER
   Tidak perlu data-id / data-en satu-satu.
========================================================= */


/*
  Semua teks asli halaman disimpan dulu.
  Jadi ketika pindah ID -> EN -> ID,
  teks bisa dikembalikan lagi.
*/

const originalTextNodes = [];

function saveTextNodes(element) {

  element.childNodes.forEach(node => {

    if (node.nodeType === Node.TEXT_NODE) {

      const text =
        node.textContent;

      if (text.trim()) {

        originalTextNodes.push({
          node: node,
          text: text
        });

      }

    } else if (
      node.nodeType === Node.ELEMENT_NODE
    ) {

      saveTextNodes(node);

    }

  });

}

saveTextNodes(document.body);


/* =========================================================
   TRANSLATION DICTIONARY
========================================================= */

const translations = {

  /* HEADER */

  "Open to creative projects": {
    id: "Terbuka untuk proyek kreatif",
    en: "Open to creative projects"
  },


  /* HERO */

  "PENCIPTA KREATIF · PENCERITA VISUAL": {
    id: "PENCIPTA KREATIF · PENCERITA VISUAL",
    en: "CREATIVE CREATOR · VISUAL STORYTELLER"
  },

  "Saya Lionel Arsyavino Aldizwa, pelajar SMK jurusan Rekayasa Perangkat Lunak yang tertarik pada videografi, editing, desain, dan storytelling visual.": {
    id: "Saya Lionel Arsyavino Aldizwa, pelajar SMK jurusan Rekayasa Perangkat Lunak yang tertarik pada videografi, editing, desain, dan storytelling visual.",
    en: "I'm Lionel Arsyavino Aldizwa, a vocational high school student majoring in Software Engineering, interested in videography, editing, design, and visual storytelling."
  },

  "Explore projects": {
    id: "Jelajahi proyek",
    en: "Explore projects"
  },

  "Contact me": {
    id: "Hubungi saya",
    en: "Contact me"
  },

  "Download CV ↓": {
    id: "Unduh CV ↓",
    en: "Download CV ↓"
  },

  "PORTFOLIO": {
    id: "PORTOFOLIO",
    en: "PORTFOLIO"
  },

  "BERBASIS DI": {
    id: "BERBASIS DI",
    en: "BASED IN"
  },

  "Indonesia": {
    id: "Indonesia",
    en: "Indonesia"
  },

  "FOKUS": {
    id: "FOKUS",
    en: "FOCUS"
  },

  "Visual + Teknologi": {
    id: "Visual + Teknologi",
    en: "Visual + Technology"
  },


  /* ABOUT */

  "TENTANG KU": {
    id: "TENTANG KU",
    en: "ABOUT ME"
  },

  "Pikiran kreatif,": {
    id: "Pikiran kreatif,",
    en: "Creative mind,"
  },

  "rasa ingin tahu teknis.": {
    id: "rasa ingin tahu teknis.",
    en: "technical curiosity."
  },

  "Pelajar SMK Krian 1 jurusan Rekayasa Perangkat Lunak (RPL) yang memiliki ketertarikan kuat pada videografi, editing, desain, dan storytelling visual. Terbiasa mengembangkan ide menjadi konten yang komunikatif dan menarik.": {
    id: "Pelajar SMK Krian 1 jurusan Rekayasa Perangkat Lunak (RPL) yang memiliki ketertarikan kuat pada videografi, editing, desain, dan storytelling visual. Terbiasa mengembangkan ide menjadi konten yang komunikatif dan menarik.",
    en: "A vocational high school student at SMK Krian 1 majoring in Software Engineering (RPL), with a strong interest in videography, editing, design, and visual storytelling. Used to developing ideas into communicative and engaging content."
  },

  "Saya ingin terus menggabungkan kreativitas dan teknologi untuk menghasilkan karya yang mudah dipahami, punya karakter, dan berkesan.": {
    id: "Saya ingin terus menggabungkan kreativitas dan teknologi untuk menghasilkan karya yang mudah dipahami, punya karakter, dan berkesan.",
    en: "I want to keep combining creativity and technology to create work that is easy to understand, has character, and leaves an impression."
  },

  "Pendidikan": {
    id: "Pendidikan",
    en: "Education"
  },

  "SMK · RPL": {
    id: "SMK · RPL",
    en: "Vocational School · Software Engineering"
  },

  "Peran": {
    id: "Peran",
    en: "Role"
  },

  "Pelajar / Kreatif": {
    id: "Pelajar / Kreatif",
    en: "Student / Creative"
  },

  "Minat": {
    id: "Minat",
    en: "Interests"
  },

  "Video · Desain · Web": {
    id: "Video · Desain · Web",
    en: "Video · Design · Web"
  },

  "Bahasa": {
    id: "Bahasa",
    en: "Language"
  },

  "Indonesia · Inggris": {
    id: "Indonesia · Inggris",
    en: "Indonesian · English"
  },

  "SKIL": {
    id: "SKIL",
    en: "SKILLS"
  },


  /* PROJECTS */

  "PROYEK TERPILIH": {
    id: "PROYEK TERPILIH",
    en: "SELECTED PROJECTS"
  },

  "Hal-hal yang pernah saya": {
    id: "Hal-hal yang pernah saya",
    en: "Things I have"
  },

  "kerjakan.": {
    id: "kerjakan.",
    en: "worked on."
  },

  "HARI OZON": {
    id: "HARI OZON",
    en: "OZONE DAY"
  },

  "Konsep · Cuplikan · Editing · Warna": {
    id: "Konsep · Cuplikan · Editing · Warna",
    en: "Concept · Footage · Editing · Color"
  },

  "PRODUKSI VIDEO": {
    id: "PRODUKSI VIDEO",
    en: "VIDEO PRODUCTION"
  },

  "Hari Ozon": {
    id: "Hari Ozon",
    en: "Ozone Day"
  },

  "Eksperimen video pendek dengan split-screen, footage kegiatan, foto, dan color grading.": {
    id: "Eksperimen video pendek dengan split-screen, footage kegiatan, foto, dan color grading.",
    en: "Short video experiment using split-screen, activity footage, photos, and color grading."
  },

  "DESAIN GRAFIS": {
    id: "DESAIN GRAFIS",
    en: "GRAPHIC DESIGN"
  },

  "Keripik Tempe": {
    id: "Keripik Tempe",
    en: "Tempe Chips"
  },

  "Eksplorasi desain standing pouch dengan visual yang cerah, modern, dan playful.": {
    id: "Eksplorasi desain standing pouch dengan visual yang cerah, modern, dan playful.",
    en: "Standing pouch design exploration with bright, modern, and playful visuals."
  },

  "MEREK": {
    id: "MEREK",
    en: "BRAND"
  },

  "LOGO BARA API": {
    id: "LOGO BARA API",
    en: "BARA API LOGO"
  },

  "Logo produk arang berkualitas tinggi untuk orang menengah keatas": {
    id: "Logo produk arang berkualitas tinggi untuk orang menengah keatas",
    en: "High-quality charcoal product logo for the upper-middle market"
  },

  "Projek ketahanan pangan": {
    id: "Projek ketahanan pangan",
    en: "Food security project"
  },

  "Ketahanan pangan": {
    id: "Ketahanan pangan",
    en: "Food Security"
  },

  "Menanam sayur kangkung sebagai projek ketahanan pangan": {
    id: "Menanam sayur kangkung sebagai projek ketahanan pangan",
    en: "Growing water spinach as a food security project"
  },


  /* ACHIEVEMENTS */

  "PRESTASI & SERTIFIKAT": {
    id: "PRESTASI & SERTIFIKAT",
    en: "ACHIEVEMENTS & CERTIFICATES"
  },

  "Prestasi": {
    id: "Prestasi",
    en: "Achievements"
  },

  "di sepanjang sejarah.": {
    id: "di sepanjang sejarah.",
    en: "along the journey."
  },

  "PRESTASI · KLIK UNTUK MELIHAT": {
    id: "PRESTASI · KLIK UNTUK MELIHAT",
    en: "ACHIEVEMENT · CLICK TO VIEW"
  },

  "Juara 1 Kompetisi Video / Konten": {
    id: "Juara 1 Kompetisi Video / Konten",
    en: "1st Place in Video / Content Competition"
  },

  "Penghargaan karya video pada kegiatan sekolah.": {
    id: "Penghargaan karya video pada kegiatan sekolah.",
    en: "Award for a video project at a school event."
  },

  "Video MPLS — 10K+ Views": {
    id: "Video MPLS — 10K+ Views",
    en: "MPLS Video — 10K+ Views"
  },

  "Karya video perkenalan yang mendapatkan lebih dari 10.000 views.": {
    id: "Karya video perkenalan yang mendapatkan lebih dari 10.000 views.",
    en: "An introduction video that received more than 10,000 views."
  },

  "SERTIFIKAT KU": {
    id: "SERTIFIKAT KU",
    en: "MY CERTIFICATES"
  },

  "Sertifikat": {
    id: "Sertifikat",
    en: "Certificates"
  },

  "& Penghargaan.": {
    id: "& Penghargaan.",
    en: "& Recognition."
  },

  "Sertifikat 1": {
    id: "Sertifikat 1",
    en: "Certificate 1"
  },

  "Sertifikat HTML": {
    id: "Sertifikat HTML",
    en: "HTML Certificate"
  },

  "Sertifikat 2": {
    id: "Sertifikat 2",
    en: "Certificate 2"
  },

  "Sertifikat CSS": {
    id: "Sertifikat CSS",
    en: "CSS Certificate"
  },

  "Sertifikat 3": {
    id: "Sertifikat 3",
    en: "Certificate 3"
  },

  "Sertifikat js": {
    id: "Sertifikat js",
    en: "JavaScript Certificate"
  },

  "Lihat sertifikat ↗": {
    id: "Lihat sertifikat ↗",
    en: "View certificate ↗"
  },


  /* NAVIGATION */

  "Home": {
    id: "Beranda",
    en: "Home"
  },

  "About": {
    id: "Tentang",
    en: "About"
  },

  "Work": {
    id: "Proyek",
    en: "Work"
  },

  "Certificates": {
    id: "Sertifikat",
    en: "Certificates"
  },

  "Contact": {
    id: "Kontak",
    en: "Contact"
  },


  /* CONTACT */

  "04 · KONTAK": {
    id: "04 · KONTAK",
    en: "04 · CONTACT"
  },

  "Mari kita ciptakan": {
    id: "Mari kita ciptakan",
    en: "Let's create"
  },

  "sesuatu yang bermakna.": {
    id: "sesuatu yang bermakna.",
    en: "something meaningful."
  },


  /* LIGHTBOX */

  "Preview": {
    id: "Pratinjau",
    en: "Preview"
  },

  "Lihat video ↗": {
    id: "Lihat video ↗",
    en: "View video ↗"
  }

};


/* =========================================================
   HERO TITLE
========================================================= */

const heroTitle =
  document.getElementById("heroTitle");


/*
  Karena judul hero memiliki <br> dan <span>,
  bagian ini dibuat khusus supaya desainnya
  tidak rusak saat bahasa diganti.
*/

function updateHeroTitle(language) {

  if (!heroTitle) return;

  if (language === "en") {

    heroTitle.innerHTML =
      `Turning ideas<br>into <span>visual stories.</span>`;

  } else {

    heroTitle.innerHTML =
      `Mengubah ide<br>menjadi <span>cerita visual.</span>`;

  }

}


/* =========================================================
   NORMAL TEXT TRANSLATION
========================================================= */

function normalizeText(text) {

  return text
    .replace(/\s+/g, " ")
    .trim();

}


function translatePage(language) {

  /*
    Ubah semua text node berdasarkan
    teks asli yang sudah disimpan.
  */

  originalTextNodes.forEach(item => {

    const original =
      normalizeText(item.text);

    const translation =
      translations[original];

    if (!translation) return;

    /*
      Pertahankan spasi/newline asli
      supaya layout HTML tidak berubah.
    */

    const translated =
      translation[language];

    if (!translated) return;

    /*
      Kalau teks asli punya whitespace
      di awal/akhir, pertahankan.
    */

    const leading =
      item.text.match(/^\s*/)?.[0] || "";

    const trailing =
      item.text.match(/\s*$/)?.[0] || "";

    item.node.textContent =
      leading +
      translated +
      trailing;

  });


  /* HERO */
  updateHeroTitle(language);


  /* HTML LANG */
  document.documentElement.lang =
    language;


  /* TITLE */
  document.title =
    language === "en"
      ? "Lionel Arsyavino — Portfolio"
      : "Lionel Arsyavino — Portfolio";


  /* META DESCRIPTION */

  const metaDescription =
    document.querySelector(
      'meta[name="description"]'
    );

  if (metaDescription) {

    metaDescription.setAttribute(
      "content",
      language === "en"
        ? "Portfolio Lionel Arsyavino Aldizwa — CREATIVE CREATOR & VISUAL STORYTELLER"
        : "Portfolio Lionel Arsyavino Aldizwa — PENCIPTA KREATIF & PENCERITA VISUAL"
    );

  }


  /* =====================================================
     ACCESSIBILITY TEXT
  ===================================================== */

  const ariaTranslations = {

    "Perbesar gambar proyek": {
      id: "Perbesar gambar proyek",
      en: "Enlarge project image"
    },

    "Lihat dokumentasi Juara 1 Kompetisi Video": {
      id: "Lihat dokumentasi Juara 1 Kompetisi Video",
      en: "View documentation of 1st Place Video Competition"
    },

    "Lihat dokumentasi Video MPLS": {
      id: "Lihat dokumentasi Video MPLS",
      en: "View MPLS Video documentation"
    },

    "Pratinjau gambar": {
      id: "Pratinjau gambar",
      en: "Image preview"
    },

    "Tutup": {
      id: "Tutup",
      en: "Close"
    },

    "Foto Lionel": {
      id: "Foto Lionel",
      en: "Lionel's photo"
    }

  };


  document
    .querySelectorAll("[aria-label]")
    .forEach(element => {

      const current =
        element.getAttribute("aria-label");

      const translation =
        ariaTranslations[current];

      if (translation) {

        element.setAttribute(
          "aria-label",
          translation[language]
        );

      }

    });


  /* ALT FOTO */

  const profilePhoto =
    document.querySelector(
      ".profile-photo"
    );

  if (profilePhoto) {

    profilePhoto.alt =
      language === "en"
        ? "Lionel's photo"
        : "Foto Lionel";

  }


  /* LIGHTBOX ALT */

  if (lightboxImage) {

    lightboxImage.alt =
      language === "en"
        ? "Image preview"
        : "Pratinjau gambar";

  }


  /* LIGHTBOX DIALOG */

  const lightboxPanel =
    document.querySelector(
      ".lightbox-panel"
    );

  if (lightboxPanel) {

    lightboxPanel.setAttribute(
      "aria-label",
      language === "en"
        ? "Image preview"
        : "Pratinjau gambar"
    );

  }


  /* =====================================================
     LANGUAGE BUTTON STATE
  ===================================================== */

  const langID =
    document.getElementById("langID");

  const langEN =
    document.getElementById("langEN");

  if (langID && langEN) {

    langID.classList.toggle(
      "active",
      language === "id"
    );

    langEN.classList.toggle(
      "active",
      language === "en"
    );

  }


  /* =====================================================
     SAVE LANGUAGE
  ===================================================== */

  localStorage.setItem(
    "language",
    language
  );

}


/* =========================================================
   LANGUAGE BUTTONS
========================================================= */

const langID =
  document.getElementById("langID");

const langEN =
  document.getElementById("langEN");


if (langID) {

  langID.addEventListener(
    "click",
    () => {

      translatePage("id");

    }
  );

}


if (langEN) {

  langEN.addEventListener(
    "click",
    () => {

      translatePage("en");

    }
  );

}


/* =========================================================
   DEFAULT LANGUAGE
========================================================= */

/*
  Kalau sebelumnya user sudah memilih bahasa,
  pilihan tersebut disimpan.

  Kalau belum pernah memilih,
  default mengikuti tombol yang aktif:
  EN.
*/

const savedLanguage =
  localStorage.getItem("language");

translatePage(
  savedLanguage === "id"
    ? "id"
    : "en"
);