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
Sent 6m ago
Compose
Write a message
