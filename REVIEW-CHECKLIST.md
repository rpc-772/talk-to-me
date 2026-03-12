# REVIEW-CHECKLIST.md — Talk to Me 代码审查清单

> 每次提交前 / 每个功能完成后，对照此清单逐项检查。

## 🔒 安全性 (Security)

- [ ] `DIFY_API_KEY` 未出现在任何客户端代码中
- [ ] `.env.local` 已被 `.gitignore` 排除
- [ ] 所有 AI 请求都经过 `/api/chat` 后端中转
- [ ] 浏览器 Network 面板无法看到 API Key
- [ ] 无硬编码的敏感信息（密钥、Token）

## 🎯 功能正确性 (Functionality)

- [ ] 流式对话正常工作，文字逐字显示
- [ ] 破冰快捷按钮可点击并正确发送消息
- [ ] 初次进入显示预设欢迎词
- [ ] 对话 `conversation_id` 正确传递以维持上下文
- [ ] 错误场景有合理的用户提示

## 📱 响应式 & 兼容性 (Responsive)

- [ ] PC 端 4:6 分栏布局正常
- [ ] 移动端 (< 768px) 切换为上下布局
- [ ] 微信内置浏览器可正常使用
- [ ] 移动端输入法弹出时不遮挡输入框
- [ ] 聊天框在移动端固定在底部

## ⚡ 性能 (Performance)

- [ ] LCP (最大内容绘制) < 1.5s
- [ ] Lighthouse 性能分 > 90
- [ ] 打字机效果流畅不卡顿
- [ ] 无不必要的重复渲染

## 🧹 代码质量 (Code Quality)

- [ ] 无 TypeScript `any` 类型 (用 `unknown` + 类型守卫)
- [ ] 所有函数参数和返回值有类型标注
- [ ] 无 ESLint 警告或错误
- [ ] 组件职责单一，逻辑清晰
- [ ] 无未使用的 import 和变量

## 🎨 UI/UX

- [ ] 深色主题配色一致 (#000000 / #FFFFFF / #27272A)
- [ ] Framer Motion 渐入动效正常
- [ ] Loading 状态在等待 AI 回复时显示
- [ ] 仅使用 Tailwind CSS + Lucide Icons，无其他第三方 UI 库

## 🚀 部署前 (Pre-Deploy)

- [ ] `npm run build` 无错误
- [ ] `npm run lint` 无警告
- [ ] Vercel 环境变量已配置 (`DIFY_API_KEY`, `DIFY_API_URL`)
- [ ] 生产环境测试通过
