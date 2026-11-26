import type { Metadata } from "next";
import { Noto_Sans_TC, Noto_Serif_TC } from "next/font/google";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import "./globals.css";

// 中文字型檔案大，不預先載入（preload: false），用到才下載
const notoSans = Noto_Sans_TC({
  variable: "--font-noto-sans",
  weight: ["400", "500"],
  preload: false,
});

const notoSerif = Noto_Serif_TC({
  variable: "--font-noto-serif",
  weight: ["400", "600"],
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "AI 面試模擬器",
    template: "%s｜AI 面試模擬器",
  },
  description: "輸入職缺描述，進行模擬面試並取得評分與建議回答",
};

// 所有頁面共用的外框：Header → 各頁內容 → Footer
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-Hant"
      data-scroll-behavior="smooth"
      className={`${notoSans.variable} ${notoSerif.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col font-sans">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
