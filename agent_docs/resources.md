# Essential Resources — Talk to Me

## 核心文档

| 资源 | 链接 | 用途 |
|------|------|------|
| Next.js 14 App Router | nextjs.org/docs/app | 路由、布局、Server/Client Component |
| Tailwind CSS | tailwindcss.com/docs | 样式工具类参考 |
| Framer Motion | framer.com/motion | 动效 API |
| Lucide Icons | lucide.dev/icons | 图标库浏览 |
| Dify API 文档 | docs.dify.ai | Chat API、流式响应格式 |
| Vercel 部署 | vercel.com/docs | 环境变量、Edge Runtime |

## Dify API 关键端点

```
POST /v1/chat-messages
- Header: Authorization: Bearer {api_key}
- Body: { inputs, query, response_mode, user, conversation_id }
- response_mode: "streaming" → SSE 格式返回
```

## Curated Repositories

| Repository | Purpose |
|------------|---------|
| **PatrickJS/awesome-cursorrules** | AI 编码规则模板 |
| **OneRedOak/claude-code-workflows** | 代码审查工作流 |
| **modelcontextprotocol/servers** | MCP 服务器实现参考 |

## SSE (Server-Sent Events) 格式参考

```
data: {"event": "message", "answer": "你", "conversation_id": "abc123"}
data: {"event": "message", "answer": "好", "conversation_id": "abc123"}
data: {"event": "message_end", "conversation_id": "abc123"}
```

## 设计灵感

- Dark Mode 极简个人主页风格
- 口号: "Talk to Me. Not my PDF."
- 配色: #000000 / #FFFFFF / #27272A
