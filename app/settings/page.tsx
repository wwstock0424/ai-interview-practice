import type { Metadata } from "next";
import ApiKeyForm from "@/components/api-key-form";

export const metadata: Metadata = { title: "設定" };

const notes = [
  "金鑰存在這台電腦的瀏覽器，沒有加密。使用公用或共用電腦時，用完請清除。",
  "出題與評分時，金鑰會經過本網站的伺服器再送到 Google。本程式不儲存也不記錄金鑰。",
  "網站若被植入惡意程式，瀏覽器內的金鑰可能被讀走。建議使用本服務專用的金鑰，不用時到 Google AI Studio 刪除。",
  "呼叫 Gemini 的額度與費用算在你的 Google 帳號。",
];

export default function SettingsPage() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-10 px-5 py-16">
      <div className="border-b border-line pb-6">
        <p className="text-xs tracking-[0.3em] text-muted">設定</p>
        <h1 className="mt-2 font-serif text-2xl font-semibold tracking-wider">
          使用你自己的金鑰
        </h1>
        <p className="mt-3 text-sm text-muted">
          到{" "}
          <a
            href="https://aistudio.google.com/apikey"
            target="_blank"
            rel="noreferrer"
            className="text-ai underline underline-offset-4"
          >
            Google AI Studio
          </a>{" "}
          登入並建立 API 金鑰，貼到下方儲存。
        </p>
      </div>

      <ApiKeyForm />

      <section className="border-t border-line pt-6">
        <h2 className="font-serif font-semibold">使用前請了解</h2>
        <ul className="mt-3 list-disc pl-5 text-sm text-muted">
          {notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
