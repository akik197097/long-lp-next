import Reveal from "@/components/Reveal";

const steps = [
  {
    num: "01",
    label: "体験入学（在り方診断）",
    body: "今の自分の現在地を知る",
  },
  {
    num: "02",
    label: "入学",
    body: "診断をもとに、あなた専用の学びを設計",
  },
  {
    num: "03",
    label: "小さな階段を上る",
    body: "実践して、結果をすぐ検証する（個別コーチングで伴走）",
  },
  {
    num: "04",
    label: "卒業",
    body: "女性に追われる在り方が自然に出る状態へ",
  },
];

const pillars = [
  { label: "講義（動画）" },
  { label: "個別コーチング" },
  { label: "実習（実践の場）" },
];

export default function CollegeMethod() {
  return (
    <section className="section-py container-lp">
      <Reveal variant="fade">
        <div className="flex items-center gap-4 mb-16">
          <span className="label-en">College Method</span>
          <div className="h-px flex-1 bg-gold/20" />
        </div>
      </Reveal>

      <Reveal variant="fade" delay={0.1}>
        <h2 className="font-noto text-3xl md:text-4xl font-light text-offwhite tracking-widest leading-tight mb-3">
          理想を描く。あとは、小さな階段を上るだけ。
        </h2>
        <p className="font-noto text-muted/60 text-sm tracking-widest mb-16">
          頑張る前に、階段を作る。
        </p>
      </Reveal>

      {/* 学長メッセージ */}
      <Reveal variant="fade" delay={0.2}>
        <div className="mb-16 border-l-2 border-gold/50 pl-6 py-4 bg-[#0d0d0d]">
          <p className="label-en mb-3 text-gold/60">学長より</p>
          <p className="font-noto text-offwhite/70 text-sm leading-loose tracking-wider">
            「かつて、大学教授を目指していました。その私が、男の人生を総括する学びの場をつくりました。テクニックではなく、在り方を学ぶ。ここは、大人のための大学です。」
          </p>
          <p className="font-noto text-muted/40 text-xs tracking-widest mt-4">— 学長 AKITO</p>
        </div>
      </Reveal>

      {/* 4段階 */}
      <div className="space-y-0 mb-16">
        {steps.map((step, i) => (
          <Reveal key={step.num} variant="slideLeft" delay={i * 0.2}>
            <div className={`flex gap-8 py-7 ${i < steps.length - 1 ? "border-b border-gold/10" : ""}`}>
              <span className="font-cormorant italic text-gold/40 text-4xl shrink-0 w-10 leading-none">{step.num}</span>
              <div>
                <p className="font-noto text-offwhite text-base tracking-widest mb-1">{step.label}</p>
                <p className="font-noto text-muted/55 text-sm tracking-wider">— {step.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* 3本柱 */}
      <Reveal variant="fade" delay={0.2}>
        <p className="label-en text-center mb-6">3つの学習スタイル</p>
      </Reveal>
      <div className="grid grid-cols-3 gap-4">
        {pillars.map((p, i) => (
          <Reveal key={p.label} variant="slideLeft" delay={i * 0.2}>
            <div className="border border-gold/20 p-5 text-center">
              <p className="font-noto text-offwhite/70 text-sm tracking-widest">{p.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
