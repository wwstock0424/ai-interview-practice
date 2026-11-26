import Link from "next/link";
import { navLinks } from "@/components/site-header";

export default function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-5 py-12 sm:flex-row sm:justify-between">
        <div className="max-w-sm">
          <p className="font-serif font-semibold tracking-wider">AI 面試模擬器</p>
          <p className="mt-3 text-sm text-muted">
            依照職缺描述出題的面試練習工具。
          </p>
        </div>
        <nav className="flex flex-col gap-2 text-sm text-muted">
          {[
            ...navLinks,
            { href: "/practice", label: "開始練習" },
            { href: "/settings", label: "設定" },
          ].map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-ink">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <p className="border-t border-line px-5 py-5 text-center text-xs text-muted">
        使用你自己的 Gemini 金鑰。輸入的內容會傳送給 Google 處理，請勿填寫個資或公司機密。
      </p>
    </footer>
  );
}
