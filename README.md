<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Rayne Marc P. Estrada | Portfolio</title>
 <style>
   /* Color Variables */
:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --text: #0f172a;
  --text-muted: #475569;
  --primary: #2563eb;
  --primary-hover: #1d4ed8;
  --border: #e2e8f0;
}

body.dark {
  --bg: #0f172a;
  --surface: #1e293b;
  --text: #f8fafc;
  --text-muted: #94a3b8;
  --primary: #3b82f6;
  --primary-hover: #60a5fa;
  --border: #334155;
}

/* Reset & Base Styles */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background-color: var(--bg);
  color: var(--text);
  line-height: 1.6;
  transition: background-color 0.25s, color 0.25s;
}

.container {
  max-width: 960px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Navbar */
.navbar {
  position: sticky;
  top: 0;
  background-color: var(--surface);
  border-bottom: 1px solid var(--border);
  z-index: 100;
}

.nav-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;
}

.logo {
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--text);
  text-decoration: none;
}

.logo span {
  color: var(--primary);
}

.nav-links {
  display: flex;
  gap: 24px;
}

.nav-links a {
  text-decoration: none;
  color: var(--text-muted);
  font-size: 0.95rem;
  font-weight: 500;
}

.nav-links a:hover {
  color: var(--primary);
}

/* Buttons */
.btn-primary, .btn-outline {
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  transition: 0.2s;
}

.btn-primary {
  background-color: var(--primary);
  color: #ffffff;
  border: 1px solid var(--primary);
}

.btn-primary:hover {
  background-color: var(--primary-hover);
}

.btn-outline {
  background-color: transparent;
  color: var(--text);
  border: 1px solid var(--border);
}

.btn-outline:hover {
  border-color: var(--primary);
  color: var(--primary);
}

/* Hero & Profile */
.hero {
  padding: 64px 0 48px;
}

.hero-grid {
  display: flex;
  align-items: center;
  gap: 32px;
}

.profile-box {
  flex-shrink: 0;
  width: 148px;
  height: 148px;
  border-radius: 50%;
  border: 3px solid var(--primary);
  overflow: hidden;
  background-color: var(--surface);
  display: flex;
  align-items: center;
  justify-content: center;
}

.profile-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
}

.profile-fallback {
  display: none;
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: center;
  font-size: 2.2rem;
  font-weight: 700;
  color: var(--primary);
  background-color: var(--surface);
}

.hero-text {
  flex: 1;
}

.subtitle {
  color: var(--primary);
  font-weight: 600;
  font-size: 0.95rem;
  margin-bottom: 8px;
}

.hero h1 {
  font-size: 2.4rem;
  line-height: 1.2;
  margin-bottom: 14px;
}

.hero-desc {
  color: var(--text-muted);
  max-width: 600px;
  margin-bottom: 22px;
}

.hero-buttons {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

/* Sections & Cards */
.section {
  padding: 40px 0;
}

.section-title {
  font-size: 1.5rem;
  margin-bottom: 20px;
}

.card {
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 24px;
}

/* Skills */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 12px;
}

.skill-item {
  background-color: var(--surface);
  border: 1px solid var(--border);
  padding: 14px 16px;
  border-radius: 8px;
  font-weight: 500;
  font-size: 0.95rem;
  text-align: center;
}

/* Projects */
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
}

.section-header .section-title {
  margin-bottom: 0;
}

.filter-buttons {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.filter-btn {
  background-color: var(--surface);
  color: var(--text-muted);
  border: 1px solid var(--border);
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.85rem;
  cursor: pointer;
}

.filter-btn.active, .filter-btn:hover {
  background-color: var(--primary);
  color: #ffffff;
  border-color: var(--primary);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 18px;
}

.project-card {
  cursor: pointer;
  transition: transform 0.2s, border-color 0.2s;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.project-card:hover {
  transform: translateY(-3px);
  border-color: var(--primary);
}

.project-card.hidden {
  display: none;
}

.tag {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--primary);
  margin-bottom: 8px;
}

.project-card h3 {
  font-size: 1.15rem;
  margin-bottom: 8px;
}

.project-card p {
  color: var(--text-muted);
  font-size: 0.92rem;
  margin-bottom: 16px;
}

.card-link {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--primary);
}

/* Contact */
.contact-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.email-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  background-color: var(--bg);
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid var(--border);
}

.feedback-msg {
  font-size: 0.85rem;
  color: #16a34a;
  font-weight: 600;
  min-height: 20px;
}

/* Footer */
.footer {
  border-top: 1px solid var(--border);
  padding: 24px 0;
  margin-top: 40px;
  text-align: center;
  color: var(--text-muted);
  font-size: 0.88rem;
}

