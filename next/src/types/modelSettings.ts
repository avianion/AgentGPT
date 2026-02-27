import { type Language } from "../utils/languages";

export const [GPT_35_TURBO, GPT_35_TURBO_16K, GPT_4] = [
  "gpt-3.5-turbo" as const,
  "gpt-3.5-turbo-16k" as const,
  "gpt-4" as const,
];

// Avian models (OpenAI-compatible via https://api.avian.io/v1)
export const [
  AVIAN_DEEPSEEK_V3_2,
  AVIAN_KIMI_K2_5,
  AVIAN_GLM_5,
  AVIAN_MINIMAX_M2_5,
] = [
  "deepseek/deepseek-v3.2" as const,
  "moonshotai/kimi-k2.5" as const,
  "z-ai/glm-5" as const,
  "minimax/minimax-m2.5" as const,
];

export const GPT_MODEL_NAMES = [GPT_35_TURBO, GPT_35_TURBO_16K, GPT_4];
export const AVIAN_MODEL_NAMES = [
  AVIAN_DEEPSEEK_V3_2,
  AVIAN_KIMI_K2_5,
  AVIAN_GLM_5,
  AVIAN_MINIMAX_M2_5,
];
export const ALL_MODEL_NAMES = [...GPT_MODEL_NAMES, ...AVIAN_MODEL_NAMES];

export type GPTModelNames =
  | "gpt-3.5-turbo"
  | "gpt-3.5-turbo-16k"
  | "gpt-4"
  | "deepseek/deepseek-v3.2"
  | "moonshotai/kimi-k2.5"
  | "z-ai/glm-5"
  | "minimax/minimax-m2.5";

export const MAX_TOKENS: Record<GPTModelNames, number> = {
  "gpt-3.5-turbo": 4000,
  "gpt-3.5-turbo-16k": 16000,
  "gpt-4": 4000,
  "deepseek/deepseek-v3.2": 65000,
  "moonshotai/kimi-k2.5": 8000,
  "z-ai/glm-5": 16000,
  "minimax/minimax-m2.5": 16000,
};

export interface ModelSettings {
  language: Language;
  customApiKey: string;
  customModelName: GPTModelNames;
  customTemperature: number;
  customMaxLoops: number;
  maxTokens: number;
}
