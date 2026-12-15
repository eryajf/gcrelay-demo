## 体验清单（官方体验沙盒 PR）

- [ ] 观察 GitHub Check Run 自动创建并由 gcrelay 中继至 CNB 执行（2C4G 轻量环境）
- [ ] 打开 gcrelay 控制台「实时任务台」观看 SSE 实时进度与日志抽屉
- [ ] 尝试在当前 PR 评论区回复以下指令触发重跑（体验仓允许 PR 作者本人直接触发）：
  - `/cnb-ci`（重跑所有匹配路由）
  - `/cnb-ci demo-backend`（定向重跑 Go 后端路由）
  - `/cnb-ci demo-frontend`（定向重跑前端路由）
  - `/cnb-ci failed`（仅重跑上次失败的路由）
