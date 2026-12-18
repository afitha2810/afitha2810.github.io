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
  }
};

const REPORTS = {
  resqbot: {
    tag: "PRELIMINARY PATENT INVENTION DISCLOSURE · VERSION 1.0",
    title: "RESQBOT: Multi-Modal Intelligent Robotic Search & Rescue Probe",
    link: "certificates/RESQBOT%20-%20Preliminary%20Patent%20Invention%20Disclosure%20Report.pdf",
    html: `
      <p><strong>Proposed Jurisdiction:</strong> India &nbsp;|&nbsp; <strong>Domains:</strong> Robotics, Automation, AI, Disaster Management, Environmental Monitoring</p>
      <p><strong>Abstract:</strong> RESQBOT is a compact mobile robotic search-and-rescue platform designed to investigate hazardous disaster-affected environments prior to physical entry by rescue personnel.</p>
      <p><strong>Core Capabilities &amp; Objectives:</strong></p>
      <ul>
        <li><strong>Multi-Parameter Environmental Hazard Sensing:</strong> Real-time monitoring of carbon monoxide (CO) concentration, air quality, temperature, relative humidity, and ambient noise levels.</li>
        <li><strong>Multi-Modal Survivor Detection:</strong> Combines visual camera surveillance with thermal sensing and acoustic/audio-based analysis to detect indicators of human presence in low-visibility rubble.</li>
        <li><strong>Telemetry &amp; Risk Alerts:</strong> Processes environmental and survivor signals together to generate location-associated risk assessments over a wireless computer interface.</li>
      </ul>
    `
  },
  vigilant: {
    tag: "MULTIDISCIPLINARY HACKATHON MINI-PROJECT · TEAM VIGILANT",
    title: "Rescue Probe Kit: Listen, Sense & Screen Air Inside Collapsed Rubble",
    link: "certificates/Vigilant_Rescue_Probe_Final_Report.docx",
    html: `
      <p><strong>Team VIGILANT:</strong> Siva Dhanushree (26CH047), Afitha M (26CH003), Ananth K (26EE004), Deepthi (26IT030), Sri Amuthavarshini (26MI049) &nbsp;|&nbsp; <strong>Mentor:</strong> Asst. Prof. J. Sathish (Dept. of Chemical Engineering, KPRIET)</p>
      <p><strong>Hackathon Window:</strong> 04–05 December 2026 (24 Hours) &nbsp;|&nbsp; <strong>Estimated Prototype BOM:</strong> &#8377;1,280</p>
      <p><strong>System Architecture (3 Stages):</strong></p>
      <ul>
        <li><strong>Sensor Head:</strong> MQ-7 (carbon monoxide screening), MQ-135 (air quality changes), DHT11 (temperature &amp; humidity), and MAX9814 AGC microphone (acoustic detection of faint knocks).</li>
        <li><strong>Control Unit:</strong> ESP32 DevKit V1 processing sensor readings and driving onboard LED &amp; buzzer alerts.</li>
        <li><strong>Rescuer UI:</strong> Local Wi-Fi dashboard classifying cavity conditions into three clear states: <code>SAFE</code>, <code>CAUTION</code>, or <code>DANGER</code>.</li>
      </ul>
    `
  }
};

(function initPortfolio() {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const printResumeBtn = document.getElementById("print-resume");
  const copyLinksBtn = document.getElementById("copy-links-btn");
  const copyStatus = document.getElementById("copy-status");

  // Certificate Modal elements
  const certModal = document.getElementById("cert-modal");
  const certModalTitle = document.getElementById("cert-modal-title");
  const certModalDate = document.getElementById("cert-modal-date");
  const certModalImg = document.getElementById("cert-modal-img");
  const certModalDesc = document.getElementById("cert-modal-desc");
  const certModalLink = document.getElementById("cert-modal-link");
  const certModalClose = document.getElementById("cert-modal-close");
  const certModalDone = document.getElementById("cert-modal-done");

  // Report Modal elements
  const reportModal = document.getElementById("report-modal");
  const reportModalTag = document.getElementById("report-modal-tag");
  const reportModalTitle = document.getElementById("report-modal-title");
  const reportModalBody = document.getElementById("report-modal-body");
  const reportModalLink = document.getElementById("report-modal-link");
  const reportModalClose = document.getElementById("report-modal-close");
  const reportModalDone = document.getElementById("report-modal-done");

  // Theme initialization
  const savedTheme = localStorage.getItem("afitha-portfolio-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    root.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", nextTheme);
      localStorage.setItem("afitha-portfolio-theme", nextTheme);
    });
  }

  // Mobile menu
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Project filtering
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter || "all";
      filterButtons.forEach((item) => item.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(" ");
        const matches = selected === "all" || categories.includes(selected);
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // Certificate Modal helpers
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

  [certModalClose, certModalDone].forEach((btn) => {
    btn?.addEventListener("click", closeCertificateModal);
  });

  certModal?.addEventListener("click", (e) => {
    if (e.target === certModal) closeCertificateModal();
  });

  // Report Modal helpers
  function openReportModal(reportId) {
    const item = REPORTS[reportId];
    if (!item || !reportModal) return;
    reportModalTag.textContent = item.tag;
    reportModalTitle.textContent = item.title;
    reportModalBody.innerHTML = item.html;
    reportModalLink.href = item.link;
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

  [reportModalClose, reportModalDone].forEach((btn) => {
    btn?.addEventListener("click", closeReportModal);
  });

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
  printResumeBtn?.addEventListener("click", () => window.print());

  copyLinksBtn?.addEventListener("click", async () => {
    const text =
      "Portfolio: https://afitha2810.github.io | LinkedIn: https://www.linkedin.com/in/afitha-m-85608039a/ | GitHub: https://github.com/afitha2810";
    try {
      await navigator.clipboard.writeText(text);
      if (copyStatus) copyStatus.textContent = "Copied website, LinkedIn & GitHub links to clipboard!";
    } catch {
      if (copyStatus) copyStatus.textContent = text;
    }
  });
})();
