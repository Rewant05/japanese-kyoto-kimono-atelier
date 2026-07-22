"use client";

export default function HeroFabricAnimation() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--color-ivory)]">
      {/* Background fabric wave layers — pure CSS/SVG */}
      <div className="fabric-layer opacity-20" aria-hidden="true">
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="animate-[fabric-wave_12s_ease-in-out_infinite]"
        >
          <defs>
            <linearGradient id="waveGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--color-indigo)" stopOpacity="0.12" />
              <stop offset="50%" stopColor="var(--color-sakura)" stopOpacity="0.08" />
              <stop offset="100%" stopColor="var(--color-gold)" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <path
            d="M0,400 C240,320 480,500 720,380 C960,260 1200,440 1440,360 L1440,900 L0,900 Z"
            fill="url(#waveGrad1)"
          />
          <path
            d="M0,500 C360,420 600,580 900,460 C1200,340 1320,520 1440,480 L1440,900 L0,900 Z"
            fill="var(--color-indigo)"
            fillOpacity="0.04"
          />
        </svg>
      </div>

      <div className="fabric-layer opacity-15" aria-hidden="true">
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="animate-[fabric-wave-slow_18s_ease-in-out_infinite]"
        >
          <defs>
            <linearGradient id="waveGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--color-gold)" stopOpacity="0.1" />
              <stop offset="100%" stopColor="var(--color-sakura-muted)" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <path
            d="M0,550 C200,480 400,620 700,500 C1000,380 1200,560 1440,480 L1440,900 L0,900 Z"
            fill="url(#waveGrad2)"
          />
        </svg>
      </div>

      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 30%, var(--color-gold) 1px, transparent 1px),
                            radial-gradient(circle at 80% 70%, var(--color-sakura) 1px, transparent 1px)`,
          backgroundSize: "60px 60px, 80px 80px",
        }}
      />

      {/* Floating petals - CSS only */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden hidden sm:block" aria-hidden="true">
        {[
          { left: "10%", top: "60%", delay: "0s", size: 6 },
          { left: "25%", top: "75%", delay: "4s", size: 4 },
          { left: "45%", top: "80%", delay: "2s", size: 5 },
          { left: "65%", top: "70%", delay: "6s", size: 4 },
          { left: "80%", top: "65%", delay: "3s", size: 6 },
          { left: "90%", top: "85%", delay: "8s", size: 3 },
        ].map((petal, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-[float-petal_20s_ease-in-out_infinite]"
            style={{
              left: petal.left,
              top: petal.top,
              width: petal.size,
              height: petal.size,
              background: i % 2 === 0
                ? "var(--color-sakura-pale)"
                : "var(--color-gold-light)",
              animationDelay: petal.delay,
              animationName: i % 2 === 0 ? "float-petal" : "float-petal-alt",
            }}
          />
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        {/* Japanese decorative element */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[var(--color-gold)]" />
          <span className="text-[10px] text-[var(--color-gold)] tracking-[0.3em] uppercase">
            Kyoto Kimono Atelier
          </span>
          <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[var(--color-gold)]" />
        </div>

        <h1 className="font-[var(--font-serif-jp)] text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-[var(--color-indigo)] tracking-wider leading-tight mb-6">
          花衣庵
        </h1>

        <p className="font-[var(--font-serif-jp)] text-lg sm:text-xl md:text-2xl text-[var(--color-charcoal-light)] tracking-[0.15em] mb-4">
          一糸に心を、一衣に物語を
        </p>

        <p className="text-sm text-[var(--color-charcoal-light)]/70 max-w-md mx-auto leading-relaxed mb-10">
          京都の静謐な工房で、手染め・手織りの正絹を用い、
          <br className="hidden sm:block" />
          お客さまだけの着物を一着ごとにお仕立ていたします。
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="/collections" className="btn-primary">
            作品を見る
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
              />
            </svg>
          </a>
          <a href="/fittings" className="btn-secondary">
            採寸を予約する
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span className="text-[9px] tracking-[0.2em] text-[var(--color-charcoal-light)] uppercase">
            Scroll
          </span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-[var(--color-gold)] to-transparent animate-[breathe_4s_ease-in-out_infinite]" />
        </div>
      </div>
    </section>
  );
}
