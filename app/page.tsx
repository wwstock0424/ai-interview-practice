import Link from "next/link";

// Landing Page：純展示內容，要改文案就改下面這三組資料

const features = [
  {
    title: "依職缺出題",
    text: "貼上職缺描述，AI 面試官針對工作內容與條件發問，並依你的回答追問。",
  },
  {
    title: "題數自己決定",
    text: "一次練 1 到 10 題。時間少就快速暖身，面試前可以完整走一輪。",
  },
  {
    title: "逐題評分",
    text: "結束後給總分與每一題的短評，指出哪裡空泛、哪裡答非所問。",
  },
  {
    title: "建議回答",
    text: "每一題附上較好的答法。你的個人經歷會留空格，由你填入真實內容。",
  },
];

const steps = [
  { title: "貼上職缺", text: "第一次先到「設定」輸入金鑰，再貼上職缺描述、選題數。" },
  { title: "回答問題", text: "面試官一次問一題，用文字作答。" },
  { title: "查看回饋", text: "取得分數、優點、改進建議與建議回答。" },
];

const faqs = [
  {
    q: "需要自己準備什麼？",
    a: "需要一把你自己的 Gemini API 金鑰。到 Google AI Studio 建立後，貼到本站的「設定」頁。呼叫額度與費用算在你的 Google 帳號。",
  },
  {
    q: "我的金鑰存在哪裡？",
    a: "存在你瀏覽器裡，沒有加密。出題與評分時會經過本站伺服器送到 Google，本程式不儲存也不記錄。公用電腦用完請清除。",
  },
  {
    q: "我輸入的內容會傳到哪裡？",
    a: "職缺描述與回答會傳送給 Google Gemini 產生題目與評分。請不要輸入個資或公司機密。",
  },
  {
    q: "面試紀錄會保存嗎？",
    a: "本服務沒有資料庫，不保存紀錄。重新整理頁面後內容會清除，需要保留請自行複製。",
  },
  {
    q: "分數可以代表錄取機會嗎？",
    a: "不可以。分數與建議由 AI 產生，只供練習參考，可能有誤，也不代表任何公司的評選標準。",
  },
];

const primaryButton =
  "inline-block bg-ai px-10 py-3 tracking-widest text-paper transition-colors hover:bg-ai-deep";

function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-12">
      <p className="text-xs tracking-[0.3em] text-muted">{label}</p>
      <h2 className="mt-2 font-serif text-2xl font-semibold tracking-wider">
        {title}
      </h2>
    </div>
  );
}

export default function LandingPage() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-5 py-24 text-center sm:py-36">
        <p className="text-xs tracking-[0.3em] text-muted">面試練習工具</p>
        <h1 className="mt-6 font-serif text-4xl leading-relaxed font-semibold tracking-wider sm:text-5xl sm:leading-relaxed">
          面試之前，
          <br />
          先安靜地練一次。
        </h1>
        <p className="mx-auto mt-8 max-w-xl text-muted">
          貼上想應徵的職缺描述，AI 面試官依內容出題。
          回答完畢，取得評分與每一題的建議答法。
        </p>
        <Link href="/practice" className={`${primaryButton} mt-12`}>
          開始練習
        </Link>
      </section>

      <section id="features" className="border-t border-line">
        <div className="mx-auto max-w-5xl px-5 py-20">
          <SectionHeading label="功能" title="練習需要的，就這幾件事" />
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
            {features.map((item) => (
              <li key={item.title} className="bg-surface p-8">
                <h3 className="font-serif text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="flow" className="border-t border-line">
        <div className="mx-auto max-w-5xl px-5 py-20">
          <SectionHeading label="使用流程" title="三個步驟" />
          <ol className="grid gap-10 sm:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="border-t border-ink pt-5">
                <span className="font-serif text-sm text-ai">
                  {["一", "二", "三"][i]}
                </span>
                <h3 className="mt-2 font-serif text-lg font-semibold">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className="border-t border-line">
        <div className="mx-auto max-w-3xl px-5 py-20">
          <SectionHeading label="常見問題" title="使用前請先了解" />
          <dl className="border-t border-line">
            {faqs.map((item) => (
              <div key={item.q} className="border-b border-line py-6">
                <dt className="font-medium">{item.q}</dt>
                <dd className="mt-2 text-sm text-muted">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-line px-5 py-24 text-center">
        <h2 className="font-serif text-2xl font-semibold tracking-wider">
          準備好了，就開始吧。
        </h2>
        <Link href="/practice" className={`${primaryButton} mt-10`}>
          開始練習
        </Link>
      </section>
    </>
  );
}