/* Modal */
.modal {
  display: none;
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.55);
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 200;
}

.modal.open {
  display: flex;
}

.modal-content {
  background-color: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  max-width: 480px;
  width: 100%;
  padding: 28px;
  position: relative;
}

.close-btn {
  position: absolute;
  top: 14px;
  right: 18px;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--text-muted);
  cursor: pointer;
}

.modal-content h3 {
  font-size: 1.35rem;
  margin-bottom: 10px;
}

.modal-content p {
  color: var(--text-muted);
  margin-bottom: 14px;
}

.modal-list {
  padding-left: 20px;
  color: var(--text);
  font-size: 0.92rem;
}

.modal-list li {
  margin-bottom: 6px;
}

/* Responsive Mobile */
@media (max-width: 640px) {
  .nav-links {
    display: none;
  }
  .hero-grid {
    flex-direction: column;
    text-align: center;
    gap: 20px;
  }
  .hero-buttons {
    justify-content: center;
  }
  .hero h1 {
    font-size: 1.9rem;
  }
}
 </style>

  
  <link rel="stylesheet" href="style.css" />
</head>
<body>

  <header class="navbar">
    <div class="container nav-content">
      <a href="#" class="logo">Rayne<span>.</span></a>
      <nav class="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
      <button id="themeToggle" class="btn-outline" aria-label="Toggle Dark Mode">Dark Mode</button>
    </div>
  </header>

  <!-- Hero Section with Profile -->
  <section class="hero">
    <div class="container hero-grid">
      <div class="profile-box">
        <img
          src="profile.jpg"
          alt="Rayne Marc P. Estrada"
          class="profile-img"
          onerror="this.style.display='none'; document.getElementById('profileFallback').style.display='flex';"
        />
        <div id="profileFallback" class="profile-fallback" aria-hidden="true">RM</div>
      </div>

      <div class="hero-text">
        <p class="subtitle">BSIT-2A Student • Cavite State University</p>
        <h1>Hi, I'm Rayne Marc P. Estrada</h1>
        <p class="hero-desc">
          Second-year Information Technology student and working student based in Silang, Cavite.
          I build clean web portfolios, C++ console apps, SQL databases, and Arduino prototypes.
        </p>
        <div class="hero-buttons">
          <a href="#projects" class="btn-primary">View Projects</a>
          <a href="#contact" class="btn-outline">Get in Touch</a>
        </div>
      </div>
    </div>
  </section>

  <!-- About Section -->
  <section id="about" class="section">
    <div class="container">
      <h2 class="section-title">About Me</h2>
      <div class="card">
        <p>
          I am currently pursuing a <strong>Bachelor of Science in Information Technology (BSIT-2A)</strong> 
          at Cavite State University while working night shifts as a service crew member in Silang, Cavite. 
          Balancing school and work has taught me discipline, time management, and hands-on problem solving.
        </p>
      </div>
    </div>
  </section>

  <!-- Skills Section -->
  <section id="skills" class="section">
    <div class="container">
      <h2 class="section-title">Skills & Tools</h2>
      <div class="skills-grid">
        <div class="skill-item">HTML5 & CSS3</div>
        <div class="skill-item">JavaScript</div>
        <div class="skill-item">C++ Programming</div>
        <div class="skill-item">SQL & XAMPP</div>
        <div class="skill-item">Git & GitHub Pages</div>
        <div class="skill-item">Arduino Prototyping</div>
        <div class="skill-item">Visual Studio</div>
        <div class="skill-item">Canva & CapCut</div>
      </div>
    </div>
  </section>

  <!-- Projects Section -->
  <section id="projects" class="section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Projects</h2>
        <div class="filter-buttons">
          <button class="filter-btn active" data-filter="all">All</button>
          <button class="filter-btn" data-filter="web">Web</button>
          <button class="filter-btn" data-filter="cpp">C++ / SQL</button>
          <button class="filter-btn" data-filter="hardware">Arduino</button>
        </div>
      </div>

      <div class="projects-grid">
        <!-- Project 1 -->
        <div class="card project-card" data-category="web" onclick="openModal('campus')">
          <span class="tag">Web / UI Design</span>
          <h3>Campus Find System UI</h3>
          <p>A clean lost-and-found management interface designed in Visual Studio for tracking campus items.</p>
          <span class="card-link">View Details &rarr;</span>
        </div>

        <!-- Project 2 -->
        <div class="card project-card" data-category="cpp" onclick="openModal('appstore')">
          <span class="tag">C++ Console</span>
          <h3>C++ App Store Simulation</h3>
          <p>Console-based application store featuring payment confirmation and simulated download progress loops.</p>
          <span class="card-link">View Details &rarr;</span>
        </div>

        <!-- Project 3 -->
        <div class="card project-card" data-category="hardware" onclick="openModal('arduino')">
          <span class="tag">Arduino</span>
          <h3>LED Push-Button Circuit</h3>
          <p>Breadboard microcontroller prototype using resistors and tactile switches to control LED states.</p>
          <span class="card-link">View Details &rarr;</span>
        </div>

        <!-- Project 4 -->
        <div class="card project-card" data-category="web" onclick="openModal('portfolio')">
          <span class="tag">HTML & CSS</span>
          <h3>Personal & Family Portfolios</h3>
          <p>Responsive static websites deployed on GitHub Pages featuring interactive cards and clean layouts.</p>
          <span class="card-link">View Details &rarr;</span>
        </div>
      </div>
    </div>
  </section>

  <!-- Contact Section -->
  <section id="contact" class="section">
    <div class="container">
      <h2 class="section-title">Contact</h2>
      <div class="card contact-card">
        <p>Silang, Cavite, Philippines</p>
        <div class="email-box">
          <span id="emailText">raynemarcestrada0@gmail.com</span>
          <button id="copyEmailBtn" class="btn-primary">Copy Email</button>
        </div>
        <p id="copyFeedback" class="feedback-msg"></p>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="container">
      <p>&copy; <span id="year"></span> Rayne Marc P. Estrada. Built with HTML, CSS & JavaScript.</p>
    </div>
  </footer>

  <!-- Project Modal -->
  <div id="projectModal" class="modal" onclick="closeModalOutside(event)">
    <div class="modal-content">
      <button class="close-btn" onclick="closeModal()">&times;</button>
      <span id="modalTag" class="tag"></span>
      <h3 id="modalTitle"></h3>
      <p id="modalDesc"></p>
      <ul id="modalList" class="modal-list"></ul>
    </div>
  </div>

  <script src="script.js">
