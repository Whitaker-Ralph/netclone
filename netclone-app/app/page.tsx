export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--background)]">
      <main className="text-center px-6">
        <h1 className="text-6xl font-extrabold mb-6 text-[var(--foreground)]">영화, 시리즈를 무제한으로.</h1>
        <p className="text-xl text-zinc-600 mb-8">지금 바로 감상하세요.</p>
        <div className="flex items-center justify-center gap-4">
          <a href="#" className="rounded-full px-8 py-3 text-white font-semibold" style={{ backgroundColor: "var(--primary)" }}>
            지금 시작하기
          </a>
          <a href="#" className="rounded-full px-6 py-3 border border-zinc-200">
            더 알아보기
          </a>
        </div>
      </main>
    </div>
  );
}
