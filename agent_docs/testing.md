# Testing Strategy — Talk to Me

## 测试层级

### 手动检查 (Manual Checks) — MVP 阶段主要方式

由于 MVP 时间紧（48 小时），以手动验证为主：

| 检查项 | 方法 |
|--------|------|
| 流式对话正常 | 在浏览器中发送消息，观察逐字显示效果 |
| 破冰按钮可用 | 点击每个快捷按钮，确认消息正确发送 |
| 响应式布局 | 浏览器 DevTools 切换设备尺寸 (375px / 768px / 1440px) |
| 微信兼容性 | 在微信内置浏览器中打开页面测试 |
| API Key 安全 | 浏览器 Network 面板检查，确认无 Key 泄露 |
| 错误恢复 | 断网后重连，确认页面可恢复使用 |

### 构建验证 (Build Verification)

```bash
# 每次功能完成后运行
npm run lint     # ESLint 检查
npm run build    # TypeScript 编译 + 生产构建
```

### 性能验证 (Performance)

- 使用 Chrome Lighthouse 检查：性能分 > 90
- 验证 LCP < 1.5s
- 检查打字机效果是否流畅

## Pre-Commit 检查

```bash
# 提交前必须通过
npm run lint
npm run build
```

## 验证循环 (Verification Loop)

每完成一个功能后：

1. `npm run lint` — 修复所有警告
2. `npm run build` — 确保编译通过
3. `npm run dev` — 浏览器中手动测试
4. 检查 REVIEW-CHECKLIST.md 中对应项
5. 更新 MEMORY.md 状态

## Phase 2 测试扩展 (未来)

- 单元测试: Jest + React Testing Library
- E2E 测试: Playwright
- 自动化 CI/CD 测试流水线
