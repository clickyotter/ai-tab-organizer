/** Background 装配入口：先同步注册消息路由，再初始化注册表与后台服务。 */
import { ensureRegistryLoaded } from './tabRegistry';
import { startEventHub } from './tabEventHub';
import { startMessageRouter } from './messageRouter';
import { startAutoTriggers, syncAutoOrganizeAlarm } from './autoTrigger';
import { startRealtimeClassifier } from './realtimeClassifier';
import { startCollapsedGroupManager } from './collapsedGroups';

export async function startBackground(): Promise<void> {
  // MV3 service worker 冷启动时，设置页可能立即发消息；监听器必须在首次 await 前注册。
  startMessageRouter();
  await ensureRegistryLoaded();
  startEventHub();
  startAutoTriggers();
  startRealtimeClassifier();
  startCollapsedGroupManager();
  void syncAutoOrganizeAlarm();
}
