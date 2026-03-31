"use client";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-border">
      <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Darts Corner" className="h-8 w-auto" />
          <div>
            <h1 className="text-base font-bold text-brand-dark leading-tight">Darts Corner</h1>
            <p className="text-xs text-brand-muted">Creative Brief Generator</p>
          </div>
        </div>
        <span className="px-3 py-1 bg-brand-red-light text-brand-red text-xs font-semibold rounded-full">
          Internal Tool
        </span>
      </div>
    </header>
  );
}
