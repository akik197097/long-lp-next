import Image from "next/image";
import Reveal from "@/components/Reveal";

const LINE_URL = "https://utage-system.com/p/eX5DUD1rEaJW";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      {/* Full-bleed background image */}
      <Reveal variant="fade" className="absolute inset-0">
        <Image
          src="/bar.png"
          alt="AKITO"
          fill
          className="object-cover object-center"
          priority
        />
      </Reveal>
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/70 to-[#0a0a0a]/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/60 to-transparent" />

      {/* Top label */}
      <div className="absolute top-10 left-0 right-0 flex justify-center">
        <Reveal variant="fade">
          <p className="label-en tracking-[0.35em]">Male Value Reconstruction Project</p>
        </Reveal>
      </div>

      {/* Content */}
      <div className="relative z-10 container-lp pb-20 md:pb-28">
        <div className="max-w-2xl">
          <Reveal variant="fade">
            <p className="font-noto text-base md:text-xl font-medium text-offwhite tracking-tight mb-2 whitespace-nowrap">
              男の在り方再構築プロジェクト｜モテおじマスターカレッジ
            </p>
          </Reveal>

          <Reveal variant="fade" delay={0.2}>
            <h1 className="font-noto text-4xl md:text-6xl font-light text-offwhite leading-tight tracking-widest mb-8">
              <span className="block">テクニックから、在り方へ。</span>
              <span className="block text-gradient-gold font-medium">追う男から、追われる男へ。</span>
            </h1>
          </Reveal>

          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-12 bg-gold/50" />
            <p className="font-cormorant italic text-muted text-lg tracking-wide">
              From chasing to being chosen.
            </p>
          </div>

          <Reveal variant="fade" delay={0.25}>
            <p className="font-noto text-offwhite/50 text-sm leading-relaxed tracking-widest mb-8 max-w-lg">
              理想のモテおじを描き、実践者から学ぶ。個別コーチングで伴走する、大人の恋愛カレッジ
            </p>
          </Reveal>

          <Reveal variant="fade" delay={0.3}>
            <p className="font-noto text-offwhite/60 text-base leading-loose tracking-wider mb-12 max-w-lg">
              マッチングアプリ攻略から女性の扱い方まで、実践的なスキルを全て習得した上で、さらに上を目指す。男の価値を根本から変えるトータルサポート。
            </p>
          </Reveal>

          <Reveal variant="zoomIn" delay={0.5}>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <a
                href={LINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 group"
              >
                <span className="font-noto text-bg text-sm tracking-widest bg-gold px-10 py-4 group-hover:bg-gold/90 transition-colors duration-300">
                  体験入学（無料・個別コーチング）を予約する →
                </span>
              </a>

              <a
                href="/guidebook.pdf"
                download
                className="inline-flex items-center gap-3 border border-gold/60 text-gold font-noto text-sm tracking-widest px-8 py-4 hover:bg-gold/10 transition-colors duration-300 group"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5v-12m0 12l-3.75-3.75M12 16.5l3.75-3.75M3 19.5h18" />
                </svg>
                まずガイドブックを読む
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Scroll */}
      <div className="absolute bottom-8 right-8 flex flex-col items-center gap-2 opacity-40">
        <div className="w-px h-10 bg-gold animate-pulse" />
        <p className="label-en text-[10px]">scroll</p>
      </div>
    </section>
  );
}
