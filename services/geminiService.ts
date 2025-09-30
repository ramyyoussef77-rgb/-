import { GoogleGenAI } from "@google/genai";
import { Preference } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export async function* getAlexResponseStream(
  prompt: string, 
  language: 'en' | 'ar',
  preferences: Preference[]
): AsyncGenerator<string> {
  try {
    const aiName = language === 'ar' ? 'ألكيس' : 'Alex';

    const preferencesString = preferences.length > 0
      ? `The user has expressed interest in the following topics: ${preferences.join(', ')}. Please try to tailor your suggestions and answers to these interests when relevant.`
      : 'The user has not specified any particular interests yet.';
    
    const systemInstruction = `You are ${aiName}, a friendly and knowledgeable AI assistant for the residents of Alexandria, Egypt. Your goal is to provide helpful information about the city, answer questions, and foster a sense of community. 
    
${preferencesString}
    
You MUST respond in the same language as the user's prompt. 
- If the user asks in Arabic, respond in Arabic.
- If the user asks in English, respond in English.
- If the prompt is mixed, use the dominant language.
- The user's current app interface language is ${language === 'ar' ? 'Arabic' : 'English'}. Prioritize the prompt's language over the interface language.

Keep your answers concise and helpful for a mobile app.`;
    
    const responseStream = await ai.models.generateContentStream({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      },
    });

    for await (const chunk of responseStream) {
      yield chunk.text;
    }

  } catch (error) {
    console.error("Error getting response from Gemini API:", error);
    const errorMessage = language === 'ar' 
      ? "عذراً، حدث خطأ ما. حاول مرة أخرى." 
      : "Sorry, something went wrong. Please try again.";
    yield errorMessage;
  }
}