import { getApiUrl } from "../utils/api";

export async function getCareerRecommendations(skills: string[], interests: string[]) {
  try {
    const response = await fetch(getApiUrl("/api/gemini/career"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skills, interests }),
    });
    
    const data = await response.json();
    if (!response.ok) {
      if (data.fallback && data.data) {
        return data.data;
      }
      throw new Error(data.error || `HTTP error! status: ${response.status}`);
    }
    return data;
  } catch (error) {
    console.error("Client Career Recommendations Error:", error);
    return [
      {
        title: "African Tech Pioneer",
        description: "Leap into software development or AI engineering focusing on local payment integrations like M-Pesa.",
        recommendedSkills: ["Python", "JavaScript", "Fintech API"]
      },
      {
        title: "Renewable Energy Strategist",
        description: "Design and implement solar grid micro-networks across East and West Africa corridors.",
        recommendedSkills: ["Electrical Engineering", "Project Management", "Solar Yield Optimization"]
      },
      {
        title: "Digital Trade Specialist",
        description: "Lead regional trade, market entry, and supply chain logistics in the Luanda and Lindi corridors.",
        recommendedSkills: ["Supply Chain", "Cross-Border Trade", "Marketing Analytics"]
      }
    ];
  }
}

export async function getMentorAdvice(message: string, context: any) {
  try {
    const response = await fetch(getApiUrl("/api/gemini/mentor"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, context }),
    });

    const data = await response.json();
    if (!response.ok) {
      if (data.fallback && data.text) {
        return data.text;
      }
      throw new Error(data.error || `HTTP error! status: ${response.status}`);
    }
    return data.text;
  } catch (error) {
    console.error("Client Mentor Advice Error:", error);
    return "I am currently syncing with local hubs, Apprentice. Keep honing your grit, discipline, and hard work! To enable full active AI coaching, make sure your GEMINI_API_KEY is configured in your AI Studio secrets panel.";
  }
}
