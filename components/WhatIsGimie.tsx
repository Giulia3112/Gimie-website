const stats = [
  { value: "10×", label: "faster path from inspiration to checkout" },
  { value: "AI", label: "recommendations aligned with your taste" },
  { value: "∞", label: "wishlists, curated and organized publicly" },
];

export default function WhatIsGimie() {
  return (
    <section id="about" className="py-28 lg:py-36 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-16">
          <span className="w-8 h-px bg-[#8D93CB]" />
          <span className="text-xs font-semibold tracking-widest uppercase text-[#8D93CB]">
            What is Gimie
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 xl:gap-28 items-start">
          {/* Left: Big editorial headline */}
          <div>
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.1] tracking-tight text-[#111111]">
              Designed to help you{" "}
              <span className="font-serif-accent font-normal text-[#F7769B]">
                shop smarter
              </span>
              ,{" "}
              <br className="hidden lg:block" />
              not harder
            </h2>

            {/* Stats row */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-gray-100 pt-10">
              {stats.map((stat) => (
                <div key={stat.value} className="space-y-1">
                  <p className="text-3xl lg:text-4xl font-bold text-[#111111]">{stat.value}</p>
                  <p className="text-xs text-gray-400 leading-snug">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Editorial copy blocks */}
          <div className="space-y-8 pt-2">
            <div className="space-y-3 pb-8 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-[#111111]">
                Discovery through people, not algorithms
              </h3>
              <p className="text-gray-500 leading-relaxed text-sm lg:text-base">
                Gimie connects you with products through the people and creators you actually trust.
                Instead of drowning in ads, you navigate a curated world shaped by real taste and
                shared desire — a smarter layer on top of the shopping experience you already know.
              </p>
            </div>

            <div className="space-y-3 pb-8 border-b border-gray-100">
              <h3 className="text-lg font-semibold text-[#111111]">
                From scattered inspiration to organized intent
              </h3>
              <p className="text-gray-500 leading-relaxed text-sm lg:text-base">
                Save anything you love into public or private wishlists. Organize by mood, occasion,
                or category. Share your curation with your audience, or let AI surface what aligns
                best with your style — turning scattered inspiration into actionable, shoppable moments.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-[#111111]">
                Seamless from save to checkout
              </h3>
              <p className="text-gray-500 leading-relaxed text-sm lg:text-base">
                Every saved product links directly to its source. No more hunting, no dead ends.
                Gimie compresses the distance between wanting something and owning it — creating a
                frictionless path that respects your time and sharpens your intent.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom accent card */}
        <div className="mt-20 rounded-3xl bg-gradient-to-br from-[#FFDBED]/30 via-[#8D93CB]/10 to-[#F7769B]/15 p-10 lg:p-14 border border-[#FFDBED]/50">
          <div className="max-w-2xl">
            <p className="text-xl lg:text-2xl font-semibold text-[#111111] leading-relaxed">
              &ldquo;Gimie is not another shopping app. It is the social layer that shopping was
              always missing — built for the way modern consumers, creators, and brands
              connect around{" "}
              <span className="font-serif-accent text-[#F7769B]">taste</span>.&rdquo;
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="w-8 h-px bg-[#F7769B]" />
              <span className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                The Gimie Vision
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
