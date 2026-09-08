import { describe, expect, it } from 'vitest';

import { createLlmFormState } from './llmForm';

describe('createLlmFormState', () => {
  it('returns an editable empty form when no saved config exists', () => {
    // Arrange / Act
    const state = createLlmFormState(null);

    // Assert
    expect(state).toEqual({
      preset: 'deepseek',
      baseUrl: '',
      model: '',
      apiKey: '',
      temperature: '',
    });
  });

  it('maps a saved config into text input values', () => {
    // Arrange / Act
    const state = createLlmFormState({
      preset: 'custom',
      baseUrl: 'https://example.com/v1',
      model: 'example-model',
      apiKey: 'secret',
      temperature: 0.2,
    });

    // Assert
    expect(state).toEqual({
      preset: 'custom',
      baseUrl: 'https://example.com/v1',
      model: 'example-model',
      apiKey: 'secret',
      temperature: '0.2',
    });
  });
});
