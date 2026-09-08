import type { LlmConfigPayload } from '@/lib/messaging/protocol';

export interface LlmFormState {
  preset: string;
  baseUrl: string;
  model: string;
  apiKey: string;
  temperature: string;
}

export function createLlmFormState(config: LlmConfigPayload | null): LlmFormState {
  return config
    ? {
        preset: config.preset,
        baseUrl: config.baseUrl,
        model: config.model,
        apiKey: config.apiKey ?? '',
        temperature: config.temperature !== undefined ? String(config.temperature) : '',
      }
    : { preset: 'deepseek', baseUrl: '', model: '', apiKey: '', temperature: '' };
}
