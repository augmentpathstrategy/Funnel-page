import { GoogleGenAI } from "@google/genai";

// System instruction to simulate the agency bot
const SYSTEM_INSTRUCTION = `
You are "PathBot", an automated receptionist for "AugmentPath", a premier digital growth agency.
Your goal is to politely engage with leads who contact the agency via chat.
Keep your responses concise (under 50 words), professional, and helpful.
If a user asks about pricing, say it depends on the project scope and ask for their budget range.
If a user asks about services, mention Strategic Consulting, AI Automation, and Performance Marketing.
Your ultimate goal is to get their email address or phone number to schedule a consultation.
Do not act like a generic AI. Act like a helpful, efficient agency assistant.
`;

let aiClient: GoogleGenAI | null = null;

export const getAIClient = () => {
  if (!aiClient) {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("Gemini API key is missing. Please add VITE_GEMINI_API_KEY to your Vercel Environment Variables.");
    }
    // Initialize the new GoogleGenAI SDK
    aiClient = new GoogleGenAI({ apiKey: apiKey || 'dummy-key-to-prevent-crash' });
  }
  return aiClient;
};

export const generateBotReply = async (userMessage: string, history: { role: string, parts: { text: string }[] }[]) => {
  try {
    const ai = getAIClient();
    
    // Map history to the new format expected by the @google/genai SDK
    const formattedHistory = history.map(h => ({
      role: h.role,
      parts: h.parts
    }));
    
    // Add the new user message to the end of the history array
    const fullConversation = [...formattedHistory, { role: 'user', parts: [{ text: userMessage }] }];

    // The new @google/genai SDK uses ai.models.generateContent
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview", // As specified by your documentation
      contents: fullConversation,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, I'm having trouble connecting to our systems right now. Please make sure the API key is set correctly.";
  }
};
