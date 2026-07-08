export const MODEL = {
  google: {
    id: "gemini-2.5-flash",
    provider: "google",
    maxTokens: 8192,
  },
  claude: {
    id: "anthropic/claude-3-haiku",
    provider: "anthropic",
    maxTokens: 1024,
  },
  openai: {
    id: "openai/gpt-4o-mini",
    provider: "openai",
    maxTokens: 8192,
  },
  judge: {
    id: "anthropic/claude-3-haiku",
    provider: "openai",
    temperature: 0,
  },
};
