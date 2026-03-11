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
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return aiClient;
};

export const generateBotReply = async (userMessage: string, history: { role: string, parts: { text: string }[] }[]) => {
  try {
    const ai = getAIClient();
    
    // Using the flash preview model for speed
    const model = 'gemini-3-flash-preview';
    
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      history: history // Pass previous history to maintain context
    });

    const result = await chat.sendMessage({ message: userMessage });
    return result.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, I'm having trouble connecting to our scheduling system right now. Please try again in a moment.";
  }
};