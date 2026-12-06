import Image from "next/image";
import Reveal from "@/components/Reveal";

const steps = [
  { num: "01", title: "現状ヒアリング",    en: "Diagnostic Conversation",  text: "現在の状況・過去の経験・どこに壁を感じているか——事前アンケートにもとづいて、あなたの5軸の現状を診断します。" },
  { num: "02", title: "個別フィードバック", en: "Personalized Feedback",    text: "診断結果をもとに、あなたが最初に取り組むべき軸と具体的なアクションをお伝えします。完全無料・勧誘なし。" },
];

export default function DiagnosticSession() {
  return (
    <section className="section-py bg-[#0d0d0d]">
      <div className="container-lp">
        <Reveal variant="fade">
          <div className="flex items-center gap-4 mb-16">
            <span className="label-en">11 — Diagnostic Session</span>
            <div className="h-px flex-1 bg-gold/20" />
          </div>
        </Reveal>

        {/* Portrait image — slideLeft (image 7) */}
        <Reveal variant="slideLeft" delay={0.1}>
        <div className="mb-16 flex flex-col items-center">
          <div style={{ overflow: "visible" }}>
            <Image
              src="/cta.jpeg"
              alt="AKITO"
              width={250}
              height={400}
              style={{
                width: "auto",
                maxWidth: "250px",
                height: "auto",
                objectFit: "contain",
                objectPosition: "top",
                display: "block",
                margin: "0 auto",
              }}
            />
          </div>
          <div className="mt-8 text-center">
            <p className="label-en tracking-[0.3em] mb-4">Free Diagnostic Session</p>
            <h2 className="font-noto text-xl md:text-4xl font-light text-offwhite tracking-tight md:tracking-widest mb-3 whitespace-nowrap">
              まず、あなたの現在地を知る。
            </h2>
            <p className="font-cormorant italic text-muted text-lg tracking-wide">
              &ldquo;Know where you stand before you move.&rdquo;
            </p>
          </div>
        </div>
        </Reveal>

        <Reveal variant="fade" delay={0.2}>
          <p className="font-noto text-muted/60 text-center text-sm tracking-wider mb-16">
            無料診断セッション——2つのステップで完結します。
          </p>
        </Reveal>

        {/* Steps */}
        <Reveal variant="fade" delay={0.3}>
        <div className="grid md:grid-cols-2 gap-px bg-gold/10">
          {steps.map((s) => (
            <div key={s.num} className="bg-[#0d0d0d] p-8 text-center">
              <p className="font-cormorant italic text-gold text-5xl opacity-30 mb-4">{s.num}</p>
              <p className="label-en mb-2">{s.en}</p>
              <p className="font-noto text-offwhite text-base tracking-widest mb-4">{s.title}</p>
              <div className="h-px w-8 bg-gold/30 mx-auto mb-4" />
              <p className="font-noto text-muted/60 text-sm leading-relaxed tracking-wider">{s.text}</p>
            </div>
          ))}
        </div>
        </Reveal>

        {/* valuesheet: 個別フィードバック下 */}
        <Reveal variant="fade" delay={0.4}>
        <div className="mt-12 flex flex-col items-center">
          <img
            src="/valuesheet.PNG"
            alt="valuesheet"
            style={{ width: "150px", height: "auto", display: "block" }}
          />
        </div>
        </Reveal>

        <Reveal variant="fade" delay={0.5}>
          <p className="font-noto text-muted/40 text-xs text-center tracking-widest mt-10">
            ※ 診断セッションは完全無料です。セールスや勧誘は一切行いません。
          </p>
        </Reveal>
      </div>
    </section>
  );
}
