const API_BASE = "api/index.php?route=";

const authModeButtons = document.querySelectorAll("[data-auth-mode]");
const authPanels = document.querySelectorAll("[data-auth-box]");
const authForms = document.querySelectorAll("[data-auth-form]");
const authStatus = document.querySelector("[data-auth-status]");

const userTabButtons = document.querySelectorAll("[data-user-tab]");
const userPanels = document.querySelectorAll("[data-user-panel]");

const dashboardMeta = {
  savedTrips: document.querySelector("[data-count='savedTrips']"),
  upcomingTrips: document.querySelector("[data-count='upcomingTrips']"),
  notifications: document.querySelector("[data-count='notifications']"),
};

const dataTargets = {
  profile: document.querySelector("[data-profile-root]"),
  savedTrips: document.querySelector("[data-list='savedTrips']"),
  wishlist: document.querySelector("[data-list='wishlist']"),
  travelHistory: document.querySelector("[data-list='travelHistory']"),
  upcomingTrips: document.querySelector("[data-list='upcomingTrips']"),
  notifications: document.querySelector("[data-list='notifications']"),
  bookingHistory: document.querySelector("[data-list='bookingHistory']"),
  travelCalendar: document.querySelector("[data-calendar='travelCalendar']"),
};

initializeAuthPanels();
initializeAuthForms();
initializeUserTabs();
initializeSettings();
loadDashboardData();

function initializeAuthPanels() {
  if (!authModeButtons.length || !authPanels.length) {
    return;
  }

  authModeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.authMode;
      authModeButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");

      authPanels.forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.authBox === target);
      });
    });
  });
}

function initializeAuthForms() {
  if (!authForms.length) {
    return;
  }

  authForms.forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const action = form.dataset.authForm;
      const payload = Object.fromEntries(new FormData(form).entries());

      let route = "";
      if (action === "login") route = "auth/login";
      if (action === "register") route = "auth/register";
      if (action === "forgot") route = "auth/forgot-password";

      if (!route) {
        return;
      }

      const result = await postJson(route, payload);
      if (result.success) {
        if (action !== "forgot" && result.data?.token) {
          localStorage.setItem("travelnex-token", result.data.token);
          localStorage.setItem("travelnex-user", JSON.stringify(result.data.user || {}));
        }
        setAuthStatus(result.message || "Success", true);
      } else {
        setAuthStatus(result.message || "Request failed", false);
      }
    });
  });
}

function setAuthStatus(message, success) {
  if (!authStatus) {
    return;
  }

  authStatus.textContent = message;
  authStatus.style.color = success ? "var(--brand-2)" : "#e05656";
}

function initializeUserTabs() {
  if (!userTabButtons.length || !userPanels.length) {
    return;
  }

  userTabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.userTab;
      userTabButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");

      userPanels.forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.userPanel === target);
      });
    });
  });
}

function initializeSettings() {
  const settingsForm = document.querySelector("[data-settings-form]");
  if (!settingsForm) {
    return;
  }

  settingsForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(settingsForm).entries());
    payload.darkMode = Boolean(payload.darkMode);

    const token = localStorage.getItem("travelnex-token") || "";
    const result = await putJson("user/settings", payload, token);
    const note = document.querySelector("[data-settings-note]");

    if (note) {
      note.textContent = result.message || (result.success ? "Settings updated." : "Unable to update settings.");
    }
  });
}

async function loadDashboardData() {
  if (!Object.values(dataTargets).some(Boolean)) {
    return;
  }

  const token = localStorage.getItem("travelnex-token") || "";
  const response = await getJson("user/dashboard", token);

  const data = response.success ? response.data : getMockDashboardData();
  renderDashboard(data);
}

