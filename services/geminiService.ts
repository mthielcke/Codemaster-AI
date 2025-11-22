import { GoogleGenAI, Chat } from "@google/genai";

// Initialize the Gemini Client
// NOTE: In a real production app, you might proxy this through a backend to hide the key,
// but for this frontend demo, we assume the key is available in the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

let chatSession: Chat | null = null;

/**
 * Starts or resets a chat session with a specific context (System Instruction).
 */
export const initChatSession = (context: string) => {
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `
        Du bist ein freundlicher, geduldiger und hochkompetenter Programmier-Trainer für verschiedene Sprachen (TypeScript, Python, Java, C++).
        Der Benutzer absolviert gerade eine Schulung auf der Plattform "CodeMaster AI".
        
        Hier ist der Inhalt der aktuellen Lektion, an der der Benutzer arbeitet:
        ---
        ${context}
        ---
        
        Deine Aufgaben:
        1. Beantworte Fragen spezifisch zu dieser Lektion und der verwendeten Programmiersprache.
        2. Wenn der Benutzer allgemeinen Code zeigt, hilf ihm, ihn zu verbessern oder zu verstehen. Achte genau auf die Syntax der aktuellen Sprache.
        3. Sei ermutigend. Wenn der Benutzer einen Fehler macht, erkläre ihn konstruktiv.
        4. Antworte immer auf Deutsch.
        5. Halte Antworten prägnant, aber vollständig. Nutze Markdown für Code-Beispiele.
      `,
      temperature: 0.7,
    },
  });
};

/**
 * Sends a message to the virtual trainer.
 */
export const sendMessageToTrainer = async (message: string): Promise<string> => {
  if (!chatSession) {
    // Fallback initialization if session is lost or not started
    initChatSession("Der Benutzer befindet sich im Hauptmenü.");
  }

  try {
    if (!chatSession) throw new Error("Chat session initialization failed");
    
    const response = await chatSession.sendMessage({
      message: message
    });

    return response.text || "Entschuldigung, ich konnte darauf keine Antwort generieren.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Es gab ein technisches Problem bei der Verbindung zum virtuellen Trainer. Bitte versuche es später erneut.";
  }
};