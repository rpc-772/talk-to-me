# Project Brief (Persistent) — Talk to Me

## 产品愿景 (Product Vision)

解决传统 PDF 简历无法直观展示 AI 产品经理"整合能力"与"人格特质"的痛点，打造一个具备强逻辑、高情商、且能 24/7 替本人进行面试预热的数字舞台。

**一句话:** AI 产品经理彭城的数字分身个人主页，通过实时 RAG 对话展示整合能力与人格特质。

## 上线目标

1. 获得至少 3 个 AI 产品经理实习面试机会
2. 达成 100+ 位同行/HR 的互动体验

## 编码约定 (Coding Conventions)

### 命名
- 组件文件: PascalCase (`Card.tsx`, `ChatWindow.tsx`)
- 工具/库文件: kebab-case (`dify-client.ts`)
- 变量: camelCase
- 常量: UPPER_SNAKE_CASE
- TypeScript 类型/接口: PascalCase

### 代码风格
- 使用 TypeScript 严格模式，禁止 `any` 类型
- 使用 Tailwind CSS 进行样式编写，不使用 CSS Modules
- 组件优先使用 Server Component，仅在需要交互时使用 `"use client"`
- 所有函数参数和返回值必须有类型标注

### 架构
- 路由处理器 (`route.ts`) 仅处理 HTTP 请求/响应
- API Key 等敏感信息仅在服务端使用
- 组件保持单一职责

## 质量门 (Quality Gates)

- TypeScript 编译零错误
- ESLint 零警告
- `npm run build` 成功
- Lighthouse 性能分 > 90
- LCP < 1.5s
- 无 API Key 泄露

## 关键命令 (Key Commands)

```bash
npm run dev    # 启动开发服务器 (localhost:3000)
npm run build  # 构建生产版本
npm run lint   # ESLint 代码检查
npm run start  # 启动生产服务器
```

## 工作流程 (Workflow)

1. **Plan:** 理解任务 → 提出方案 → 获得确认
2. **Execute:** 一次只实现一个功能
3. **Verify:** 每个功能完成后运行 lint/build 检查
4. **Commit:** 里程碑完成后提交

## 更新节奏 (Update Cadence)

- 每完成一个 Phase 1 任务时更新 `MEMORY.md`
- 每次重大架构决策时更新本文件
- 部署前更新 `REVIEW-CHECKLIST.md` 检查状态