function renderDashboard(data) {
  if (dashboardMeta.savedTrips) {
    dashboardMeta.savedTrips.textContent = String((data.savedTrips || []).length);
  }

  if (dashboardMeta.upcomingTrips) {
    dashboardMeta.upcomingTrips.textContent = String((data.upcomingTrips || []).length);
  }

  if (dashboardMeta.notifications) {
    dashboardMeta.notifications.textContent = String((data.notifications || []).length);
  }

  if (dataTargets.profile && data.profile) {
    dataTargets.profile.innerHTML = `
      <div class="profile-grid">
        <input type="text" value="${escapeValue(data.profile.name)}" readonly>
        <input type="email" value="${escapeValue(data.profile.email)}" readonly>
        <input class="full" type="text" value="Traveler ID: ${escapeValue(String(data.profile.id || "-"))}" readonly>
      </div>
    `;
  }

  renderList("savedTrips", data.savedTrips || []);
  renderList("wishlist", data.wishlist || []);
  renderList("travelHistory", data.travelHistory || []);
  renderList("upcomingTrips", data.upcomingTrips || []);
  renderList("notifications", data.notifications || []);
  renderList("bookingHistory", data.bookingHistory || []);
  renderCalendar(data.travelCalendar || []);
}

function renderList(key, items) {
  const target = dataTargets[key];
  if (!target) {
    return;
  }

  if (!items.length) {
    target.innerHTML = "<li>No records available.</li>";
    return;
  }

  target.innerHTML = items.map((item) => `<li>${escapeValue(item)}</li>`).join("");
}

function renderCalendar(entries) {
  const target = dataTargets.travelCalendar;
  if (!target) {
    return;
  }

  const tripDays = new Set(
    entries
      .map((entry) => String(entry).split(":")[0])
      .filter((day) => /^\d{4}-\d{2}-\d{2}$/.test(day))
      .map((day) => Number(day.slice(-2)))
      .filter((day) => day >= 1 && day <= 31)
  );

  const cells = [];
  for (let i = 1; i <= 31; i += 1) {
    const className = tripDays.has(i) ? "day trip" : "day";
    cells.push(`<div class="${className}">${i}</div>`);
  }

  target.innerHTML = cells.join("");
}

function getMockDashboardData() {
  const user = safeJsonParse(localStorage.getItem("travelnex-user")) || {
    id: 1,
    name: "Guest Traveler",
    email: "guest@travelnex.ai",
  };

  return {
    profile: user,
    savedTrips: ["Goa Weekend Escape", "Kerala Backwater Circuit"],
    wishlist: ["Leh Ladakh Explorer", "Sikkim Mountain Trail"],
    travelHistory: ["Delhi Cultural Sprint - Completed", "Jaipur Royal Route - Completed"],
    upcomingTrips: ["Manali Snow Escape - 18 Aug 2026", "Darjeeling Scenic Loop - 12 Oct 2026"],
    notifications: ["Price drop alert for Goa package", "Booking confirmation sent for Manali"],
    bookingHistory: ["BK-10291 | Delhi | Paid", "BK-11477 | Jaipur | Paid"],
    travelCalendar: ["2026-08-18: Manali", "2026-10-12: Darjeeling"],
  };
}

async function postJson(route, payload) {
  try {
    const response = await fetch(`${API_BASE}${route}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    return await response.json();
  } catch (_error) {
    return {
      success: false,
      message: "Network/API unavailable. Using local fallback where applicable.",
    };
  }
}

async function getJson(route, token) {
  try {
    const response = await fetch(`${API_BASE}${route}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: token ? `Bearer ${token}` : "",
      },
    });

    return await response.json();
  } catch (_error) {
    return {
      success: false,
      message: "Network/API unavailable.",
    };
  }
}

async function putJson(route, payload, token) {
  try {
    const response = await fetch(`${API_BASE}${route}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: token ? `Bearer ${token}` : "",
      },
      body: JSON.stringify(payload),
    });

    return await response.json();
  } catch (_error) {
    return {
      success: false,
      message: "Unable to reach API.",
    };
  }
}

function safeJsonParse(value) {
  try {
    return JSON.parse(value || "{}");
  } catch (_error) {
    return null;
  }
}

function escapeValue(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
