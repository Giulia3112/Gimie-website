const steps = [
  {
    number: "01",
    title: "Discover what you love",
    description:
      "Browse recommendations from people whose taste you trust. Follow creators, explore curations, and let AI introduce you to products you didn't know you needed — but instantly want.",
    color: "#8D93CB",
    bg: "#8D93CB10",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
        />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Save and organize it",
    description:
      "Add anything to your wishlists in one tap. Build public collections for your audience or private lists for yourself. Organize by moment, mood, or aesthetic — your taste, your structure.",
    color: "#F7769B",
    bg: "#F7769B10",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
        />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Buy with confidence",
    description:
      "When you're ready, every saved product connects directly to its store. Gimie removes the friction between desire and decision — so you shop with clarity, not doubt.",
    color: "#FFDBED",
    bg: "#FFDBED30",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
        />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 lg:py-36 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-8 h-px bg-[#8D93CB]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#8D93CB]">
              How it Works
            </span>
            <span className="w-8 h-px bg-[#8D93CB]" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tight text-[#111111]">
            A journey built around{" "}
            <span className="font-serif-accent font-normal text-[#F7769B]">your desire</span>
          </h2>
          <p className="mt-5 text-gray-500 text-base lg:text-lg leading-relaxed">
            Three steps. Zero friction. From the first discovery to the moment of purchase.
          </p>
        </div>

        {/* Steps */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-10 relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-12 left-[22%] right-[22%] h-px bg-gradient-to-r from-[#8D93CB]/30 via-[#F7769B]/30 to-[#FFDBED]/60" />

          {steps.map((step, i) => (
            <div
              key={i}
              className="relative flex flex-col items-center text-center lg:items-start lg:text-left"
            >
              {/* Number + icon */}
              <div className="relative mb-8">
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center border-2 border-white shadow-lg"
                  style={{ backgroundColor: step.bg, borderColor: step.color + "30", color: step.color }}
                >
                  {step.icon}
                </div>
                <div
                  className="absolute -top-3 -right-3 w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                  style={{ backgroundColor: step.color }}
                >
                  {step.number.slice(1)}
                </div>
              </div>

              {/* Step number label */}
              <span className="text-[10px] font-bold tracking-widest uppercase mb-3" style={{ color: step.color }}>
                Step {step.number}
              </span>

              {/* Title */}
              <h3 className="text-xl font-bold text-[#111111] mb-3 leading-snug">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom coming soon strip */}
        <div className="mt-20 flex flex-col sm:flex-row items-center justify-center gap-4 pt-10 border-t border-gray-100">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111111] text-white text-sm font-semibold cursor-default select-none">
            <span className="w-2 h-2 rounded-full bg-[#F7769B] animate-pulse" />
            Your dream app is coming soon
          </div>
        </div>
      </div>
    </section>
  );
}
