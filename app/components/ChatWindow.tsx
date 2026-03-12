"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import MessageList from "./MessageList";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const WELCOME_MESSAGE: ChatMessage = {
  role: "assistant",
  content:
    '嘿！我是鹏成的数字分身 🧑‍💻\n\n想了解一个能把 AI、足球战术和旅行灵感串在一起的产品经理？你来对地方了。\n\n随便问点什么，或者点击下面的快捷按钮开始 👇',
};

const ICEBREAKER_QUESTIONS = [
  "用一句话证明你懂 AI 产品？",
  "去冰岛旅行给你做产品带来了什么灵感？",
  "你做过最有挑战的项目是什么？",
  "为什么想做 AI 产品经理？",
];

export default function ChatWindow() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || isLoading) return;

      const userMessage: ChatMessage = { role: "user", content: text.trim() };
      setMessages((prev) => [...prev, userMessage]);
      setInput("");
      setIsLoading(true);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            query: text.trim(),
            conversation_id: conversationId,
          }),
        });

        if (!response.ok || !response.body) {
          throw new Error("请求失败");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let assistantContent = "";

        setMessages((prev) => [...prev, { role: "assistant", content: "" }]);
        setIsLoading(false);

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split("\n").filter((line) => line.startsWith("data: "));

          for (const line of lines) {
            const jsonStr = line.slice(6);
            if (jsonStr === "[DONE]") break;

            try {
              const data = JSON.parse(jsonStr) as {
                answer?: string;
                conversation_id?: string;
                event?: string;
              };

              if (data.answer) {
                assistantContent += data.answer;
                setMessages((prev) => {
                  const updated = [...prev];
                  updated[updated.length - 1] = {
                    role: "assistant",
                    content: assistantContent,
                  };
                  return updated;
                });
              }

              if (data.conversation_id) {
                setConversationId(data.conversation_id);
              }
            } catch {
              // 跳过非 JSON 行
            }
          }
        }
      } catch (error: unknown) {
        console.error("Send message error:", error);
        setIsLoading(false);
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "抱歉，遇到了一点问题，请稍后再试。",
          },
        ]);
      }
    },
    [isLoading, conversationId]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="flex flex-col h-full">
      {/* 顶部标题栏 */}
      <div className="flex items-center gap-3 px-4 md:px-6 py-3 border-b border-zinc-800/60">
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-xs text-zinc-400 font-medium">数字分身 · 在线</span>
      </div>

      {/* 消息列表 */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto scrollbar-hide"
      >
        <MessageList messages={messages} isLoading={isLoading} />
      </div>

      {/* 破冰快捷按钮 */}
      {messages.length <= 1 && (
        <div className="flex flex-wrap gap-2 px-4 md:px-6 pb-3">
          {ICEBREAKER_QUESTIONS.map((q, i) => (
            <motion.button
              key={q}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              onClick={() => sendMessage(q)}
              disabled={isLoading}
              className="text-xs px-3.5 py-2 rounded-xl border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 hover:bg-zinc-800/50 transition-all duration-200 disabled:opacity-50"
            >
              {q}
            </motion.button>
          ))}
        </div>
      )}

      {/* 输入框 */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-3 border-t border-zinc-800/60 px-4 md:px-6 py-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="输入你想问的问题..."
          disabled={isLoading}
          className="flex-1 bg-transparent text-white placeholder-zinc-600 outline-none text-sm disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="w-8 h-8 flex items-center justify-center rounded-lg bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white transition-all disabled:opacity-30 disabled:hover:bg-zinc-800"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
