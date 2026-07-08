import { Anthropic } from "@anthropic-ai/sdk";

export const claudeClient = new Anthropic({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api",
});

export const claudeConfig = {
  model: "anthropic/claude-3-haiku",
  maxTokens: 1024,
};

export async function claude(prompt = "") {
  const message = await claudeClient.messages.create({
    max_tokens: claudeConfig.maxTokens,
    messages: [{ role: "user", content: prompt }],
    model: claudeConfig.model,
  });

  for (const block of message.content) {
    if (block.type === "text") {
      return block.text;
    }
  }
}
