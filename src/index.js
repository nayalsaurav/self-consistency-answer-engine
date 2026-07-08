import "dotenv/config";
import { zodTextFormat } from "openai/helpers/zod";
import z from "zod";
import { openaiClient, openaiConfig, openai } from "./config/openai.js";
import { claude, claudeClient, claudeConfig } from "./config/anthropic.js";
import { google } from "./config/google.js";
import {
  evaluationTool,
  getJudgeInputData,
  JUDGE_SYSTEM_PROMPT,
  judgeSchema,
} from "./lib/utils.js";
import { MODEL } from "./config/model.js";

async function main(prompt = "") {
  try {
    const [google_response, claude_response, openai_response] =
      await Promise.all([google(prompt), claude(prompt), openai(prompt)]);

    const result = await claudeClient.messages.create({
      model: MODEL.judge.id,
      max_tokens: 2048,
      system: JUDGE_SYSTEM_PROMPT.replace("{{prompt}}", prompt),
      messages: [
        {
          role: "user",
          content: getJudgeInputData({
            prompt,
            google_response,
            claude_response,
            openai_response,
          }),
        },
      ],
      tools: [evaluationTool],
      tool_choice: { type: "tool", name: "evaluate_responses" },
      temperature: 0,
    });

    const toolUse = result.content.find((b) => b.type === "tool_use");
    const parsed = judgeSchema.safeParse(toolUse?.input);

    if (!parsed.success) {
      console.error("Judge returned invalid shape:", parsed.error.format());
      return;
    }

    console.log(parsed.data);
  } catch (error) {
    console.log(error);
  }
}

main("whats 2+2");
