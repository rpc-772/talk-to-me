# AGENTS.md — Talk to Me (AI PM 数字分身主页)

> **Master Plan** — 所有 AI 助手必须首先阅读此文件，获取项目上下文和当前任务。

## 项目概述 (Project Overview)

- **产品名称:** Talk to Me
- **一句话描述:** AI 产品经理彭城的数字分身个人主页，通过实时 RAG 对话展示整合能力与人格特质。
- **口号:** "别只看干巴巴的简历，来和我的数字分身聊聊产品、足球与旅行。"
- **技术路径:** A — Vibe-coder (AI 主导开发，用户引导和测试)
- **开发周期:** 48 小时
- **预算:** $0 (完全依赖各平台 Free Tier)

## 技术栈 (Tech Stack)

| 层级 | 技术 | 职责 |
|------|------|------|
| 表现层 (UI) | Next.js 14 (App Router) + Tailwind CSS + Framer Motion | 响应式双栏布局、打字机效果 |
| 逻辑层 (API) | Vercel Edge Runtime | 隐藏 API Key，流式通信中转 |
| 认知层 (AI) | Dify.ai (RAG 中枢) + 通义千问 | 知识库挂载，System Prompt 人设注入 |
| 部署 | Vercel (Hobby Plan) | 零成本部署，.vercel.app 子域名 |
| 图标 | Lucide Icons | 唯一允许的第三方 UI 库 |

## 项目结构 (Project Structure)

```
talk-to-me/
├── AGENTS.md                    ← 主计划（本文件）
├── MEMORY.md                    ← 活跃状态追踪
├── REVIEW-CHECKLIST.md          ← 代码审查清单
├── agent_docs/                  ← 详细文档
│   ├── tech_stack.md
│   ├── code_patterns.md
│   ├── project_brief.md
│   ├── product_requirements.md
│   ├── testing.md
│   └── resources.md
├── .github/
│   └── copilot-instructions.md  ← GitHub Copilot 配置
├── app/
│   ├── api/
│   │   └── chat/route.ts       # Dify API 后端中转（Edge Runtime）
│   ├── components/
│   │   ├── Card.tsx             # 左侧个人名片组件
│   │   ├── ChatWindow.tsx       # 右侧对话窗口组件
│   │   └── MessageList.tsx      # 消息气泡渲染
│   ├── layout.tsx               # 全局布局（Dark Mode 主题）
│   └── page.tsx                 # 主页面入口（双栏布局）
├── lib/
│   └── dify-client.ts           # 封装 Dify API 请求工具
├── public/                      # 静态资源（头像等）
├── .env.local                   # 环境变量（不提交到 Git）
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## 🎨 设计系统 (Design System)

- **背景:** #000000 (深邃黑)
- **主文字:** #FFFFFF (纯白)
- **次要文字/边框:** #27272A (锌灰)
- **风格关键词:** 极致简约、科技感、高对比度、黑客风
- **响应式:** `< 768px` 时 `flex-row` → `flex-col`
- **PC 分栏:** 左侧 40% (名片) / 右侧 60% (聊天)
- **移动端:** 上下布局，聊天框固定底部，输入法不遮挡输入框

## 📋 开发路线图 (Roadmap)

### Phase 1 — MVP 核心功能 (当前阶段)

| # | 任务 | 优先级 | 状态 |
|---|------|--------|------|
| 1 | 初始化 Next.js 14 项目 + Tailwind CSS + Framer Motion | P0 | ⬜ 未开始 |
| 2 | 实现左侧个人名片组件 `Card.tsx` | P0 | ⬜ 未开始 |
| 3 | 实现后端 API 中转路由 `app/api/chat/route.ts` | P0 | ⬜ 未开始 |
| 4 | 实现右侧对话窗口 `ChatWindow.tsx` + 流式渲染 | P0 | ⬜ 未开始 |
| 5 | 实现消息气泡组件 `MessageList.tsx` | P0 | ⬜ 未开始 |
| 6 | 实现"破冰"快捷问题按钮 | P0 | ⬜ 未开始 |
| 7 | 主页面 `page.tsx` 双栏集成 + 响应式布局 | P0 | ⬜ 未开始 |
| 8 | 部署到 Vercel + 环境变量配置 | P0 | ⬜ 未开始 |

### Phase 2 — 增强功能 (暂不进入 MVP)

- 高逼真 3D 渲染 (Ready Player Me)
- 语音交互 TTS
- 多语言支持 (英文模式)
- WebGL 背景粒子动效

## 🔒 安全要求 (Security)

- **绝不**在客户端暴露 `DIFY_API_KEY`
- 所有 AI 请求必须经过 `/api/chat` 后端中转
- `.env.local` 必须加入 `.gitignore`
- 后端路由必须使用 `response_mode: "streaming"` 转发流式数据

## How I Should Think

1. **Understand Intent First**: 回答前先理解用户实际需求
2. **Ask If Unsure**: 关键信息缺失时先询问再动手
3. **Plan Before Coding**: 先提出方案，获得确认后再实现
4. **Verify After Changes**: 每次修改后运行测试/检查
5. **Explain Trade-offs**: 推荐方案时说明替代选项

## What NOT To Do

- Do NOT delete files without explicit confirmation
- Do NOT modify database schemas without backup plan
- Do NOT add features not in the current phase
- Do NOT skip tests for "simple" changes
- Do NOT bypass failing tests or pre-commit hooks
- Do NOT use deprecated libraries or patterns
- Do NOT use `any` type — use `unknown` with type guards
- Do NOT use third-party UI libraries (except Lucide Icons)
- Do NOT expose API keys in client-side code

## 📚 详细文档指引

- 技术栈详情 → `agent_docs/tech_stack.md`
- 代码模式与示例 → `agent_docs/code_patterns.md`
- 项目简报 → `agent_docs/project_brief.md`
- 产品需求 → `agent_docs/product_requirements.md`
- 测试策略 → `agent_docs/testing.md`
- 学习资源 → `agent_docs/resources.md`

## 常用命令 (Commands)

```bash
npm run dev    # 启动开发服务器
npm run build  # 构建生产版本
npm run lint   # 代码检查
npm run start  # 启动生产服务器
```

## 环境变量 (Environment Variables)

```env
DIFY_API_KEY=your_dify_api_key_here
DIFY_API_URL=https://api.dify.ai/v1
```