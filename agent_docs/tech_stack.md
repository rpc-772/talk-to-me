# Tech Stack & Tools — Talk to Me

## 前端 (Frontend)

- **框架:** Next.js 14 (App Router)
  - 使用 App Router 模式，非 Pages Router
  - 所有页面组件默认为 Server Component，交互组件需要 `"use client"` 指令
- **样式:** Tailwind CSS
  - 深色主题为默认主题
  - 不使用 CSS Modules 或 styled-components
- **动效:** Framer Motion
  - 用于名片渐入 (y 轴偏移)、消息气泡出现动画
- **图标:** Lucide Icons (唯一允许的第三方 UI 库)
- **语言:** TypeScript (严格模式)

## 后端 (Backend)

- **运行时:** Vercel Edge Runtime
  - 在 `route.ts` 中声明 `export const runtime = 'edge'`
  - 用于中转 Dify API 请求，保护 API Key
- **API 路由:** Next.js Route Handlers (`app/api/chat/route.ts`)

## AI 认知层

- **RAG 平台:** Dify.ai (Cloud Free Tier)
  - 知识库挂载：简历、项目复盘、博客内容
  - 检索模式：关键词检索 + 向量检索双路召回
- **LLM:** 通义千问 (通过 Dify 接入)
- **System Prompt:** 注入彭城的数字分身人设

## 部署 (Deployment)

- **平台:** Vercel (Hobby Plan, $0)
- **域名:** `.vercel.app` 子域名
- **CI/CD:** Vercel Git Integration (push to main → auto deploy)

## 环境变量

```env
DIFY_API_KEY=your_dify_api_key_here
DIFY_API_URL=https://api.dify.ai/v1
```

## 初始化命令

```bash
# 创建项目
npx create-next-app@14 talk-to-me --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*"

# 安装额外依赖
npm install framer-motion lucide-react

# 启动开发
npm run dev
```

## 关键版本

| 包 | 版本 |
|---|------|
| Next.js | 14.x |
| React | 18.x |
| Tailwind CSS | 3.x |
| Framer Motion | latest |
| Lucide React | latest |
| TypeScript | 5.x |

## 成本明细 (Zero Budget)

| 服务 | 费用 |
|------|------|
| Vercel Hobby Plan | $0 |
| Dify Cloud Free Tier | $0 |
| 通义千问 API (Dify 免费额度) | $0 |
| 域名 (.vercel.app) | $0 |
