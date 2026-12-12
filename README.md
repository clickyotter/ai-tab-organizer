<img src="public/icon/128.png" alt="" width="72">

# AI Tab Organizer

在浏览器侧边栏整理标签页。先预览每个页面会被放进哪一组，手动纠正一次，同一域名下次就能沿用你的选择。

[下载 Chrome / Firefox 压缩包](https://github.com/clickyotter/ai-tab-organizer/releases/latest) · [本地模型说明](docs/local-model-guide.md) · [提交问题](https://github.com/clickyotter/ai-tab-organizer/issues)

## 第一次整理

| 浏览器 | 安装步骤 |
| --- | --- |
| Chrome / Edge | 下载 `chrome.zip` 结尾的包并解压。打开 `chrome://extensions` 或 `edge://extensions`，启用开发者模式，选择「加载已解压的扩展程序」，定位到包含 `manifest.json` 的目录。 |
| Firefox | 下载 `firefox.zip` 结尾的包，在 `about:debugging#/runtime/this-firefox` 临时加载。重启后需要重新加载。 |

1. 先打开几个公开页面，点扩展图标打开侧栏。用「按域名分组」试一次，无需 API Key。
2. 需要按主题分组时，在设置的「AI 模型」中选择服务商，核对地址和模型后点击「授权并保存」及「测试连接」。
3. 返回侧栏，选择「AI 整理」。预览中可取消勾选或修改分类。确认后再看浏览器标签组是否符合预期。
4. 需要自动整理时，再打开实时归类、定时整理或未分组数量阈值。`Alt+Shift+O` 可触发当前窗口的整理命令。

## 如何选择分类方式

| 方式 | 适合什么情况 | 数据去向 |
| --- | --- | --- |
| 域名与规则 | 固定工作站点、离线场景 | 浏览器本地 |
| Ollama / LM Studio | 希望语义归类留在自己的设备 | 你配置的本机接口，常见地址为 `http://localhost:11434/v1` 或 `http://localhost:1234/v1` |
| 云端模型 | 复用已有的兼容 API | 配置的服务商，按其计费和数据政策处理 |

模型分类会将标签标题和网址发送给所选端点，网址可能包含敏感查询参数。处理内部页面前请检查服务地址和授权范围。扩展按需申请目标域名权限，配置、快照和分类缓存保留在浏览器。分享设置备份前请先检查密钥。

## 日常操作与排错

- 列表、域名、分类三种视图支持搜索和批量操作。清理重复或非活跃标签前会创建快照。
- 分类不合适时，在预览中修正类别，并检查域名规则。模型批次失败时会回退到规则分类。
- 本机连接失败时，先确认服务正在运行、模型已加载，再核对端口、`/v1` 路径和扩展的端点授权。

## 开发

按照 [package.json](package.json) 使用 pnpm 11.10.0，CI 使用 Node.js 22。在仓库根目录运行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

提交前运行 `pnpm compile`、`pnpm lint` 和 `pnpm test`。`pnpm build` 生成 `.output/chrome-mv3`，`pnpm zip` 和 `pnpm zip -b firefox` 生成分发包。

从 [后台入口](src/entrypoints/background.ts) 跟踪事件，经 [整理逻辑](src/lib/organizer) 进入 [模型客户端](src/lib/llm)。权限与快捷键在 [WXT 配置](wxt.config.ts) 中声明。

反馈请附浏览器版本、分组方式与脱敏后的最小复现。请勿上传完整浏览历史或 API Key。

原项目说明标注 MIT，仓库根目录暂未附独立许可文本。
