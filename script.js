const CERTIFICATES = {
  axios: {
    title: "AXIOS '26 — Certificate of Excellence (2nd Place in BIG BULL)",
    date: "September 25–26, 2026",
    img: "assets/axios-upright.jpg",
    alt: "Certificate of Excellence awarded to Afitha M of KPR Institute of Engineering & Technology for securing Second Place in BIG BULL at AXIOS '26, PSG College of Technology",
    desc: "Awarded Second Place in 'BIG BULL' during the 3rd edition of AXIOS '26, an Inter-Collegiate Technical Fest organized by the Department of Applied Mathematics and Computational Sciences (Computational Sciences Association) at PSG College of Technology, sponsored by Arcesium and KLA+.",
    link: "assets/axios-upright.jpg"
  },
  matlab: {
    title: "MathWorks Training Services — MATLAB Onramp (100%)",
    date: "December 6, 2026",
    img: "certificates/Screenshot%202026-12-18%20092241.png",
    alt: "MathWorks Training Services Course Completion Certificate for MATLAB Onramp completed 100% by Afitha M",
    desc: "Successfully completed 100% of the 3-hour 35-minute self-paced MATLAB Onramp training course offered by MathWorks Training Services.",
    link: "certificates/gettingstarted_certificate.pdf"
  },
  igen: {
    title: "IGEN GREENDAY 2026 — SDG 13 Climate Action Certificate",
    date: "November 13, 2026",
    img: "certificates/igen%202.jpeg",
    alt: "IGEN GREENDAY 2026 SDG 13 Climate Action Certificate presented to Afitha M",
    desc: "Verified Climate Action under Green Action Projects for a Food Wastage Audit Report, organized by The Institution of Green Engineers (IGEN) in association with IEEE Systems Council and UNESCO Greening Education Partnership. Certificate ID: D26-1A01909BA146AFD061.",
    link: "certificates/igen%202.jpeg"
  },
  ideapitch: {
    title: "IDEA PITCH — Certificate of Participation (ISTE)",
    date: "October 10, 2026",
    img: "certificates/Screenshot%202026-11-12%20130231.png",
    alt: "IDEA PITCH Certificate of Participation for Afitha, Chemical Engineering",
    desc: "Participated in IDEA PITCH organized by the Department of Electronics and Communication Engineering, KPR Institute of Engineering and Technology, in association with the Indian Society for Technical Education (ISTE) Coimbatore. Certificate No: 2026-2027/ECE/ISTE/IP046.",
    link: "certificates/Screenshot%202026-11-12%20130231.png"
  },
  wtw: {
    title: "Project Expo — Biodegradable Plastic from Water Hyacinth",
    date: "September 8, 2026",
    img: "certificates/wtw.jpeg",
    alt: "Project Expo Certificate of Participation for Biodegradable plastic from water hyacinth",
    desc: "Participated in the Project Expo organized by the Department of Science and Humanities at KPR Institute of Engineering and Technology for the project titled 'Biodegradable plastic from water hyacinth'. Certificate No: ANTK4E-CE0000132.",
    link: "certificates/wtw.jpeg"
  },
  nss: {
    title: "NSS Cell — Rural Outreach and Community Empowerment",
    date: "August 19 – September 8, 2026",
    img: "assets/nss-certificate.png",
    alt: "Certificate of Participation awarded to Afitha M (26CH003) for Rural Outreach and Community Empowerment by NSS Cell, KPR Institute of Engineering and Technology",
    desc: "Participated in 'Rural Outreach and Community Empowerment' organised by the National Service Scheme (NSS) Cell as part of the First-Year Orientation Programme at KPR Institute of Engineering and Technology (19.08.2026 to 08.09.2026).",
    link: "certificates/03%20AFITHA%20M%2026CH003.pdf"
  },
  fusion: {
    title: "FUSION 2026 — 24-Hours Hardware Hackathon (T23)",
    date: "December 04–05, 2026",
    img: "assets/fusion-2026-certificate.png",
    alt: "Certificate of Participation awarded to Afitha M (I CH-A) for FUSION 2026 – 24-Hours Hardware Hackathon on Theme 6 – Safety, Security and Disaster Management",
    desc: "Certificate of Participation awarded to Afitha M (I CH-A) for FUSION 2026 – 24-Hours Hardware Hackathon on 'Theme 6 – Safety, Security and Disaster Management', organized by the Department of First Year Engineering, KPR Institute of Engineering and Technology, in association with the Institution's Innovation Council (IIC, Ministry of Education Initiative), held on 04–05 December 2026.",
    link: "certificates/T23%20-%20Afitha%20M.pdf"
  }
};

