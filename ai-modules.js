import { createTravelAIClient } from "./ai-core.js";

const modules = [
  {
    id: "tripPlanner",
    title: "AI Trip Planner",
    description: "Generate itinerary blocks from destination, duration, and travel style.",
    fields: [
      { name: "destination", label: "Destination", type: "text", placeholder: "Goa" },
      { name: "days", label: "Days", type: "number", placeholder: "5" },
      { name: "style", label: "Style", type: "text", placeholder: "Balanced" },
    ],
  },
  {
    id: "destinationRecommendation",
    title: "AI Destination Recommendation",
    description: "Suggest ideal locations based on mood, weather, and preferences.",
    fields: [
      { name: "mood", label: "Travel Mood", type: "text", placeholder: "Adventure" },
      { name: "season", label: "Season", type: "text", placeholder: "Winter" },
      { name: "budget", label: "Budget", type: "text", placeholder: "Medium" },
    ],
  },
  {
    id: "budgetPlanner",
    title: "Budget Planner",
    description: "Estimate stay, transport, food, and activities based on input profile.",
    fields: [
      { name: "destination", label: "Destination", type: "text", placeholder: "Jaipur" },
      { name: "days", label: "Days", type: "number", placeholder: "4" },
      { name: "budget", label: "Budget Tier", type: "text", placeholder: "Premium" },
    ],
  },
  {
    id: "packingChecklist",
    title: "Packing Checklist",
    description: "Create weather-aware and activity-aware packing recommendations.",
    fields: [
      { name: "destination", label: "Destination", type: "text", placeholder: "Manali" },
      { name: "month", label: "Travel Month", type: "text", placeholder: "December" },
      { name: "activity", label: "Primary Activity", type: "text", placeholder: "Hiking" },
    ],
  },
  {
    id: "chatbot",
    title: "Travel Chatbot",
    description: "Ask quick travel questions and receive contextual assistant responses.",
    type: "chat",
    fields: [{ name: "message", label: "Ask", type: "text", placeholder: "What should I do in Goa for 3 days?" }],
  },
  {
    id: "travelTips",
    title: "Travel Tips Generator",
    description: "Produce practical tips for smoother, safer, and more efficient travel.",
    fields: [{ name: "tripType", label: "Trip Type", type: "text", placeholder: "Family Vacation" }],
  },
  {
    id: "tripSummary",
    title: "Trip Summary Generator",
    description: "Summarize trip highlights and timeline for sharing.",
    fields: [
      { name: "destination", label: "Destination", type: "text", placeholder: "Kerala" },
      { name: "days", label: "Days", type: "number", placeholder: "6" },
    ],
  },
  {
    id: "bestTimeToVisit",
    title: "Best Time To Visit",
    description: "Return best months to visit considering weather and season demand.",
    fields: [{ name: "destination", label: "Destination", type: "text", placeholder: "Darjeeling" }],
  },
  {
    id: "nearbyAttractions",
    title: "Nearby Attractions",
    description: "Suggest attractions around a selected destination or city center.",
    fields: [{ name: "city", label: "City", type: "text", placeholder: "Delhi" }],
  },
  {
    id: "restaurants",
    title: "Restaurant Suggestions",
    description: "Recommend food spots based on destination and dining preference.",
    fields: [
      { name: "city", label: "City", type: "text", placeholder: "Jaipur" },
      { name: "preference", label: "Food Preference", type: "text", placeholder: "Vegetarian" },
    ],
  },
  {
    id: "visaGuide",
    title: "Visa Guide",
    description: "Provide high-level visa requirements and prep checklist.",
    fields: [
      { name: "country", label: "Destination Country", type: "text", placeholder: "Thailand" },
      { name: "nationality", label: "Your Nationality", type: "text", placeholder: "Indian" },
    ],
  },
  {
    id: "emergencyContacts",
    title: "Emergency Contacts",
    description: "Generate quick emergency reference info for your destination.",
    fields: [{ name: "destination", label: "Destination", type: "text", placeholder: "Goa" }],
  },
];

const provider = createTravelAIClient({ mode: "mock" });
const grid = document.querySelector("[data-module-grid]");
const modeLabel = document.querySelector("[data-ai-mode]");

if (modeLabel) {
  modeLabel.textContent = "Mock AI mode active (Gemini-ready architecture)";
}

if (grid) {
  modules.forEach((moduleConfig) => {
    const card = moduleConfig.type === "chat"
      ? createChatModuleCard(moduleConfig)
      : createStandardModuleCard(moduleConfig);

    grid.appendChild(card);
  });
}

function createStandardModuleCard(config) {
  const card = document.createElement("article");
  card.className = "card module-card reveal";

  const formFields = config.fields
    .map((field) => {
      return `<label>
        <span class="sr-only">${field.label}</span>
        <input name="${field.name}" type="${field.type}" placeholder="${field.label}: ${field.placeholder || ""}" required>
      </label>`;
    })
    .join("");

  card.innerHTML = `
    <h3>${config.title}</h3>
    <p>${config.description}</p>
    <form class="module-form" novalidate>
      ${formFields}
      <div class="module-footer">
        <button class="btn" type="submit">Generate</button>
        <span class="status-pill">Mock Response</span>
      </div>
    </form>
    <div class="module-output muted">Response will appear here.</div>
  `;

  const form = card.querySelector("form");
  const output = card.querySelector(".module-output");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    output.classList.add("muted");
    output.textContent = "Generating...";

    const payload = getPayload(form);
    try {
      const text = await provider.generate(config.id, payload);
      output.classList.remove("muted");
      output.textContent = text;
    } catch (error) {
      output.classList.remove("muted");
      output.textContent = `Unable to generate response: ${error.message}`;
    }
  });

  return card;
}

function createChatModuleCard(config) {
  const card = document.createElement("article");
  card.className = "card module-card reveal";

  card.innerHTML = `
    <h3>${config.title}</h3>
    <p>${config.description}</p>
    <div class="module-output chat-feed muted" data-chat-feed>
      <div class="chat-bubble ai">TravelNex AI: Ask anything about your trip and I will help with quick recommendations.</div>
    </div>
    <form class="module-form" novalidate>
      <input name="message" type="text" placeholder="Ask: ${config.fields[0].placeholder}" required>
      <div class="module-footer">
        <button class="btn" type="submit">Send</button>
        <span class="status-pill">Mock Chat</span>
      </div>
    </form>
  `;

  const form = card.querySelector("form");
  const input = card.querySelector("input[name='message']");
  const feed = card.querySelector("[data-chat-feed]");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const message = input.value.trim();
    if (!message) {
      return;
    }

    appendBubble(feed, `You: ${message}`, "user");
    input.value = "";

    try {
      const reply = await provider.generate(config.id, { message });
      appendBubble(feed, `TravelNex AI: ${reply}`, "ai");
    } catch (error) {
      appendBubble(feed, `TravelNex AI: ${error.message}`, "ai");
    }
  });

  return card;
}

function appendBubble(container, text, role) {
  container.classList.remove("muted");
  const bubble = document.createElement("div");
  bubble.className = `chat-bubble ${role}`;
  bubble.textContent = text;
  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function getPayload(formElement) {
  const formData = new FormData(formElement);
  return Object.fromEntries(formData.entries());
}
