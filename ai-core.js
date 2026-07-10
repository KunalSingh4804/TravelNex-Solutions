export class AIProvider {
  async generate(_moduleId, _payload) {
    throw new Error("AIProvider.generate must be implemented.");
  }
}

export class GeminiAIProvider extends AIProvider {
  constructor({ apiKey = "", model = "gemini-1.5-flash" } = {}) {
    super();
    this.apiKey = apiKey;
    this.model = model;
    this.endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:generateContent`;
  }

  async generate(moduleId, payload) {
    if (!this.apiKey) {
      throw new Error("Gemini API key is missing. Configure apiKey before using GeminiAIProvider.");
    }

    const prompt = buildGeminiPrompt(moduleId, payload);

    const response = await fetch(`${this.endpoint}?key=${this.apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    });

    if (!response.ok) {
      throw new Error(`Gemini request failed with status ${response.status}`);
    }

    const data = await response.json();
    return (
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response returned from Gemini."
    );
  }
}

export class MockTravelAIProvider extends AIProvider {
  async generate(moduleId, payload) {
    const destination = payload.destination || payload.city || payload.country || "your destination";
    const budget = payload.budget || "medium";
    const days = payload.days || "5";
    const month = payload.month || "November";

    const map = {
      tripPlanner: `Trip Plan for ${destination}:\nDay 1: Arrival, local orientation, and evening food walk.\nDay 2: Core sightseeing and cultural zone exploration.\nDay 3: Experience day with optional adventure activity.\nDay 4: Flexible day for shopping, cafes, and hidden spots.\nDay 5: Departure with optimized airport transfer window.`,
      destinationRecommendation: `Top matches based on your inputs: 1) Goa for beach + nightlife, 2) Manali for mountain adventure, 3) Jaipur for heritage immersion. Confidence: 87%.`,
      budgetPlanner: `Estimated ${days}-day ${budget} budget for ${destination}: Stay Rs 14,000, Local travel Rs 4,500, Activities Rs 5,200, Food Rs 6,000, Buffer Rs 3,000. Suggested total: Rs 32,700.`,
      packingChecklist: `Packing Checklist (${destination}): ID copies, weather-ready layers, comfortable shoes, charger + powerbank, medicines, toiletries, reusable bottle, daypack, and destination-specific essentials.`,
      chatbot: `Travel Assistant: For ${destination}, I recommend booking accommodation near central transit, keeping one flexible day, and reserving top attractions 3-5 days ahead.`,
      travelTips: `Smart Travel Tips: Travel on weekday mornings, pre-book intercity transport, keep digital + physical IDs, use local SIM/eSIM, and map emergency services before arrival.`,
      tripSummary: `Trip Summary: ${days}-day journey to ${destination} with balanced pacing, curated landmarks, food discovery slots, and optimized transfer windows for minimal downtime.`,
      bestTimeToVisit: `Best Time to Visit ${destination}: October to March for pleasant weather and outdoor exploration. Shoulder months often offer better prices and lower crowds.`,
      nearbyAttractions: `Nearby Attractions around ${destination}: Old town heritage walk, central viewpoint, local market district, nature reserve trail, and evening cultural performance venue.`,
      restaurants: `Restaurant Suggestions for ${destination}: 1) Local Kitchen House (regional cuisine), 2) Skyline Terrace (fusion + views), 3) Street Food Arcade (quick bites).`,
      visaGuide: `Visa Guide: Check passport validity (6+ months), destination-specific visa type, financial proofs, return ticket, accommodation proof, and travel insurance requirements.`,
      emergencyContacts: `Emergency Contacts: National emergency 112, nearest hospital helpdesk, local police station, embassy/consulate support line, and your travel insurance hotline.`,
    };

    return map[moduleId] || "Mock response generated successfully.";
  }
}

export const createTravelAIClient = ({ mode = "mock", apiKey = "", model } = {}) => {
  if (mode === "gemini") {
    return new GeminiAIProvider({ apiKey, model });
  }

  return new MockTravelAIProvider();
};

const buildGeminiPrompt = (moduleId, payload) => {
  const safePayload = JSON.stringify(payload, null, 2);

  return [
    "You are TravelNex AI assistant.",
    `Module: ${moduleId}`,
    "Generate concise, practical travel output.",
    "User payload:",
    safePayload,
  ].join("\n");
};
