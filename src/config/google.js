import { GoogleGenAI } from "@google/genai";

export const googleClient = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const googleConfig = {
  model: "gemini-2.5-flash",
};

export async function google(prompt = "") {
  const response = await googleClient.models.generateContent({
    model: googleConfig.model,
    contents: prompt,
  });
  return response.text;
}
