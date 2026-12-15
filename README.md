# gcrelay-demo

`gcrelay-demo` 是为 **gcrelay（GitHub ↔ CNB CI 与 Issue AI 智能助手中继网关）** 设计的官方公开体验沙盒仓库。

无需克隆代码、无需配置任何个人 Token，你可以直接在 GitHub 网页完成下面 4 步，亲手感知平台的核心能力：

| 体验场景 | 推荐操作（支持 GitHub 网页直改提 PR） | 预期效果 |
|---|---|---|
| **1. Go 后端路径分流 CI** | [在线编辑 `backend/calc.go`](https://github.com/eryajf/gcrelay-demo/edit/main/backend/calc.go) 并提 PR | 仅触发 `demo-backend`（`CNB / Go Backend`），不触发前端 CI；故意改坏运算可体验**失败日志直写 Check Run** |
| **2. 前端路径分流 CI** | [在线编辑 `frontend/src/greeting.ts`](https://github.com/eryajf/gcrelay-demo/edit/main/frontend/src/greeting.ts) 并提 PR | 仅触发 `demo-frontend`（`CNB / Frontend`）；若同时改动前后端，两条流水线将在 CNB 并行执行 |
| **3. 文档改动跳过 CI** | [在线编辑 `docs/sandbox-notes.md`](https://github.com/eryajf/gcrelay-demo/edit/main/docs/sandbox-notes.md) 并提 PR | 命中 `paths_ignore` 规则，自动跳过构建节省算力 |
| **4. PR 评论指令重跑** | 在自己提交的 PR 下评论 `/cnb-ci`、`/cnb-ci demo-backend` 或 `/cnb-ci failed` | 官方体验仓自动放行 PR 作者本人评论重跑，gcrelay 控制台实时推送 SSE 进度 |
| **5. Issue AI 自动分析与 `@机器人`** | [一键新建测试 Issue](https://github.com/eryajf/gcrelay-demo/issues/new/choose) | 新建 Issue 即自动 👀 回执并检索历史种子 Issue 回复；评论区随时可 `@机器人 查相似` / `@机器人 总结一下` |

---

## 仓库结构

```text
gcrelay-demo/
├── backend/                     # Go 极简计算服务（零外部依赖，测试 < 3 秒）
│   ├── go.mod
│   ├── calc.go
│   └── calc_test.go
├── frontend/                    # TypeScript 极简前端模块（零依赖，Node 22 原生运行）
│   ├── package.json
│   ├── tsconfig.json
│   ├── scripts/check.mjs
│   └── src/
│       ├── greeting.ts
│       └── greeting.test.ts
├── docs/
│   └── sandbox-notes.md         # 仅改文档验证 paths_ignore 跳过 CI
└── .github/
    ├── PULL_REQUEST_TEMPLATE.md
    ├── ISSUE_TEMPLATE/
    └── workflows/cleanup-sandbox.yml
```

## 配套 CNB 隔离执行仓库

- **CNB CI + NPC 执行仓库**：<https://cnb.cool/znb/examples/gcrelay-demo>（公开仓库，2C4G 轻量规格，包含 `api_trigger_demo_backend`、`api_trigger_demo_frontend`、`api_trigger_demo_quality` 与 `api_trigger_issue_ai` 流水线）
- 在 GitHub PR 的 Check Run 点击 **Details** 可直接跳转到 CNB 构建日志；在 gcrelay 控制台「仓库管理」中也可只读观摩本仓库的路由规则与 `.cnb.yml` 配置。

## 沙盒使用说明

- 为避免体验仓长期堆积测试数据，仓库内置定时清理任务，会自动礼貌关闭超过 **72 小时无活动** 的测试 PR 与非 `seed-knowledge` 标签的测试 Issue。
- 请勿在体验仓提交无关大文件或恶意脚本；单用户每小时 / 每日触发次数受平台频控保护。
