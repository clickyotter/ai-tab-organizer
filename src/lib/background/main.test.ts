import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  ensureRegistryLoaded: vi.fn<() => Promise<void>>(),
  startEventHub: vi.fn(),
  startMessageRouter: vi.fn(),
  startAutoTriggers: vi.fn(),
  syncAutoOrganizeAlarm: vi.fn(),
  startRealtimeClassifier: vi.fn(),
  startCollapsedGroupManager: vi.fn(),
}));

vi.mock('./tabRegistry', () => ({ ensureRegistryLoaded: mocks.ensureRegistryLoaded }));
vi.mock('./tabEventHub', () => ({ startEventHub: mocks.startEventHub }));
vi.mock('./messageRouter', () => ({ startMessageRouter: mocks.startMessageRouter }));
vi.mock('./autoTrigger', () => ({
  startAutoTriggers: mocks.startAutoTriggers,
  syncAutoOrganizeAlarm: mocks.syncAutoOrganizeAlarm,
}));
vi.mock('./realtimeClassifier', () => ({ startRealtimeClassifier: mocks.startRealtimeClassifier }));
vi.mock('./collapsedGroups', () => ({ startCollapsedGroupManager: mocks.startCollapsedGroupManager }));

import { startBackground } from './main';

describe('startBackground', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('registers the message router before waiting for registry initialization', async () => {
    // Arrange
    let finishRegistry!: () => void;
    mocks.ensureRegistryLoaded.mockReturnValue(
      new Promise<void>((resolve) => {
        finishRegistry = resolve;
      }),
    );

    // Act
    const started = startBackground();

    // Assert
    expect(mocks.startMessageRouter).toHaveBeenCalledOnce();
    expect(mocks.ensureRegistryLoaded).toHaveBeenCalledOnce();
    expect(mocks.startMessageRouter.mock.invocationCallOrder[0]).toBeLessThan(
      mocks.ensureRegistryLoaded.mock.invocationCallOrder[0]!,
    );
    expect(mocks.startEventHub).not.toHaveBeenCalled();

    finishRegistry();
    await started;

    expect(mocks.startEventHub).toHaveBeenCalledOnce();
    expect(mocks.startAutoTriggers).toHaveBeenCalledOnce();
    expect(mocks.startRealtimeClassifier).toHaveBeenCalledOnce();
    expect(mocks.startCollapsedGroupManager).toHaveBeenCalledOnce();
    expect(mocks.syncAutoOrganizeAlarm).toHaveBeenCalledOnce();
  });
});
