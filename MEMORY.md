# MEMORY.md — Talk to Me 项目活跃状态追踪

> 此文件用于追踪项目的实时状态、已完成里程碑和当前阻塞项。每次会话结束前更新。

## 🏗️ Active Phase & Goal

**当前阶段:** Phase 1 — MVP 核心功能
**目标:** 实现极简双栏布局 + AI 流式对话 + 破冰快捷按钮，部署到 Vercel

## ✅ Completed Milestones

| # | 里程碑 | 完成时间 |
|---|--------|----------|
| — | (暂无) | — |

## 🔄 In-Progress

| 任务 | 状态 | 备注 |
|------|------|------|
| 工作区配置 (AGENTS.md + agent_docs) | 进行中 | 初始化 AI 指令文件 |

## 🚫 Blockers

- (暂无)

## 📝 Session Notes

- **2026-03-12:** 项目工作区初始化，生成 AGENTS.md 及 agent_docs 文档体系。

## 🔑 Key Decisions

| 决策 | 原因 |
|------|------|
| 使用 Dify.ai 作为 RAG 中枢 | 免费额度，开箱即用的知识库 + System Prompt 管理 |
| Vercel Edge Runtime 中转 API | 保护 API Key，利用边缘计算减少延迟 |
| 纯 Tailwind + Framer Motion | 零依赖 UI 库方针，极简且高性能 |