const REPORTS = {
  npk: {
    tag: "COURSE MINI PROJECT (U25RCSG01) · C PROGRAMMING · DEC 2026",
    title: "Fertilizer NPK Blending Calculator",
    repo: "https://github.com/afitha2810/fertilizer-npk-blending-calculator",
    link: "https://github.com/afitha2810/fertilizer-npk-blending-calculator/blob/main/Fertilizer_NPK_Blending_Calculator_Mini_Project_Report.pdf",
    html: `
      <p><strong>Authors:</strong> Afitha M (26CH003), Dakshata (26CH011), Akshatha (26CH005), Siva Dhanushree (26CH047) &nbsp;|&nbsp; <strong>Dept. of Chemical Engineering, KPRIET</strong></p>
      <p><strong>Overview:</strong> A menu-driven C program that calculates exact weights of urea, diammonium phosphate (DAP), muriate of potash (MOP), and inert filler for any custom N-P-K batch—preventing formulation errors caused by overlooking the 18% nitrogen inside DAP.</p>
      <p><strong>Key Features &amp; Concepts Demonstrated:</strong></p>
      <ul>
        <li><strong>Dual Input Modes:</strong> Accepts target blends as either a standard grade (e.g., <code>10-26-26</code>) or a ratio plus total nutrient percentage (e.g., <code>2:1:1</code> at <code>20%</code>).</li>
        <li><strong>Feasibility, Costing &amp; Bag Planning:</strong> Flags physically impossible recipes, computes cost per batch/kg/bag/nutrient-kg, and estimates finished &amp; raw-material bag counts.</li>
        <li><strong>Persistent Recipe Database:</strong> Stores saved blends in <code>npk_recipes.dat</code> with search, batch scaling, cost ranking, deletion, and text report export.</li>
        <li><strong>Full C Syllabus Coverage:</strong> Pointers, dynamic memory, structs, unions, enums, recursion, and binary file handling (31-page report).</li>
      </ul>
    `
  },
  vigilant: {
    tag: "MULTIDISCIPLINARY 24-HOUR HACKATHON · TEAM VIGILANT · DEC 2026",
    title: "Rescue Probe Kit: Listen, Sense & Screen Air Inside Collapsed Rubble",
    repo: "https://github.com/afitha2810/rescue-probe-kit",
    link: "https://github.com/afitha2810/rescue-probe-kit/blob/main/Team%20VIGILANT%20%E2%80%94%20Rescue%20Probe%20Kit%20Mini%20Project%20Report.pdf",
    html: `
      <p><strong>Team VIGILANT:</strong> Siva Dhanushree (26CH047), Afitha M (26CH003), Ananth K (26EE004), Deepthi (26IT030), Sri Amuthavarshini (26MI049) &nbsp;|&nbsp; <strong>Mentor:</strong> Asst. Prof. J. Sathish (ChE, KPRIET)</p>
      <p><strong>Hackathon Window:</strong> 04–05 December 2026 (24 Hours) &nbsp;|&nbsp; <strong>Estimated Prototype BOM:</strong> &#8377;1,280</p>
      <p><strong>System Architecture (3 Stages):</strong></p>
      <ul>
        <li><strong>Sensor Head:</strong> MQ-7 (CO screening), MQ-135 (air quality changes), DHT11 (temperature &amp; humidity), and MAX9814 AGC microphone (acoustic detection of faint knocks) over a ~1.5 m Cat5 tether with 10 k&Omega;/10 k&Omega; voltage dividers.</li>
        <li><strong>Control Unit:</strong> ESP32 DevKit V1 / ESP32-C3 processing readings and driving onboard LED &amp; buzzer indicators.</li>
        <li><strong>Rescuer UI:</strong> Local Wi-Fi AP &amp; web dashboard displaying a clear three-state verdict: <code>SAFE</code>, <code>CAUTION</code>, or <code>DANGER</code>.</li>
      </ul>
    `
  },
  resqbot: {
    tag: "PRELIMINARY PATENT INVENTION DISCLOSURE · VERSION 1.0 · INDIA",
    title: "RESQBOT: Multi-Modal Intelligent Robotic Search & Rescue Probe",
    repo: "",
    link: "certificates/RESQBOT%20-%20Preliminary%20Patent%20Invention%20Disclosure%20Report.pdf",
    html: `
      <p><strong>Proposed Jurisdiction:</strong> India &nbsp;|&nbsp; <strong>Domains:</strong> Robotics, Automation, AI, Disaster Management, Environmental Monitoring</p>
      <p><strong>Abstract:</strong> RESQBOT is a compact mobile robotic search-and-rescue platform designed to investigate hazardous disaster-affected environments prior to physical entry by rescue personnel.</p>
      <p><strong>Core Objectives:</strong></p>
      <ul>
        <li><strong>Multi-Parameter Environmental Sensing:</strong> Real-time monitoring of carbon monoxide (CO) concentration, air quality, temperature, relative humidity, and ambient noise levels.</li>
        <li><strong>Multi-Modal Survivor Detection:</strong> Combines visual surveillance with thermal sensing and acoustic/audio-based analysis to flag indicators of human presence under poor visibility.</li>
        <li><strong>Location-Associated Risk Alerts:</strong> Processes environmental and survivor signals together over a wireless computer interface for safer preliminary site assessment.</li>
      </ul>
    `
  }
};