// 1. Set Current Year in Footer
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Dark / Light Mode Toggle
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "Light Mode";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
});

// 3. Project Category Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.getAttribute("data-filter");

    projectCards.forEach((card) => {
      const category = card.getAttribute("data-category");
      if (filter === "all" || filter === category) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// 4. Project Details Modal
const projectDetails = {
  campus: {
    tag: "Web / UI Design",
    title: "Campus Find System UI",
    desc: "A lost-and-found management system interface built in Visual Studio to help students report and claim lost items.",
    points: [
      "Clean dashboard for logging lost and found items",
      "Organized item status indicators (Lost, Found, Claimed)",
      "Designed with usability and clear navigation in mind"
    ]
  },
  appstore: {
    tag: "C++ Console",
    title: "C++ App Store Simulation",
    desc: "An interactive C++ console program simulating a digital app storefront.",
    points: [
      "Menu-driven browsing and app selection",
      "Payment confirmation and balance validation",
      "Simulated download progress bar using loops"
    ]
  },
  arduino: {
    tag: "Arduino Prototyping",
    title: "LED Push-Button Circuit",
    desc: "Hardware prototype built on a breadboard using an Arduino microcontroller.",
    points: [
      "Wired tactile push-button switch with pull-down resistor",
      "Programmed digital input/output logic in Arduino IDE",
      "Tested circuit stability and response timing"
    ]
  },
  portfolio: {
    tag: "HTML & CSS",
    title: "Personal & Family Portfolios",
    desc: "Static websites hosted on GitHub Pages showcasing personal profiles, family trees, and hobbies.",
    points: [
      "Built with semantic HTML5 and custom CSS layouts",
      "Clickable card grids for clean visual presentation",
      "Deployed and maintained via GitHub repositories"
    ]
  }
};

const modal = document.getElementById("projectModal");

function openModal(projectKey) {
  const data = projectDetails[projectKey];
  if (!data) return;

  document.getElementById("modalTag").textContent = data.tag;
  document.getElementById("modalTitle").textContent = data.title;
  document.getElementById("modalDesc").textContent = data.desc;

  const list = document.getElementById("modalList");
  list.innerHTML = "";
  data.points.forEach((point) => {
    const li = document.createElement("li");
    li.textContent = point;
    list.appendChild(li);
  });

  modal.classList.add("open");
}

function closeModal() {
  modal.classList.remove("open");
}

function closeModalOutside(event) {
  if (event.target === modal) {
    closeModal();
  }
}

// 5. Copy Email Button
const copyBtn = document.getElementById("copyEmailBtn");
const emailText = document.getElementById("emailText").textContent;
const feedback = document.getElementById("copyFeedback");

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(emailText).then(() => {
    feedback.textContent = "Email copied to clipboard!";
    setTimeout(() => {
      feedback.textContent = "";
    }, 2500);
  });
});
  </script>
</body>
</html>
