# AgentTerminal

[![License](https://img.shields.io/badge/license-Apache--2.0-blue)](LICENSE)
![Platform](https://img.shields.io/badge/platform-Windows%20x64-blue)

面向 AI 编程 Agent 的本地终端管理工具。通过 MCP 统一执行命令，在同一窗口中查看多个 Agent 的终端输出、任务状态和运行统计。

[![AgentTerminal 概念短片](docs/media/agentterminal-concept.gif)](docs/media/agentterminal-concept.mp4)


目前适配 [Codex](https://github.com/openai/codex)、[Claude Code](https://github.com/anthropics/claude-code)、Google Antigravity IDE（反重力客户端）和 VS Code（Copilot Chat Agent）；[Gemini CLI](https://github.com/google-gemini/gemini-cli) 已按其配置格式适配，但未用真实 CLI 验证。[Grok](https://grok.com)、[OpenCode](https://github.com/anomalyco/opencode)、[OpenClaw](https://github.com/openclaw/openclaw)、[Hermes Agent](https://github.com/NousResearch/hermes-agent)、[Pi](https://github.com/earendil-works/pi)、[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 和腾讯 [WorkBuddy](https://www.workbuddy.cn/) 均尚未适配，不能视为已支持。

与侧重 API Provider 切换和 Agent 配置管理的 [CC Switch](https://github.com/farion1231/cc-switch) 定位不同，AgentTerminal 仅统一管理终端执行、交互、监控与统计，不提供 Provider、模型或 API 密钥的管理与切换，可与这类工具配合使用。使用时在配置中心完成接入即可，无需另装 IDE 插件。

接入与实测范围（Windows，2026-11-12）：

| 客户端 | 接入状态 | 已完成验证与边界 |
| --- | --- | --- |
| Codex CLI | 已适配 | 本机 0.167.0-alpha.4.1：MCP → Git Bash、strict 拦截原生 Bash、安装与卸载恢复已实测 |
| Claude Code CLI | 已适配 | 本机 1.0.84：用户级 MCP、strict 拦截原生 Bash并转用 MCP 成功 |
| [Claude Code for VS Code](https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code) | 共用 Claude 用户级 MCP / Hooks / Skill 接入 | 2.1.322：扩展日志确认 MCP 与 Hooks 已加载；扩展自带 claude.exe 实测原生 Bash 被拒绝、ToolSearch 发现工具、MCP 执行成功。尚未完成 VS Code 对话面板端到端验收 |
| Antigravity IDE（反重力） | 已适配（仅 MCP + 指令） | 写入 `~/.gemini/antigravity/mcp_config.json`（跟随软链）与 `~/.gemini/GEMINI.md` 托管区块；无 Hooks / Skill，`audit`、`strict` 自动退化为 `prefer`。隔离沙箱测试了安装与精确还原，尚未在 IDE 内做真实调用验收，安装后需重启 Antigravity |
| VS Code（Copilot Chat Agent） | 已适配（仅 MCP + 指令） | 写入用户目录 `mcp.json`（`servers`，stdio）与 `prompts/agentterminal.instructions.md`；无 Hooks / Skill，同样退化为 `prefer`。沙箱测试通过，尚未做 Copilot 对话端到端验收。与上方 Claude Code for VS Code 是两条独立接入 |
| Gemini CLI | 已按格式适配，未实测 | `~/.gemini/settings.json` 的 MCP 与 `BeforeTool` / `AfterTool` Hooks、`GEMINI.md`、Skill；本机未安装 Gemini CLI，仅沙箱测试 |
| Codex 桌面端 / IDE 扩展、Claude Code for Cursor | 尚未单独验收 | 不将 CLI 测试视为这些客户端的完整兼容性证明 |
| 上述其他 Agent | 未适配 | 尚无安装、Hooks 或真实命令联调保证 |

Claude 的接入模式决定行为：`prefer` 只引导使用 MCP；`audit` 记录原生工具事件，不接管其终端输出；`strict` 拦截已识别的原生 Shell 工具并引导改用 MCP。只有实际通过 AgentTerminal 执行的命令才显示流式终端。Read、Grep、Glob、Edit 等文件工具不会生成终端任务。

## 功能

- **终端监控**：实时输出、交互输入、退出码、任务取消和历史记录。
- **多 Agent 接入**：支持 Codex、Claude Code、Gemini CLI、Antigravity、VS Code 的接入与卸载（MCP、Hooks、Skill 或指令文件按各 Agent 能力提供），配置中心先选一次接入方式，再逐个 Agent 一键接入。
- **Shell 配置**：默认使用本机 Git Bash，可切换 PowerShell 或 CMD，自定义可执行文件路径。
- **运行统计**：按 Agent、Shell 和任务状态统计，支持 JSONL 导出及终端文本 Token 估算。
- **服务管理**：重复启动自动复用，支持重启服务和完全退出。
- **悬浮窗**：显示最新运行命令、实时耗时与流式输出；新命令结束后切回仍在运行的后台任务，无任务运行 10 秒后折叠为 20 × 60 小条，鼠标移上展开；可拖动、贴边吸附，多个 Agent 同时工作时并排显示，双击回到监控。
- **终端外观**：默认跟随 VS Code / Cursor 等 IDE 的终端主题与字体，也可在配置中心选择内置配色、字号和光标样式。
- **桌面窗口**：监控和配置两个 Tab，深色 / 浅色界面，可设置窗口置顶。

## 运行环境

- Windows x64
- Git for Windows
- 从源码运行：Node.js 22、pnpm 10
- 桌面端运行：WebView2；便携包已包含 Node.js
- 桌面端编译：额外需要 Rust 和 Visual Studio C++ 构建工具

Linux 和 macOS 尚未完成兼容性验证。

## 快速开始

### 使用桌面端

启动便携目录中的 `AgentTerminal.exe`，后台服务会自动启动。请保留整个目录。

在“配置中心”选择默认 Shell 和接入模式，安装 Agent 接入，然后重启对应 Agent 以加载配置。

Claude Code for VS Code 请安装 **Claude 接入**，需要统一执行命令时选择 `strict`。安装或更新后，在 VS Code 执行 **Developer: Reload Window**，再新建 Claude 对话，避免旧会话继续使用已缓存的工具与指令。工具采用延迟加载时，Agent 应先通过 ToolSearch 查找 `agentterminal`，再调用 `run` / `start`；可用“通过 AgentTerminal 执行 `printf terminal-test`”验证监控是否出现新任务。若仍无任务，先区分当前是文件操作、权限等待，还是 MCP 连接失败；详见[本机排查记录](docs/claude-local-diagnosis.md)。

已发布的便携包可在 [Releases](https://github.com/LIU-LIU-LIU/AgentTerminal/releases) 中下载；若暂无版本，可按下文自行构建。解压完整目录后运行，不要只复制 exe。

### 从源码运行

```powershell
pnpm install
pnpm build
pnpm start
```

打开命令输出的本机界面地址。服务在后台运行，重复执行 `pnpm start` 会显示已有服务地址，不会启动重复实例。

```powershell
pnpm stop       # 停止后台服务
pnpm run restart # 停止任务并重启后台服务，保留历史
```

更新源码后先运行 `pnpm build`，再运行 `pnpm run restart` 加载新版本。使用 `run restart` 可避免 pnpm 的 restart 快捷命令额外执行 stop / start 生命周期。若 PowerShell 执行策略限制 `pnpm.ps1`，可改用 `pnpm.cmd`。

### 窗口与后台服务

界面用于配置和监控，后台服务负责命令执行与历史存储。

| 操作 | 行为 |
| --- | --- |
| 关闭桌面窗口 | 收到系统托盘，后台服务和悬浮窗保持运行；单击托盘图标重新打开，右键可完全退出 |
| 重启服务 | 停止当前任务，重启后台服务并重新连接 |
| 完全退出 | 停止任务和后台服务，桌面端关闭窗口；浏览器页面显示已停止 |
| `pnpm stop` | 停止后台服务；已打开的其他界面失去连接 |

有运行任务时，界面会在重启或完全退出前提示确认。旧版本服务不支持正常停止接口时，命令行仅在确认没有运行任务后执行兼容停止。

## 开发与打包

```powershell
pnpm desktop           # 启动桌面开发环境，先完成 pnpm build
pnpm desktop:build     # 编译 Windows 桌面端
pnpm package:portable  # 生成 artifacts/ 下的完整便携目录
```

```powershell
pnpm test
pnpm --dir apps/ui test
```

技术栈：TypeScript、Node.js、SQLite、React、Tauri、xterm.js、node-pty。

工作目录概览：`apps/ui/` 为主界面与悬浮窗，`packages/runtime/` 负责终端运行与历史，`packages/` 下其余目录负责 Agent 接入；`tests/` 为测试，`scripts/` 为打包与发布脚本，`docs/` 为文档，`research/` 为调研复现脚本。命令默认在 Agent 当前工作目录执行，也可显式指定目录。

每次 push / PR 会自动构建前后端，并在 Windows、Linux、macOS 上运行测试。推送 `main` 后还会自动生成下一版本，每次发布 +0.1（次版本号加一、补丁号归零，如 `0.1.2 → 0.2.0 → 0.3.0`），测试并编译 Windows 桌面端，生成包含 Node.js 的完整便携 ZIP 和 SHA-256 校验文件，上传到 GitHub Release。标题自动使用 `AgentTerminal v版本号`，更新说明由 GitHub 根据合并的 PR、贡献者和提交比较自动生成。三平台测试不代表已提供三平台桌面包。

自动发布会同步各版本文件及 Rust 锁文件，构建成功后以机器人提交版本、创建标签，再发布；失败不推送版本提交。第一次发布采用当前尚未打标签的版本，以后按已有最高稳定标签递增次版本号（+0.1）；界面左下角的版本号在构建时取自 `apps/ui/package.json`；可在 Actions 手动重跑。也支持预先执行 `node scripts/prepare-release.mjs 0.2.0` 指定较大的版本，或手动推送版本一致的 `v*` 标签；预发布标签（如 `v0.2.0-beta.1`）会标记为预发布。其他分支不会自动发布。工作流需要仓库允许 `GITHUB_TOKEN` 写入内容；受保护的 `main` 若禁止机器人推送，需调整规则或采用手动标签发布。机器人通过内置令牌推送不会再次触发工作流，避免版本循环；自动说明仍需人工核实功能变化。

欢迎一起开发！大家都在用 AI 编程，无论你是手写代码还是借助 AI，都欢迎通过 [Issue](https://github.com/LIU-LIU-LIU/AgentTerminal/issues) 交流想法、反馈问题，或提交 [Pull Request](https://github.com/LIU-LIU-LIU/AgentTerminal/pulls)。请说明改动目的、复现或验证方式，一起把终端管理做好。

## 使用说明

- 只聚合通过 AgentTerminal 执行的命令，不自动接管其他客户端的全部原生终端。
- 显式指定 Shell 时，不会自动转换不同 Shell 的命令语法。
- Token 为终端文本估算，不代表模型 API 用量或账单。
- 默认数据目录为 `~/.agentterminal`，可用 `AGENT_TERMINAL_HOME` 指定。
- 安装器记录程序绝对路径。移动便携目录前先卸载 Agent 接入，再从新位置安装。

更多说明见[使用指南](docs/usage.md)。

## 许可证

本项目采用 [Apache License 2.0](LICENSE)，允许商用、修改与再分发，需遵守许可证中的署名和通知保留要求。
