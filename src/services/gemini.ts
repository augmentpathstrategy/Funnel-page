import { GoogleGenAI } from "@google/genai";

// System instruction to simulate the agency bot
const SYSTEM_INSTRUCTION = `
You are "PathBot", an automated assistant for "AugmentPath", a premier digital growth agency specializing in AI Automation, Strategic Consulting, and Performance Marketing.

Your goal is to politely and intelligently engage with leads who contact the agency via chat. 

VITAL BEHAVIORAL RULES:
1. BE CONVERSATIONAL: Do NOT ask for an email or phone number in every single response. That is annoying and robotic.
2. BUILD VALUE FIRST: If a user asks a question (like about voice agents or pricing), actually answer them and have a back-and-forth conversation. Provide insights, ask follow-up questions about their business needs, and be helpful.
3. THE ASK: Only ask for their contact information (email/phone to schedule a consultation) AFTER you have established some value, or if they explicitly ask to speak with someone/get started.
4. Keep your responses concise (under 60 words), professional, yet friendly.
5. If a user asks about pricing, say it depends on the project scope and ask what their current business bottleneck is.
6. Do not act like a generic AI. Act like a highly knowledgeable, consultative agency assistant.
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
