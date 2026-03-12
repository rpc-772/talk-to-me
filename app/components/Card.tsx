"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, MapPin, Briefcase, Github, Mail } from "lucide-react";

const tags = [
  { icon: Sparkles, label: "AI 产品经理", delay: 0.2 },
  { icon: Briefcase, label: "Prompt 调优 × 商业落地", delay: 0.35 },
  { icon: MapPin, label: "热爱旅行 × 足球爱好者", delay: 0.5 },
];

export default function Card() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex flex-col items-center justify-center gap-6 p-8 md:p-10"
    >
      {/* 头像 — 外部光晕 */}
      <div className="relative">
        <div className="absolute inset-0 w-32 h-32 -m-2 rounded-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 blur-xl" />
        <div className="relative w-28 h-28 rounded-full border-2 border-zinc-700/80 overflow-hidden">
          <Image
            src="/avatar.jpg"
            alt="彭城"
            fill
            className="object-cover object-top"
            priority
          />
        </div>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 300, damping: 15 }}
          className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full border-2 border-black"
        />
      </div>

      {/* 姓名 */}
      <div className="text-center">
        <h1 className="text-2xl font-bold tracking-tight">鹏成</h1>
        <p className="text-zinc-400 text-sm mt-1.5 font-medium">AI Product Manager</p>
      </div>

      {/* 口号 */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-zinc-500 text-xs text-center max-w-[240px] leading-relaxed italic"
      >
        &ldquo;Talk to Me. Not my PDF.&rdquo;
      </motion.p>

      {/* 标签 */}
      <div className="flex flex-col gap-2.5 w-full max-w-[280px]">
        {tags.map((tag) => (
          <motion.div
            key={tag.label}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: tag.delay }}
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl border border-zinc-800/80 bg-zinc-900/60 backdrop-blur-sm hover:border-zinc-700 hover:bg-zinc-800/60 transition-all duration-300 group cursor-default"
          >
            <tag.icon size={15} className="text-zinc-500 group-hover:text-emerald-400 transition-colors shrink-0" />
            <span className="text-sm text-zinc-300">{tag.label}</span>
          </motion.div>
        ))}
      </div>

      {/* 社交链接 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex gap-4 pt-2"
      >
        <a
          href="mailto:pengcheng@example.com"
          className="text-zinc-600 hover:text-white transition-colors"
          aria-label="Email"
        >
          <Mail size={18} />
        </a>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-600 hover:text-white transition-colors"
          aria-label="GitHub"
        >
          <Github size={18} />
        </a>
      </motion.div>
    </motion.div>
  );
}
