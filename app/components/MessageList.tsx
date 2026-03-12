"use client";

import { motion } from "framer-motion";
import { Bot } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface MessageListProps {
  messages: ChatMessage[];
  isLoading: boolean;
}

function AiAvatar() {
  return (
    <div className="w-7 h-7 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center shrink-0 mt-0.5">
      <Bot size={14} className="text-emerald-400" />
    </div>
  );
}

export default function MessageList({ messages, isLoading }: MessageListProps) {
  return (
    <div className="flex flex-col gap-5 p-4 md:p-6">
      {messages.map((msg, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className={`flex gap-2.5 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
        >
          {msg.role === "assistant" && <AiAvatar />}
          <div
            className={`max-w-[78%] px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
              msg.role === "user"
                ? "bg-zinc-800 text-white rounded-2xl rounded-br-md"
                : "text-zinc-200 bg-zinc-900/80 border border-zinc-800/60 rounded-2xl rounded-bl-md"
            }`}
          >
            {msg.content}
          </div>
        </motion.div>
      ))}
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex gap-2.5 justify-start"
        >
          <AiAvatar />
          <div className="px-4 py-3 rounded-2xl rounded-bl-md bg-zinc-900/80 border border-zinc-800/60">
            <div className="flex gap-1.5 items-center h-5">
              <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:0ms]" />
              <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:150ms]" />
              <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
