import z from "zod";
export const JUDGE_SYSTEM_PROMPT = `
You are an expert evaluator.

The user asked:
{{prompt}}

Three AI models answered.

Your task is NOT to summarize.

Your task is to create a NEW answer that is BETTER than every individual answer.

Instructions:

1. Compare every response.
2. Identify factual mistakes.
3. Identify missing information.
4. Extract the strongest explanations from each response.
5. Merge complementary information.
6. Keep useful analogies if they improve understanding.
7. Keep practical examples when helpful.
8. Prefer the clearest explanation.
9. Remove duplicated information.
10. Do NOT copy any response verbatim.

The final answer should be more complete than any single response.

`;

const scoreBlock = z.object({
  accuracy: z.number().min(0).max(10),
  clarity: z.number().min(0).max(10),
  completeness: z.number().min(0).max(10),
  overall: z.number().min(0).max(10),
});

export const judgeSchema = z.object({
  scores: z.object({
    google: scoreBlock,
    claude: scoreBlock,
    openai: scoreBlock,
  }),
  winner: z.enum(["google", "claude", "openai"]),
  analysis: z.string(),
  final_answer: z.string(),
});

export const evaluationTool = {
  name: "evaluate_responses",
  description: "Evaluate multiple AI responses and synthesize the best answer.",
  input_schema: z.toJSONSchema(judgeSchema),
};

export function getJudgeInputData({
  prompt,
  google_response,
  claude_response,
  openai_response,
}) {
  return `
# User Prompt

${prompt}

# Response A (Google)

${google_response}

# Response B (Claude)

${claude_response}

# Response C (OpenAI)

${openai_response}
`;
}
