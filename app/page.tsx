import Card from "./components/Card";
import ChatWindow from "./components/ChatWindow";

export default function Home() {
  return (
    <main className="relative flex flex-col md:flex-row h-screen font-[family-name:var(--font-geist-sans)] overflow-hidden">
      {/* 背景装饰 */}
      <div className="pointer-events-none absolute top-0 left-1/3 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl" />

      {/* 左侧名片区 — PC 40% / 移动端自适应 */}
      <section className="relative w-full md:w-[40%] flex items-center justify-center border-b md:border-b-0 md:border-r border-zinc-800/60 py-8 md:py-0 shrink-0">
        <Card />
      </section>

      {/* 右侧对话区 — PC 60% / 移动端撑满剩余高度 */}
      <section className="relative w-full md:w-[60%] flex-1 flex flex-col min-h-0">
        <ChatWindow />
      </section>
    </main>
  );
}
