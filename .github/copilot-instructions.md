# GitHub Copilot Instructions for Talk to Me

## Project Context

**App:** Talk to Me — AI 产品经理彭城的数字分身个人主页
**Stack:** Next.js 14 (App Router) + Tailwind CSS + Framer Motion + Dify API + Vercel Edge Runtime
**Stage:** MVP Development
**User Level:** A (Vibe-coder)

## Directives

1. **Master Plan:** 始终先阅读 `AGENTS.md`，获取当前阶段和任务列表。
2. **Documentation:** 参考 `agent_docs/` 获取技术栈细节和代码模式。
3. **Plan-First:** 先提出方案，获得确认后再编码实现。
4. **Incremental Build:** 一次实现一个小功能，频繁测试。
5. **Pre-Commit:** 提交前运行 lint 和 build 检查，修复问题后再继续。
6. **Communication:** 简洁直接，需要时提出澄清问题。

## Code Style

- TypeScript 严格模式，禁止 `any` 类型
- 使用 Tailwind CSS，不使用其他 CSS 方案
- 仅允许 Lucide Icons 作为第三方 UI 库
- 组件优先使用 Server Component
- 使用 `unknown` + 类型守卫替代 `any`

## Security

- 绝不在客户端代码中暴露 `DIFY_API_KEY`
- 所有 AI 请求必须通过 `/api/chat` 后端中转
- 使用 Edge Runtime 处理 API 路由

## Commands

```bash
npm run dev    # 启动开发服务器
npm run build  # 构建生产版本
npm run lint   # ESLint 检查
npm run start  # 启动生产服务器
```
