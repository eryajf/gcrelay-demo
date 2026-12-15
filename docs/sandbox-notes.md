# Sandbox Notes（验证 `paths_ignore` 跳过构建）

本文件用于演示 **gcrelay 路径过滤（`paths` / `paths_ignore`）** 能力：

- 当你的 PR **仅修改 `docs/**` 或 `*.md`** 时：
  - `demo-backend`（`paths: ["backend/**"]`）自动跳过；
  - `demo-frontend`（`paths: ["frontend/**"]`）自动跳过；
  - `demo-quality`（`paths_ignore: ["docs/**", "*.md"]`）自动跳过，不会消耗任何 CNB 构建核时。

你可以在 GitHub 网页直接在此文件末尾追加一行笔记并提 PR，观察 GitHub Check Run 直接回报跳过状态。
