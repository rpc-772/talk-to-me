# Code Patterns & Examples — Talk to Me

## 组件模式 (Component Patterns)

### Client Component 声明

所有需要交互（useState, useEffect, 事件处理）的组件必须在文件顶部声明：

```typescript
"use client";
```

### 组件样式规范

使用 Tailwind CSS，确保 Dark Mode 下表现完美，不使用任何第三方 UI 库（除 Lucide Icons）：

```tsx
// ✅ 正确：纯 Tailwind + Lucide
import { Send } from "lucide-react";

export default function ChatInput() {
  return (
    <div className="flex items-center gap-2 border-t border-zinc-800 p-4">
      <input
        className="flex-1 bg-transparent text-white placeholder-zinc-500 outline-none"
        placeholder="输入你的问题..."
      />
      <button className="text-white hover:text-zinc-400 transition-colors">
        <Send size={20} />
      </button>
    </div>
  );
}

// ❌ 错误：使用第三方 UI 库
// import { Button } from "@shadcn/ui";
```

## 流式数据处理 (Streaming Pattern)

使用 `TextDecoder` 和 `ReadableStream` 处理 Dify 的 SSE 数据流：

```typescript
const handleSendMessage = async (text: string) => {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: text, conversation_id: convId }),
  });

  if (!response.ok || !response.body) {
    throw new Error("请求失败");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value, { stream: true });
    // 解析 SSE 格式：每行以 "data: " 开头
    const lines = chunk.split("\n").filter((line) => line.startsWith("data: "));

    for (const line of lines) {
      const jsonStr = line.slice(6); // 去掉 "data: " 前缀
      if (jsonStr === "[DONE]") break;

      try {
        const data = JSON.parse(jsonStr);
        if (data.answer) {
          // 逐字更新 UI 状态 → 打字机效果
          setCurrentAnswer((prev) => prev + data.answer);
        }
        if (data.conversation_id) {
          setConvId(data.conversation_id);
        }
      } catch {
        // 跳过非 JSON 行
      }
    }
  }
};
```

## API 路由模式 (Route Handler Pattern)

后端中转必须保护 API Key，使用 Edge Runtime：

```typescript
import { NextResponse } from "next/server";

export const runtime = "edge";

export async function POST(req: Request) {
  try {
    const { query, conversation_id } = await req.json();

    const response = await fetch(`${process.env.DIFY_API_URL}/chat-messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.DIFY_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: {},
        query,
        response_mode: "streaming",
        user: "visitor_pm",
        conversation_id: conversation_id || "",
      }),
    });

    return new Response(response.body, {
      headers: { "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    return NextResponse.json({ error: "Gateway Error" }, { status: 500 });
  }
}
```

## Framer Motion 动效模式

名片组件使用 y 轴偏移渐入效果：

```tsx
import { motion } from "framer-motion";

export default function Card() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex flex-col items-center"
    >
      {/* 名片内容 */}
    </motion.div>
  );
}
```

## 性能优化模式

使用 `useMemo` 或 `useCallback` 优化渲染，确保打字机效果不卡顿：

```typescript
// 消息列表 memo 化，避免每次打字都重新渲染历史消息
const memoizedMessages = useMemo(() => messages, [messages.length]);

// 发送回调 memo 化
const handleSend = useCallback(async (text: string) => {
  // ...发送逻辑
}, [convId]);
```

## 命名约定 (Naming Conventions)

| 类别 | 规范 | 示例 |
|------|------|------|
| 组件文件 | PascalCase | `ChatWindow.tsx` |
| 工具文件 | kebab-case | `dify-client.ts` |
| 变量 | camelCase | `conversationId` |
| 常量 | UPPER_SNAKE_CASE | `WELCOME_MESSAGE` |
| CSS 类 | Tailwind 实用类 | `text-white bg-black` |
| 类型/接口 | PascalCase | `ChatMessage` |

## 错误处理 (Error Handling)

```typescript
// API 路由中的错误处理
try {
  const response = await fetch(/* ... */);
  if (!response.ok) {
    return NextResponse.json(
      { error: "AI 服务暂时不可用" },
      { status: response.status }
    );
  }
  // ...
} catch (error: unknown) {
  return NextResponse.json({ error: "Gateway Error" }, { status: 500 });
}

// 客户端错误处理
try {
  await handleSendMessage(text);
} catch (error: unknown) {
  setMessages((prev) => [
    ...prev,
    { role: "assistant", content: "抱歉，遇到了一点问题，请稍后再试。" },
  ]);
}
```
