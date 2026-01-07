
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getBookAISummary = async (title: string, author: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a concise, engaging summary of the book "${title}" by ${author}. Highlight the main themes and why someone should read it. Limit to 3 sentences.`,
      config: {
        temperature: 0.7,
        topP: 0.8,
      }
    });
    return response.text || "Summary unavailable at this moment.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The AI librarian is currently busy. Please try again later.";
  }
};
