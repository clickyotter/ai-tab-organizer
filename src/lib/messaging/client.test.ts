import { afterEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  sendMessage: vi.fn(),
}));

vi.mock('wxt/browser', () => ({
  browser: { runtime: { sendMessage: mocks.sendMessage } },
}));

import { sendRequest } from './client';

describe('sendRequest', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  it('rejects when the background does not respond before the requested timeout', async () => {
    // Arrange
    vi.useFakeTimers();
    mocks.sendMessage.mockReturnValue(new Promise(() => undefined));

    // Act
    const request = sendRequest({ type: 'getLlmUsage' }, { timeoutMs: 20_000 });
    const rejection = expect(request).rejects.toThrow('后台无响应，请重新加载插件后重试');
    await vi.advanceTimersByTimeAsync(20_000);

    // Assert
    await rejection;
  });
});
