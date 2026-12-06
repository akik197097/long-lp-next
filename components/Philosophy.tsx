"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";

const beforeAfter = [
  { before: "女性の反応に一喜一憂して消耗する",             after: "自分の在り方に集中し、揺るがない安定感がある" },
  { before: "「モテるために」何かを演じ続ける",             after: "素の自分でいるだけで、自然と惹かれる人が現れる" },
  { before: "年齢を言い訳にするか、若さを演じようとする",   after: "40代の深みと経験を、最大の武器として使いこなす" },
  { before: "恋愛がコントロールできない「運」に見える",     after: "自分の価値が高まるほど、関係の質が変わると実感する" },
];

export default function Philosophy() {
  const [current, setCurrent] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const total = beforeAfter.length;
  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  const handleTouchStart = (e: React.TouchEvent) => setTouchStartX(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (diff > 50) next();
    else if (diff < -50) prev();
    setTouchStartX(null);
  };

  const item = beforeAfter[current];

  return (
    <section className="section-py bg-[#0d0d0d]">
      <div className="container-lp">
        <Reveal variant="fade">
          <div className="flex items-center gap-4 mb-16">
            <span className="label-en">09 — Philosophy</span>
            <div className="h-px flex-1 bg-gold/20" />
          </div>
        </Reveal>

        {/* Quote + image — split Reveals */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* philosophy.jpeg — slideLeft (image 5) */}
          <Reveal variant="slideLeft" delay={0.1} className="order-2 md:order-1 flex justify-center">
            <div className="border border-gold/20 mx-auto" style={{ maxWidth: "200px", width: "100%", overflow: "visible" }}>
              <Image
                src="/philosophy.jpeg"
                alt="Philosophy"
                width={200}
                height={300}
                className="block mx-auto"
                style={{ objectFit: "contain", objectPosition: "top center", width: "100%", maxWidth: "200px", height: "auto" }}
              />
            </div>
          </Reveal>
          <Reveal variant="fade" delay={0.2} className="order-1 md:order-2">
            <div>
              <div className="font-cormorant text-gold/15 text-8xl leading-none mb-2">"</div>
              <blockquote className="font-cormorant italic text-gold text-2xl md:text-3xl tracking-wide leading-relaxed mb-8">
                Attraction is not the goal.<br />It is the natural result<br />of becoming.
              </blockquote>
              <p className="font-noto text-offwhite/60 text-base leading-loose tracking-wider">
                モテは目標ではなく、<span className="text-offwhite">なるべき自分になった結果</span>として訪れる。
                テクニックを追い続けた男性が最終的に辿り着くのは、「自分が何者か」という問いだ。
              </p>
            </div>
          </Reveal>
        </div>

        {/* matchapp + line-shot grid — slideRight (image 6) */}
        <Reveal variant="slideRight" delay={0.2}>
        <div className="grid md:grid-cols-2 gap-4 mb-16">
          <div className="relative h-56 overflow-hidden border border-gold/20">
            <Image src="/matchapp.png" alt="マッチングアプリ実績" fill className="object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/70 to-transparent" />
            <div className="absolute bottom-4 left-4">
              <p className="label-en mb-1">Matching App</p>
              <p className="font-noto text-offwhite/70 text-xs tracking-wider">（※モザイク処理済み）</p>
            </div>
          </div>
          <div className="relative h-56 overflow-hidden border border-gold/20">
            <Image src="/line-shot.png" alt="LINEでのやり取り実績" fill className="object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/70 to-transparent" />
            <div className="absolute bottom-4 left-4">
              <p className="label-en mb-1">LINE</p>
              <p className="font-noto text-offwhite/70 text-xs tracking-wider">（※モザイク処理済み）</p>
            </div>
          </div>
        </div>
        </Reveal>

        {/* Visual BEFORE / AFTER cards */}
        <Reveal variant="fade" delay={0.3}>
        <div className="space-y-4 mb-16">
          {/* BEFORE */}
          <div className="border border-gold/20 bg-[#0a0a0a] p-6">
            <p className="font-cormorant italic text-muted/50 text-xs tracking-widest mb-4">Before</p>
            <svg
              viewBox="0 0 320 90"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full max-w-xs mx-auto block"
            >
              <circle cx="80" cy="45" r="30" fill="#0a0a0a" stroke="#C9A84C" strokeWidth="1" strokeOpacity="0.5" strokeDasharray="5 3" />
              <text x="80" y="45" textAnchor="middle" dominantBaseline="middle" fill="#f5f0e8" fontSize="12" fontFamily="sans-serif" letterSpacing="2" fillOpacity="0.7">自分</text>
              <line x1="114" y1="45" x2="204" y2="45" stroke="#C9A84C" strokeWidth="1.2" strokeOpacity="0.5" />
              <polygon points="200,39 216,45 200,51" fill="#C9A84C" fillOpacity="0.5" />
              <circle cx="240" cy="45" r="30" fill="#0a0a0a" stroke="#f5f0e8" strokeWidth="1" strokeOpacity="0.4" />
              <text x="240" y="45" textAnchor="middle" dominantBaseline="middle" fill="#f5f0e8" fontSize="12" fontFamily="sans-serif" letterSpacing="2" fillOpacity="0.7">女性</text>
            </svg>
            <p className="font-noto text-center text-offwhite/40 text-xs tracking-wider mt-4">女性だけを追い求める</p>
          </div>

          {/* AFTER */}
          <div className="border border-gold/40 border-t-2 bg-[#0a0a0a] p-6">
            <p className="font-cormorant italic text-gold text-xs tracking-widest mb-4">After</p>
            <svg
              viewBox="0 0 320 200"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full max-w-xs mx-auto block"
            >
              <line x1="160" y1="100" x2="160" y2="52" stroke="#C9A84C" strokeWidth="1" strokeOpacity="0.4" />
              <line x1="160" y1="100" x2="213" y2="100" stroke="#C9A84C" strokeWidth="1" strokeOpacity="0.4" />
              <line x1="160" y1="100" x2="160" y2="148" stroke="#C9A84C" strokeWidth="1" strokeOpacity="0.4" />
              <line x1="160" y1="100" x2="107" y2="100" stroke="#C9A84C" strokeWidth="1" strokeOpacity="0.4" />
              <circle cx="160" cy="100" r="36" fill="#0a0a0a" stroke="#C9A84C" strokeWidth="1.5" />
              <text x="160" y="100" textAnchor="middle" dominantBaseline="middle" fill="#f5f0e8" fontSize="13" fontFamily="sans-serif" letterSpacing="2">自分</text>
              <circle cx="160" cy="30" r="20" fill="#0a0a0a" stroke="#C9A84C" strokeWidth="1" strokeOpacity="0.6" />
              <text x="160" y="30" textAnchor="middle" dominantBaseline="middle" fill="#C9A84C" fontSize="10" fontFamily="sans-serif" letterSpacing="1">友人</text>
              <circle cx="236" cy="100" r="20" fill="#0a0a0a" stroke="#C9A84C" strokeWidth="1" strokeOpacity="0.6" />
              <text x="236" y="100" textAnchor="middle" dominantBaseline="middle" fill="#C9A84C" fontSize="10" fontFamily="sans-serif" letterSpacing="1">家族</text>
              <circle cx="160" cy="170" r="20" fill="#0a0a0a" stroke="#C9A84C" strokeWidth="1" strokeOpacity="0.6" />
              <text x="160" y="170" textAnchor="middle" dominantBaseline="middle" fill="#C9A84C" fontSize="10" fontFamily="sans-serif" letterSpacing="1">異性</text>
              <circle cx="84" cy="100" r="20" fill="#0a0a0a" stroke="#C9A84C" strokeWidth="1" strokeOpacity="0.6" />
              <text x="84" y="100" textAnchor="middle" dominantBaseline="middle" fill="#C9A84C" fontSize="10" fontFamily="sans-serif" letterSpacing="1">仕事</text>
            </svg>
            <p className="font-noto text-center text-offwhite/70 text-xs tracking-wider mt-4">自分を中心に全てが循環する</p>
          </div>
        </div>
        </Reveal>

        {/* Before / After carousel */}
        <Reveal variant="fade" delay={0.1}>
          <p className="label-en text-center tracking-widest mb-8">Before → After</p>
        </Reveal>

        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Card — key forces remount on change to trigger CSS animation */}
          <div key={current} className="border border-gold/15 carousel-slide-in">
            <div className="grid grid-cols-2 border-b border-gold/15">
              <div className="px-6 py-3 text-center">
                <p className="font-cormorant italic text-muted/50 text-xs tracking-widest">Before</p>
              </div>
              <div className="px-6 py-3 text-center border-l border-gold/15 bg-gold/[0.04]">
                <p className="font-cormorant italic text-gold text-xs tracking-widest">After</p>
              </div>
            </div>
            <div className="grid grid-cols-2 min-h-[120px]">
              <div className="px-6 py-8 flex items-center">
                <p className="font-noto text-offwhite/30 text-sm leading-relaxed tracking-wider">{item.before}</p>
              </div>
              <div className="px-6 py-8 border-l border-gold/15 flex items-center bg-gold/[0.02]">
                <p className="font-noto text-offwhite text-sm leading-relaxed tracking-wider">{item.after}</p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={prev}
              className="font-cormorant italic text-gold/50 text-3xl px-4 py-2 hover:text-gold transition-colors leading-none"
              aria-label="前へ"
            >←</button>

            <div className="flex gap-2">
              {beforeAfter.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? "bg-gold" : "bg-gold/20"}`}
                  aria-label={`${i + 1}枚目へ`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="font-cormorant italic text-gold/50 text-3xl px-4 py-2 hover:text-gold transition-colors leading-none"
              aria-label="次へ"
            >→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
