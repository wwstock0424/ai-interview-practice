import Link from "next/link";

export const navLinks = [
  { href: "/#features", label: "功能" },
  { href: "/#flow", label: "使用流程" },
  { href: "/#faq", label: "常見問題" },
];

export default function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex h-18 max-w-5xl items-center justify-between gap-4 px-5">
        <Link href="/" className="font-serif text-lg font-semibold tracking-wider">
          AI 面試模擬器
        </Link>
        <div className="flex items-center gap-4 sm:gap-8">
          {/* 手機寬度隱藏文字選單，只留「設定」與按鈕 */}
          <nav className="hidden gap-8 text-sm text-muted sm:flex">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-ink">
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/settings"
            className="shrink-0 text-sm text-muted hover:text-ink"
          >
            設定
          </Link>
          <Link
            href="/practice"
            className="shrink-0 border border-ai px-4 py-1.5 text-sm text-ai transition-colors hover:bg-ai hover:text-paper"
          >
            開始練習
          </Link>
        </div>
      </div>
    </header>
  );
}
