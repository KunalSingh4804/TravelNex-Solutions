const body = document.body;
const navToggle = document.querySelector("[data-nav-toggle]");
const navLinks = document.querySelector("[data-nav-links]");
const themeToggle = document.querySelector("[data-theme-toggle]");
const loader = document.querySelector("[data-loader]");

const getStoredTheme = () => localStorage.getItem("travelnex-theme");

const applyTheme = (theme) => {
  if (theme === "dark") {
    body.classList.add("dark");
  } else {
    body.classList.remove("dark");
  }
};

applyTheme(getStoredTheme() || "light");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const darkModeEnabled = body.classList.toggle("dark");
    localStorage.setItem("travelnex-theme", darkModeEnabled ? "dark" : "light");
  });
}

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

const revealItems = document.querySelectorAll(".reveal");

if (revealItems.length) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -30px 0px",
    }
  );

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index * 40, 260)}ms`;
    revealObserver.observe(item);
  });
}

const filterInput = document.querySelector("[data-filter-input]");
const filterItems = document.querySelectorAll("[data-filter-item]");

if (filterInput && filterItems.length) {
  filterInput.addEventListener("input", () => {
    const query = filterInput.value.trim().toLowerCase();

    filterItems.forEach((item) => {
      const haystack = (item.dataset.filterText || "").toLowerCase();
      const shouldShow = haystack.includes(query);
      item.style.display = shouldShow ? "block" : "none";
    });
  });
}

const plannerForm = document.querySelector("[data-planner-form]");
const plannerOutput = document.querySelector("[data-planner-output]");

if (plannerForm && plannerOutput) {
  plannerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(plannerForm);

    const destination = data.get("destination") || "your destination";
    const days = data.get("days") || "5";
    const vibe = data.get("vibe") || "balanced";
    const budget = data.get("budget") || "medium";

    plannerOutput.innerHTML = `
      <h3>AI Itinerary Preview</h3>
      <p>Your ${days}-day ${vibe} trip to ${destination} is ready.</p>
      <p>Budget profile: ${budget}. Day plans include local transfers, curated stays, and adaptive activity blocks.</p>
      <div class="meta"><span>Generated instantly by TravelNex AI</span><span>Editable in dashboard</span></div>
    `;
    plannerOutput.classList.add("card", "reveal", "show");
  });
}

const authTabs = document.querySelectorAll("[data-auth-tab]");
const authPanels = document.querySelectorAll("[data-auth-panel]");

if (authTabs.length && authPanels.length) {
  authTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.authTab;

      authTabs.forEach((btn) => btn.classList.remove("active"));
      tab.classList.add("active");

      authPanels.forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.authPanel === target);
      });
    });
  });
}

window.addEventListener("load", () => {
  if (loader) {
    loader.classList.add("hide");
  }
});
