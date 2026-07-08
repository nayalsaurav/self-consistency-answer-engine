import { OpenAI } from "openai";

export const openaiClient = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

export const openaiConfig = {
  model: "openai/gpt-4o-mini",
  judgeModel: "gpt-4o-mini",
  temperature: 0,
};

export async function openai(prompt = "") {
  const response = await openaiClient.responses.create({
    model: openaiConfig.model,
    input: prompt,
  });
  return response.output_text;
}
