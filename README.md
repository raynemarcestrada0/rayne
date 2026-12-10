<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Rayne Marc P. Estrada | Portfolio</title>
  <style>
    :root {
      --bg: #f4f7fb;
      --surface: #ffffff;
      --surface-soft: #eef2f7;
      --text: #0f172a;
      --muted: #475569;
      --accent: #1d4ed8;
      --accent-hover: #1e40af;
      --accent-soft: rgba(29, 78, 216, 0.1);
      --border: #e2e8f0;
      --shadow: 0 10px 25px -15px rgba(15, 23, 42, 0.16);
    }

    body.dark {
      --bg: #0b1120;
      --surface: #111827;
      --surface-soft: #1e293b;
      --text: #f8fafc;
      --muted: #94a3b8;
      --accent: #3b82f6;
      --accent-hover: #60a5fa;
      --accent-soft: rgba(59, 130, 246, 0.14);
      --border: #1f2937;
      --shadow: 0 12px 28px -14px rgba(0, 0, 0, 0.65);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      font-family: "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, Roboto, sans-serif;
      background-color: var(--bg);
      color: var(--text);
      line-height: 1.65;
      transition: background-color 0.25s ease, color 0.25s ease;
    }

    .container {
      width: 100%;
      max-width: 980px;
      margin: 0 auto;
      padding: 0 20px;
    }

    /* Header & Navigation */
    .site-header {
      position: sticky;
      top: 0;
      z-index: 100;
      background-color: var(--surface);
      border-bottom: 1px solid var(--border);
    }

    .nav-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 68px;
      gap: 16px;
    }

    .brand {
      font-size: 1.35rem;
      font-weight: 800;
      color: var(--text);
      text-decoration: none;
      letter-spacing: -0.02em;
    }

    .brand span {
      color: var(--accent);
    }

    .nav-menu {
      display: flex;
      align-items: center;
      gap: 24px;
    }

    .nav-menu a {
      color: var(--muted);
      text-decoration: none;
      font-size: 0.94rem;
      font-weight: 500;
      transition: color 0.2s ease;
    }

    .nav-menu a:hover {
      color: var(--accent);
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .menu-toggle {
      display: none;
      background: var(--surface-soft);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 7px 11px;
      font-size: 1rem;
      cursor: pointer;
    }

    /* Buttons */
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 9px 16px;
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      transition: all 0.2s ease;
      border: 1px solid transparent;
    }

    .btn-primary {
      background-color: var(--accent);
      color: #ffffff;
    }

    .btn-primary:hover {
      background-color: var(--accent-hover);
    }

    .btn-ghost {
      background-color: transparent;
      color: var(--text);
      border-color: var(--border);
    }

    .btn-ghost:hover {
      border-color: var(--accent);
      color: var(--accent);
      background-color: var(--accent-soft);
    }

    /* Hero Section */
    .hero {
      padding: 68px 0 48px;
    }

    .hero-card {
      background-color: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 36px;
      box-shadow: var(--shadow);
      display: flex;
      align-items: center;
      gap: 32px;
    }

    .avatar-wrap {
      position: relative;
      flex-shrink: 0;
      width: 144px;
      height: 144px;
      border-radius: 50%;
      padding: 4px;
      background: linear-gradient(135deg, var(--accent), #60a5fa);
    }

    .avatar-inner {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      overflow: hidden;
      background-color: var(--surface-soft);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .avatar-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
      display: block;
    }

    .avatar-fallback {
      display: none;
      width: 100%;
      height: 100%;
      align-items: center;
      justify-content: center;
      font-size: 2.1rem;
      font-weight: 800;
      color: var(--accent);
    }

    .hero-badge {
      display: inline-block;
      background-color: var(--accent-soft);
      color: var(--accent);
      font-size: 0.82rem;
      font-weight: 700;
      padding: 4px 12px;
      border-radius: 999px;
      margin-bottom: 10px;
    }

    .hero-content h1 {
      font-size: 2.35rem;
      line-height: 1.18;
      letter-spacing: -0.02em;
      margin-bottom: 12px;
    }

    .hero-content p {
      color: var(--muted);
      max-width: 600px;
      margin-bottom: 22px;
    }

    .hero-cta {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }

    /* Sections */
    .section {
      padding: 34px 0;
    }

    .section-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 14px;
      margin-bottom: 18px;
    }

    .section-title {
      font-size: 1.45rem;
      font-weight: 700;
      letter-spacing: -0.01em;
    }

    .panel {
      background-color: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 24px;
      box-shadow: var(--shadow);
    }

    .about-text {
      color: var(--muted);
    }

    .about-text strong {
      color: var(--text);
    }

    /* Skills */
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
      gap: 12px;
    }

    .skill-box {
      background-color: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 14px 16px;
      font-size: 0.93rem;
      font-weight: 600;
      color: var(--text);
      transition: border-color 0.2s ease, transform 0.2s ease;
    }

    .skill-box:hover {
      border-color: var(--accent);
      transform: translateY(-2px);
    }

    /* Filter Pills */
    .filter-group {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .filter-pill {
      background-color: var(--surface);
      color: var(--muted);
      border: 1px solid var(--border);
      padding: 6px 14px;
      border-radius: 999px;
      font-size: 0.84rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .filter-pill:hover,
    .filter-pill.active {
      background-color: var(--accent);
      color: #ffffff;
      border-color: var(--accent);
    }

    /* Projects Grid */
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(275px, 1fr));
      gap: 18px;
    }

    .project-item {
      background-color: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 22px;
      box-shadow: var(--shadow);
      cursor: pointer;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: transform 0.2s ease, border-color 0.2s ease;
    }

    .project-item:hover {
      transform: translateY(-4px);
      border-color: var(--accent);
    }

    .project-item.is-hidden {
      display: none;
    }

    .project-tag {
      display: inline-block;
      font-size: 0.76rem;
      font-weight: 700;
      color: var(--accent);
      text-transform: uppercase;
      letter-spacing: 0.04em;
      margin-bottom: 8px;
    }

    .project-item h3 {
      font-size: 1.15rem;
      margin-bottom: 8px;
    }

    .project-item p {
      color: var(--muted);
      font-size: 0.92rem;
      margin-bottom: 16px;
    }

    .project-action {
      font-size: 0.88rem;
      font-weight: 600;
      color: var(--accent);
    }

    /* Contact */
    .contact-box {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .contact-sub {
      color: var(--muted);
      font-size: 0.94rem;
    }

    .email-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 12px;
      background-color: var(--surface-soft);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 12px 16px;
    }

    .email-address {
      font-weight: 600;
      font-size: 0.95rem;
      word-break: break-all;
    }

    .status-text {
      min-height: 20px;
      font-size: 0.86rem;
      font-weight: 600;
      color: #16a34a;
    }

    /* Footer */
    .site-footer {
      margin-top: 44px;
      padding: 24px 0;
      border-top: 1px solid var(--border);
      text-align: center;
      color: var(--muted);
      font-size: 0.88rem;
    }

    /* Modal */
    .modal-backdrop {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 200;
      background-color: rgba(2, 6, 23, 0.65);
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    .modal-backdrop.is-open {
      display: flex;
    }

    .modal-dialog {
      position: relative;
      width: 100%;
      max-width: 500px;
      background-color: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 28px;
      box-shadow: var(--shadow);
    }

    .modal-close {
      position: absolute;
      top: 14px;
      right: 16px;
      background: transparent;
      border: none;
      color: var(--muted);
      font-size: 1.5rem;
      line-height: 1;
      cursor: pointer;
    }

    .modal-close:hover {
      color: var(--text);
    }

    .modal-dialog h3 {
      font-size: 1.35rem;
      margin-bottom: 10px;
    }

    .modal-dialog p {
      color: var(--muted);
      margin-bottom: 14px;
    }

    .modal-points {
      padding-left: 20px;
      font-size: 0.93rem;
    }

    .modal-points li {
      margin-bottom: 6px;
    }

    /* Responsive Rules */
    @media (max-width: 720px) {
      .menu-toggle {
        display: inline-flex;
      }

      .nav-menu {
        display: none;
        position: absolute;
        top: 68px;
        left: 0;
        right: 0;
        background-color: var(--surface);
        border-bottom: 1px solid var(--border);
        flex-direction: column;
        align-items: flex-start;
        gap: 14px;
        padding: 18px 20px;
      }

      .nav-menu.is-open {
        display: flex;
      }

      .hero-card {
        flex-direction: column;
        text-align: center;
        padding: 28px 20px;
        gap: 22px;
      }

      .hero-cta {
        justify-content: center;
      }

      .hero-content h1 {
        font-size: 1.9rem;
      }
    }
  </style>
</head>
<body>

  <!-- Header -->
  <header class="site-header">
    <div class="container nav-bar">
      <a href="#" class="brand">Rayne<span>.</span></a>

      <nav id="navMenu" class="nav-menu">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      <div class="nav-actions">
        <button id="themeBtn" type="button" class="btn btn-ghost">Dark</button>
        <button id="menuBtn" type="button" class="menu-toggle" aria-label="Toggle Menu">&#9776;</button>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main>
    <!-- Hero -->
    <section class="hero">
      <div class="container">
        <div class="hero-card">
          <div class="avatar-wrap">
            <div class="avatar-inner">
              <img
                src="profile.jpg"
                alt="Rayne Marc P. Estrada"
                class="avatar-img"
                onerror="this.style.display='none'; document.getElementById('avatarFallback').style.display='flex';"
              />
              <div id="avatarFallback" class="avatar-fallback" aria-hidden="true">RM</div>
            </div>
          </div>

          <div class="hero-content">
            <span class="hero-badge">BSIT-2A • Cavite State University</span>
            <h1>Rayne Marc P. Estrada</h1>
            <p>
              Second-year BSIT student and working student in Silang, Cavite.
              I build clean web layouts, C++ console programs, SQL databases, and Arduino prototypes.
            </p>
            <div class="hero-cta">
              <a href="#projects" class="btn btn-primary">Explore Projects</a>
              <a href="#contact" class="btn btn-ghost">Contact Me</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- About -->
    <section id="about" class="section">
      <div class="container">
        <h2 class="section-title">About Me</h2>
        <div class="panel">
          <p class="about-text">
            I am a <strong>BSIT-2A</strong> student at <strong>Cavite State University</strong> balancing
            morning college classes with night-shift work in <strong>Silang, Cavite</strong>.
            This routine keeps me disciplined, practical, and focused on improving my skills in
            web development, programming, databases, and hardware prototyping.
          </p>
        </div>
      </div>
    </section>

    <!-- Skills -->
    <section id="skills" class="section">
      <div class="container">
        <h2 class="section-title">Skills &amp; Tools</h2>
        <div class="skills-grid">
          <div class="skill-box">HTML5 &amp; CSS3</div>
          <div class="skill-box">JavaScript</div>
          <div class="skill-box">C++ Programming</div>
          <div class="skill-box">SQL &amp; XAMPP</div>
          <div class="skill-box">Git &amp; GitHub Pages</div>
          <div class="skill-box">Arduino &amp; Breadboard</div>
          <div class="skill-box">Visual Studio &amp; VS Code</div>
          <div class="skill-box">Canva &amp; CapCut</div>
        </div>
      </div>
    </section>

    <!-- Projects -->
    <section id="projects" class="section">
      <div class="container">
        <div class="section-head">
          <h2 class="section-title">Projects</h2>
          <div class="filter-group">
            <button type="button" class="filter-pill active" data-filter="all">All</button>
            <button type="button" class="filter-pill" data-filter="web">Web</button>
            <button type="button" class="filter-pill" data-filter="cpp">C++ / SQL</button>
            <button type="button" class="filter-pill" data-filter="hardware">Arduino</button>
          </div>
        </div>

        <div class="projects-grid">
          <article class="project-item" data-category="web" onclick="openProjectModal('campus')">
            <div>
              <span class="project-tag">UI / System Design</span>
              <h3>Campus Find Interface</h3>
              <p>Lost-and-found management interface built in Visual Studio for tracking items on campus.</p>
            </div>
            <span class="project-action">See details &rarr;</span>
          </article>

          <article class="project-item" data-category="cpp" onclick="openProjectModal('appstore')">
            <div>
              <span class="project-tag">C++ Console</span>
              <h3>App Store Console Sim</h3>
              <p>Interactive C++ console simulation with app selection, payment confirmation, and download loops.</p>
            </div>
            <span class="project-action">See details &rarr;</span>
          </article>

          <article class="project-item" data-category="hardware" onclick="openProjectModal('arduino')">
            <div>
              <span class="project-tag">Arduino</span>
              <h3>LED Push-Button Circuit</h3>
              <p>Breadboard circuit using resistors and a push-button switch to control LED output.</p>
            </div>
            <span class="project-action">See details &rarr;</span>
          </article>

          <article class="project-item" data-category="web" onclick="openProjectModal('portfolio')">
            <div>
              <span class="project-tag">HTML &amp; CSS</span>
              <h3>Personal &amp; Family Portfolios</h3>
              <p>Static portfolio and showcase pages deployed on GitHub Pages with clean card layouts.</p>
            </div>
            <span class="project-action">See details &rarr;</span>
          </article>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="section">
      <div class="container">
        <h2 class="section-title">Contact</h2>
        <div class="panel contact-box">
          <p class="contact-sub">Based in Silang, Cavite, Philippines — open for academic and entry-level web projects.</p>
          <div class="email-row">
            <span id="emailValue" class="email-address">raynemarcestrada0@gmail.com</span>
            <button id="copyBtn" type="button" class="btn btn-primary">Copy Email</button>
          </div>
          <p id="copyStatus" class="status-text"></p>
        </div>
      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer class="site-footer">
    <div class="container">
      <p>&copy; <span id="yearText"></span> Rayne Marc P. Estrada. All rights reserved.</p>
    </div>
  </footer>

  <!-- Project Modal -->
  <div id="projectModal" class="modal-backdrop" onclick="handleBackdropClick(event)">
    <div class="modal-dialog">
      <button type="button" class="modal-close" aria-label="Close modal" onclick="closeProjectModal()">&times;</button>
      <span id="modalTag" class="project-tag"></span>
      <h3 id="modalTitle"></h3>
      <p id="modalDesc"></p>
      <ul id="modalPoints" class="modal-points"></ul>
    </div>
  </div>

  <script>
    // Year
    document.getElementById("yearText").textContent = new Date().getFullYear();

    // Theme Toggle
    const themeBtn = document.getElementById("themeBtn");
    const savedTheme = localStorage.getItem("rayne-portfolio-theme");

    function syncThemeLabel() {
      const darkActive = document.body.classList.contains("dark");
      themeBtn.textContent = darkActive ? "Light" : "Dark";
    }

    if (savedTheme === "dark") {
      document.body.classList.add("dark");
    }
    syncThemeLabel();

    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      localStorage.setItem(
        "rayne-portfolio-theme",
        document.body.classList.contains("dark") ? "dark" : "light"
      );
      syncThemeLabel();
    });

    // Mobile Menu
    const menuBtn = document.getElementById("menuBtn");
    const navMenu = document.getElementById("navMenu");

    menuBtn.addEventListener("click", () => {
      navMenu.classList.toggle("is-open");
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
      });
    });

    // Project Filter
    const filterPills = document.querySelectorAll(".filter-pill");
    const projectItems = document.querySelectorAll(".project-item");

    filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        filterPills.forEach((item) => item.classList.remove("active"));
        pill.classList.add("active");

        const selected = pill.getAttribute("data-filter");

        projectItems.forEach((card) => {
          const category = card.getAttribute("data-category");
          const show = selected === "all" || selected === category;
          card.classList.toggle("is-hidden", !show);
        });
      });
    });

    // Project Modal Data
    const projectsData = {
      campus: {
        tag: "UI / System Design",
        title: "Campus Find Interface",
        desc: "A lost-and-found management interface built in Visual Studio to help organize reported and claimed items.",
        points: [
