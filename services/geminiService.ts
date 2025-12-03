import { GoogleGenAI } from "@google/genai";
import { UserProfile } from "../types";

const createClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
};

export const generateWelcomeMessage = async (profile: UserProfile): Promise<string> => {
  const ai = createClient();
  
  if (!ai) {
    // Fallback if no API key is present
    return `Welcome to BAE, ${profile.name}! We're excited to curate the best ${profile.interests.join(', ')} items for you.`;
  }

  try {
    const prompt = `
      Create a short, witty, and personalized welcome message (max 2 sentences) for a new user named ${profile.name}.
      They are ${profile.age} years old, identify as ${profile.gender}, and are interested in: ${profile.interests.join(', ')}.
      The app name is "BAE". Make them feel stylish and excited.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Welcome to BAE! Get ready to discover styles you love.";
  } catch (error) {
    console.error("Error generating welcome message:", error);
    return `Welcome, ${profile.name}! Your personalized store is ready.`;
  }
};