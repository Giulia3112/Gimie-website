const features = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    ),
    title: "Public Wishlists",
    description:
      "Create and share beautifully curated wishlists. Organize by mood, season, or occasion — and let your audience shop your taste directly.",
    accent: "#FFDBED",
    accentText: "#c4628a",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
    ),
    title: "Smart Product Discovery",
    description:
      "Discover products through people, not ads. Gimie surfaces what matters by following the signals of trust, style, and shared desire.",
    accent: "#8D93CB",
    accentText: "#5a61a8",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        />
      </svg>
    ),
    title: "AI-Powered Recommendations",
    description:
      "Let AI surface products aligned with your evolving taste — beyond categories, beyond keywords. Recommendations that feel personally selected.",
    accent: "#F7769B",
    accentText: "#c4506e",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
        />
      </svg>
    ),
    title: "Direct Shopping Links",
    description:
      "Every saved item connects directly to its retailer. Move from saved to purchased without friction — in one seamless, trusted click.",
    accent: "#FFDBED",
    accentText: "#c4628a",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
    title: "Creator & Brand Insights",
    description:
      "Understand what drives action. Creators see which recommendations resonate; brands access high-quality signals around real purchase intent.",
    accent: "#8D93CB",
    accentText: "#5a61a8",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
          d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
        />
      </svg>
    ),
    title: "Centralized Shopping Inspiration",
    description:
      "One place for everything you love. Bring together inspiration from social media, editorial content, and personal discovery — organized and always shoppable.",
    accent: "#F7769B",
    accentText: "#c4506e",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-28 lg:py-36 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-16 lg:mb-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-px bg-[#F7769B]" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#F7769B]">
              Platform Features
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tight text-[#111111]">
            Everything you need to{" "}
            <span className="font-serif-accent font-normal text-[#8D93CB]">
              shop with intention
            </span>
          </h2>
          <p className="mt-5 text-gray-500 text-base lg:text-lg leading-relaxed">
            A complete platform designed around how people actually discover and buy products
            — through trust, taste, and meaningful connections.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {features.map((feature, i) => (
            <div
              key={i}
              className="group relative rounded-2xl bg-white border border-gray-100 p-7 hover:border-gray-200 hover:shadow-lg hover:shadow-gray-100/60 transition-all duration-300"
            >
              {/* Icon */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-5"
                style={{ backgroundColor: feature.accent, color: feature.accentText }}
              >
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-base font-semibold text-[#111111] mb-2 group-hover:text-[#111111]">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-400 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover accent line */}
              <div
                className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(90deg, ${feature.accent}, transparent)` }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
