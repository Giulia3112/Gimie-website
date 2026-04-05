const creatorBenefits = [
  {
    icon: "✦",
    title: "Organize your recommendations",
    description:
      "Turn scattered links and saved posts into clean, shoppable wishlists your audience can actually use.",
  },
  {
    icon: "✦",
    title: "Inspire with purpose",
    description:
      "Give your audience a curated path from inspiration to purchase — and be part of every step of that journey.",
  },
  {
    icon: "✦",
    title: "Track what resonates",
    description:
      "See which products generate the most interest and engagement — without needing complex analytics tools.",
  },
  {
    icon: "✦",
    title: "Monetize your taste",
    description:
      "When your recommendations convert, you benefit. Gimie creates a natural revenue layer around the curation you already do.",
  },
];

const brandBenefits = [
  {
    icon: "✦",
    title: "Reach high-intent users",
    description:
      "Appear in the wishlists and recommendations of people who are already looking to buy — not just browsing.",
  },
  {
    icon: "✦",
    title: "Organic discovery at scale",
    description:
      "Let your products surface naturally through creator curation and AI recommendations — not interruptive ads.",
  },
  {
    icon: "✦",
    title: "Improve conversion quality",
    description:
      "Users who arrive through trusted recommendations convert at higher rates and return more often.",
  },
  {
    icon: "✦",
    title: "Insights you can act on",
    description:
      "Understand which products inspire desire, which creators drive action, and where in the journey your brand resonates most.",
  },
];

export default function CreatorsBrands() {
  return (
    <section id="creators" className="py-28 lg:py-36 bg-[#fafafa] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-8 h-px bg-[#F7769B]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#F7769B]">
              Built for Every Side
            </span>
            <span className="w-8 h-px bg-[#F7769B]" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tight text-[#111111]">
            Power for{" "}
            <span className="font-serif-accent font-normal text-[#8D93CB]">creators</span>
            {" "}and{" "}
            <span className="font-serif-accent font-normal text-[#F7769B]">brands</span>
          </h2>
        </div>

        {/* Two-column split */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
          {/* For Creators */}
          <div className="rounded-3xl bg-gradient-to-br from-[#8D93CB]/10 via-white to-[#FFDBED]/20 border border-[#8D93CB]/20 p-8 lg:p-10 relative overflow-hidden">
            {/* Background accent */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#8D93CB]/10 rounded-full blur-3xl -translate-y-12 translate-x-12" />

            <div className="relative">
              {/* Tag */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8D93CB]/15 mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8D93CB]" />
                <span className="text-xs font-semibold text-[#5a61a8] tracking-wide">For Creators</span>
              </div>

              <h3 className="text-2xl lg:text-3xl font-bold text-[#111111] mb-3 leading-snug">
                Your taste is{" "}
                <span className="font-serif-accent font-normal text-[#8D93CB]">your currency</span>
              </h3>
              <p className="text-sm text-gray-500 mb-8 leading-relaxed">
                Gimie gives you the tools to turn your recommendations into a seamless, shoppable
                experience — and the insights to know what actually moves your audience.
              </p>

              <ul className="space-y-5">
                {creatorBenefits.map((benefit, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="text-[#8D93CB] text-xs mt-0.5 shrink-0">✦</span>
                    <div>
                      <p className="text-sm font-semibold text-[#111111] mb-0.5">{benefit.title}</p>
                      <p className="text-xs text-gray-400 leading-relaxed">{benefit.description}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-7 border-t border-[#8D93CB]/20">
                <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#8D93CB] text-white text-sm font-semibold cursor-default select-none">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  Your dream app is coming soon
                </div>
              </div>
            </div>
          </div>

          {/* For Brands */}
          <div id="brands" className="rounded-3xl bg-gradient-to-br from-[#F7769B]/10 via-white to-[#FFDBED]/20 border border-[#F7769B]/20 p-8 lg:p-10 relative overflow-hidden">
            {/* Background accent */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#F7769B]/10 rounded-full blur-3xl -translate-y-12 translate-x-12" />

            <div className="relative">
              {/* Tag */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F7769B]/15 mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F7769B]" />
                <span className="text-xs font-semibold text-[#c4506e] tracking-wide">For Brands</span>
              </div>

              <h3 className="text-2xl lg:text-3xl font-bold text-[#111111] mb-3 leading-snug">
                Be where{" "}
                <span className="font-serif-accent font-normal text-[#F7769B]">desire is born</span>
              </h3>
              <p className="text-sm text-gray-500 mb-8 leading-relaxed">
                Gimie places your products at the center of real discovery journeys — trusted by
                people who are already in the mindset to purchase, and curated by voices they
                already follow.
              </p>

              <ul className="space-y-5">
                {brandBenefits.map((benefit, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="text-[#F7769B] text-xs mt-0.5 shrink-0">✦</span>
                    <div>
                      <p className="text-sm font-semibold text-[#111111] mb-0.5">{benefit.title}</p>
                      <p className="text-xs text-gray-400 leading-relaxed">{benefit.description}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-7 border-t border-[#F7769B]/20">
                <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F7769B] text-white text-sm font-semibold cursor-default select-none">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  Your dream app is coming soon
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