const LANG_COLORS = {
  C: "lang-c",
  "C++": "lang-cpp",
  HTML: "lang-html",
  JavaScript: "lang-js"
};

(function initPortfolio() {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");
  const navLinks = document.querySelectorAll(".site-nav a");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const certFilterButtons = document.querySelectorAll(".cert-filter-btn");
  const certCards = document.querySelectorAll(".cert-card");
  const printButtons = [
    document.getElementById("print-resume"),
    document.getElementById("hero-print-btn")
  ];
  const copyLinksBtn = document.getElementById("copy-links-btn");
  const copyStatus = document.getElementById("copy-status");

  // Certificate modal elements
  const certModal = document.getElementById("cert-modal");
  const certModalTitle = document.getElementById("cert-modal-title");
  const certModalDate = document.getElementById("cert-modal-date");
  const certModalImg = document.getElementById("cert-modal-img");
  const certModalDesc = document.getElementById("cert-modal-desc");
  const certModalLink = document.getElementById("cert-modal-link");
  const certModalClose = document.getElementById("cert-modal-close");
  const certModalDone = document.getElementById("cert-modal-done");

  // Report modal elements
  const reportModal = document.getElementById("report-modal");
  const reportModalTag = document.getElementById("report-modal-tag");
  const reportModalTitle = document.getElementById("report-modal-title");
  const reportModalBody = document.getElementById("report-modal-body");
  const reportModalRepo = document.getElementById("report-modal-repo");
  const reportModalLink = document.getElementById("report-modal-link");
  const reportModalClose = document.getElementById("report-modal-close");
  const reportModalDone = document.getElementById("report-modal-done");

  // Theme initialization
  const savedTheme = localStorage.getItem("afitha-portfolio-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  themeToggle?.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", nextTheme);
    localStorage.setItem("afitha-portfolio-theme", nextTheme);
  });

  // Mobile nav menu
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active nav highlight & scroll reveal
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealItems.forEach((el) => revealObserver.observe(el));

    const sections = document.querySelectorAll("main section[id]");
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((a) => {
              a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // Project filtering
  const projectsGrid = document.querySelector(".projects-grid");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter || "all";
      filterButtons.forEach((item) => item.classList.remove("active"));
      btn.classList.add("active");
      projectsGrid?.classList.toggle("is-filtered", selected !== "all");

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const matches = selected === "all" || categories.includes(selected);
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // Certificate filtering
  certFilterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.certFilter || "all";
      certFilterButtons.forEach((item) => item.classList.remove("active"));
      btn.classList.add("active");

      certCards.forEach((card) => {
        const cat = card.dataset.certCat || "";
        const matches = selected === "all" || cat === selected;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // Certificate modal
  function openCertificateModal(certId) {
    const item = CERTIFICATES[certId];
    if (!item || !certModal) return;
    certModalTitle.textContent = item.title;
    certModalDate.textContent = item.date;
    certModalImg.src = item.img;
    certModalImg.alt = item.alt;
    certModalDesc.textContent = item.desc;
    certModalLink.href = item.link;
    certModal.hidden = false;
  }

  function closeCertificateModal() {
    if (certModal) certModal.hidden = true;
  }

  document.querySelectorAll(".cert-card .cert-thumb-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".cert-card");
      if (card?.dataset.certId) openCertificateModal(card.dataset.certId);
    });
  });

  document.querySelectorAll(".cert-jump").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.cert) openCertificateModal(btn.dataset.cert);
    });
  });

  [certModalClose, certModalDone].forEach((btn) => btn?.addEventListener("click", closeCertificateModal));
  certModal?.addEventListener("click", (e) => {
    if (e.target === certModal) closeCertificateModal();
  });

  // Report modal
  function openReportModal(reportId) {
    const item = REPORTS[reportId];
    if (!item || !reportModal) return;
    reportModalTag.textContent = item.tag;
    reportModalTitle.textContent = item.title;
    reportModalBody.innerHTML = item.html;
    reportModalLink.href = item.link;
    if (item.repo && reportModalRepo) {
      reportModalRepo.href = item.repo;
      reportModalRepo.hidden = false;
    } else if (reportModalRepo) {
      reportModalRepo.hidden = true;
    }
    reportModal.hidden = false;
  }

  function closeReportModal() {
    if (reportModal) reportModal.hidden = true;
  }

  document.querySelectorAll(".report-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.report) openReportModal(btn.dataset.report);
    });
  });

  [reportModalClose, reportModalDone].forEach((btn) => btn?.addEventListener("click", closeReportModal));
  reportModal?.addEventListener("click", (e) => {
    if (e.target === reportModal) closeReportModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCertificateModal();
      closeReportModal();
    }
  });

  // Print & copy links
  printButtons.forEach((btn) => btn?.addEventListener("click", () => window.print()));

  copyLinksBtn?.addEventListener("click", async () => {
    const text =
      "Afitha M | Portfolio: https://afitha2810.github.io | LinkedIn: https://www.linkedin.com/in/afitha-m-85608039a/ | GitHub: https://github.com/afitha2810";
    try {
      await navigator.clipboard.writeText(text);
      if (copyStatus) copyStatus.textContent = "Copied portfolio, LinkedIn & GitHub links!";
    } catch {
      if (copyStatus) copyStatus.textContent = text;
    }
  });

  // Live GitHub sync (progressive enhancement; static fallback already rendered)
  async function syncGitHubRepos() {
    try {
      const res = await fetch("https://api.github.com/users/afitha2810/repos?per_page=100&sort=updated");
      if (!res.ok) return;
      const repos = await res.json();
      if (!Array.isArray(repos) || repos.length === 0) return;

      const repoCount = repos.length;
      const inlineCount = document.getElementById("gh-repo-count-inline");
      const kpiRepos = document.getElementById("kpi-repos");
      const syncNote = document.getElementById("gh-sync-note");
      const repoGrid = document.getElementById("repo-grid");

      if (inlineCount) inlineCount.textContent = String(repoCount);
      if (kpiRepos) kpiRepos.textContent = String(repoCount);
      if (syncNote) syncNote.textContent = `Live-synced from github.com/afitha2810 (${repoCount} public repositories).`;

      if (!repoGrid) return;
      repoGrid.innerHTML = "";

      repos.slice(0, 6).forEach((repo) => {
        const card = document.createElement("a");
        card.className = "card repo-card reveal is-visible";
        card.href = repo.html_url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";

        const top = document.createElement("div");
        top.className = "repo-top";
        const nameEl = document.createElement("span");
        nameEl.className = "repo-name";
        nameEl.textContent = repo.name;
        const arrowEl = document.createElement("span");
        arrowEl.className = "repo-arrow";
        arrowEl.setAttribute("aria-hidden", "true");
        arrowEl.textContent = "↗";
        top.append(nameEl, arrowEl);

        const descEl = document.createElement("p");
        descEl.textContent =
          repo.description ||
          (repo.name === "afitha2810.github.io"
            ? "Personal engineering portfolio showcasing chemical engineering projects, verified certificates, patent disclosure drafts, and open-source repositories."
            : "Public repository by Afitha M.");

        const foot = document.createElement("div");
        foot.className = "repo-foot";

        const langTag = document.createElement("span");
        langTag.className = "lang-tag";
        if (repo.language) {
          const dot = document.createElement("span");
          dot.className = `lang-dot ${LANG_COLORS[repo.language] || "lang-c"}`;
          langTag.append(dot, document.createTextNode(repo.language));
        } else {
          langTag.textContent = "Repository";
        }

        const meta = document.createElement("span");
        const updated = repo.pushed_at
          ? new Date(repo.pushed_at).toLocaleDateString("en-US", { month: "short", year: "numeric" })
          : "";
        const stars = repo.stargazers_count > 0 ? `★ ${repo.stargazers_count} · ` : "";
        meta.textContent = `${stars}${updated ? `Updated ${updated}` : ""}`;

        foot.append(langTag, meta);
        card.append(top, descEl, foot);
        repoGrid.appendChild(card);
      });
    } catch {
      // Keep static fallback content silently when offline or rate-limited.
    }
  }

  syncGitHubRepos();
})();
