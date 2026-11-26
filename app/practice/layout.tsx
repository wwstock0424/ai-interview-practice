import type { Metadata } from "next";

// page.tsx 是瀏覽器端元件，不能設定標題，所以放在這裡
export const metadata: Metadata = { title: "開始練習" };

export default function PracticeLayout({ children }: LayoutProps<"/practice">) {
  return children;
}
