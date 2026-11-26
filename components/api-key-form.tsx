"use client";

import Link from "next/link";
import { useState } from "react";
import { isValidKeyFormat, saveApiKey, useApiKey } from "@/lib/api-key";

export default function ApiKeyForm() {
  const savedKey = useApiKey();
  const [input, setInput] = useState("");
  const [message, setMessage] = useState("");

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const value = input.trim();
    if (!isValidKeyFormat(value)) {
      setMessage("格式不對：金鑰不含空白或中文，請重新複製貼上。");
      return;
    }
    if (!saveApiKey(value)) {
      setMessage("儲存失敗：瀏覽器封鎖了網站儲存功能。");
      return;
    }
    setInput("");
    setMessage("已儲存。");
  }

  function handleClear() {
    setMessage(saveApiKey("") ? "已清除。" : "清除失敗。");
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="border border-line bg-surface p-4 text-sm">
        目前狀態：
        {savedKey === null
          ? "讀取中…"
          : savedKey
            ? `已設定（末 4 碼 ${savedKey.slice(-4)}）`
            : "尚未設定"}
      </p>

      <form className="flex flex-col gap-4" onSubmit={handleSave}>
        <label htmlFor="api-key" className="font-medium">
          Gemini API 金鑰
        </label>
        <input
          id="api-key"
          type="password"
          autoComplete="off"
          spellCheck={false}
          className="w-full border border-line bg-surface p-4 focus:border-ai"
          placeholder="貼上你的金鑰"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setMessage("");
          }}
        />
        <div className="flex flex-wrap items-center gap-6">
          <button
            className="bg-ai px-10 py-3 tracking-widest text-paper transition-colors hover:bg-ai-deep disabled:cursor-not-allowed disabled:opacity-40"
            disabled={!input.trim()}
          >
            儲存
          </button>
          {savedKey && (
            <button
              type="button"
              className="text-sm text-muted underline underline-offset-4 hover:text-ink"
              onClick={handleClear}
            >
              清除金鑰
            </button>
          )}
        </div>
      </form>

      <p role="status" className="text-sm text-ai">
        {message}
      </p>

      {savedKey && (
        <Link href="/practice" className="self-start text-ai underline underline-offset-4">
          前往練習 →
        </Link>
      )}
    </div>
  );
}
