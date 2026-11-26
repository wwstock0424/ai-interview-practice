"use client";

import Link from "next/link";
import { useState } from "react";
import { API_KEY_HEADER, useApiKey } from "@/lib/api-key";

type Turn = { question: string; answer: string };

type Result = {
  score: number;
  summary: string;
  perQuestion: { score: number; comment: string; betterAnswer: string }[];
  strengths: string[];
  improvements: string[];
};

type ApiResponse =
  | { type: "question"; number: number; total: number; question: string }
  | { type: "result"; result: Result };

const inputClass =
  "w-full border border-line bg-surface p-4 focus:border-ai";
const buttonClass =
  "self-start bg-ai px-10 py-3 tracking-widest text-paper transition-colors hover:bg-ai-deep disabled:cursor-not-allowed disabled:opacity-40";

export default function PracticePage() {
  const apiKey = useApiKey();
  const [jobDescription, setJobDescription] = useState("");
  const [questionCount, setQuestionCount] = useState("3");
  const [history, setHistory] = useState<Turn[]>([]);
  const [current, setCurrent] = useState<{
    number: number;
    total: number;
    question: string;
  } | null>(null);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const count = Number(questionCount);
  const countValid = Number.isInteger(count) && count >= 1 && count <= 10;

  // 成功才更新紀錄；失敗時保留已輸入的回答，可直接重送
  async function send(nextHistory: Turn[]) {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/interview", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          [API_KEY_HEADER]: apiKey ?? "",
        },
        body: JSON.stringify({
          jobDescription,
          questionCount: count,
          history: nextHistory,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);

      const payload = data as ApiResponse;
      setHistory(nextHistory);
      setAnswer("");
      if (payload.type === "result") {
        setCurrent(null);
        setResult(payload.result);
      } else {
        setCurrent(payload);
      }
    } catch (e) {
      setError(e instanceof Error && e.message ? e.message : "連線失敗。");
    } finally {
      setLoading(false);
    }
  }

  function restart() {
    setHistory([]);
    setCurrent(null);
    setAnswer("");
    setResult(null);
    setError("");
  }

  const started = current !== null || result !== null;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-10 px-5 py-16">
      <div className="border-b border-line pb-6">
        <p className="text-xs tracking-[0.3em] text-muted">模擬面試</p>
        <h1 className="mt-2 font-serif text-2xl font-semibold tracking-wider">
          開始練習
        </h1>
      </div>

      {apiKey === "" && !result && (
        <p className="border border-ai bg-surface p-4 text-sm">
          尚未設定 Gemini API 金鑰。請先到{" "}
          <Link href="/settings" className="text-ai underline underline-offset-4">
            設定
          </Link>{" "}
          輸入，才能{started ? "繼續" : "開始"}面試。
        </p>
      )}

      {!started && (
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            send([]);
          }}
        >
          <label htmlFor="job" className="font-medium">
            職缺描述
          </label>
          <textarea
            id="job"
            className={inputClass}
            rows={8}
            maxLength={5000}
            placeholder="貼上職缺內容，例如：職稱、工作內容、必備條件"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />
          <label htmlFor="count" className="font-medium">
            題數（1–10）
          </label>
          <input
            id="count"
            type="number"
            className={`${inputClass} max-w-32`}
            min={1}
            max={10}
            step={1}
            value={questionCount}
            onChange={(e) => setQuestionCount(e.target.value)}
          />
          <p className="text-sm text-muted">
            內容會傳送給 Google Gemini，請勿輸入個資或公司機密。
          </p>
          <button
            className={buttonClass}
            disabled={
              loading || !apiKey || !jobDescription.trim() || !countValid
            }
          >
            {loading ? "出題中…" : "開始面試"}
          </button>
        </form>
      )}

      {history.map((turn, i) => (
        <section key={i} className="flex flex-col gap-3 border-b border-line pb-8">
          <p className="font-serif font-semibold">
            第 {i + 1} 題：{turn.question}
          </p>
          <p className="border border-line bg-surface p-4 whitespace-pre-wrap">
            {turn.answer}
          </p>
          {result?.perQuestion[i] && (
            <p className="text-sm text-muted">
              {result.perQuestion[i].score} 分｜{result.perQuestion[i].comment}
            </p>
          )}
          {result?.perQuestion[i] && (
            <div className="border-l-2 border-ai pl-4">
              <p className="text-sm font-medium tracking-widest text-ai">
                建議回答
              </p>
              <p className="whitespace-pre-wrap">
                {result.perQuestion[i].betterAnswer}
              </p>
            </div>
          )}
        </section>
      ))}

      {current && (
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            send([...history, { question: current.question, answer }]);
          }}
        >
          <label htmlFor="answer" className="font-serif text-lg font-semibold">
            第 {current.number} / {current.total} 題：{current.question}
          </label>
          <textarea
            id="answer"
            className={inputClass}
            rows={6}
            maxLength={3000}
            placeholder="輸入你的回答"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
          <button
            className={buttonClass}
            disabled={loading || !apiKey || !answer.trim()}
          >
            {loading
              ? "面試官思考中…"
              : current.number === current.total
                ? "送出並評分"
                : "送出回答"}
          </button>
        </form>
      )}

      {result && (
        <section className="flex flex-col gap-4 border border-ink bg-surface p-8">
          <h2 className="font-serif text-2xl font-semibold">總分：{result.score} / 100</h2>
          <p>{result.summary}</p>
          <h3 className="mt-2 font-serif font-semibold">優點</h3>
          <ul className="list-disc pl-5">
            {result.strengths.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <h3 className="mt-2 font-serif font-semibold">改進建議</h3>
          <ul className="list-disc pl-5">
            {result.improvements.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {error && (
        <p role="alert" className="text-shu">
          {error}
        </p>
      )}

      {started && (
        <button
          type="button"
          className="self-start text-sm text-muted underline underline-offset-4 hover:text-ink disabled:opacity-40"
          disabled={loading}
          onClick={restart}
        >
          重新開始
        </button>
      )}
    </div>
  );
}
