import { GoogleGenerativeAI } from "@google/generative-ai";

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

let aiClient: GoogleGenerativeAI | null = null;

export const getAIClient = () => {
  if (!aiClient) {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("Gemini API key is missing. Please add VITE_GEMINI_API_KEY to your Vercel Environment Variables.");
    }
    aiClient = new GoogleGenerativeAI(apiKey || 'dummy-key-to-prevent-crash');
  }
  return aiClient;
};

export const generateBotReply = async (userMessage: string, history: { role: string, parts: { text: string }[] }[]) => {
  try {
    const ai = getAIClient();
    
    // Using gemini-1.5-flash-latest to ensure availability and avoid 404 errors in some regions
    const model = ai.getGenerativeModel({ 
      model: 'gemini-1.5-flash-latest',
      systemInstruction: SYSTEM_INSTRUCTION
    });
    
    const chat = model.startChat({
      history: history,
      generationConfig: {
        temperature: 0.7,
      }
    });

    const result = await chat.sendMessage(userMessage);
    return result.response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, I'm having trouble connecting to our systems right now. Please make sure the API key is set correctly.";
  }
};
