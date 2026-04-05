import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col pt-16 overflow-x-hidden"
    >
      {/* Subtle top gradient wash */}
      <div className="absolute inset-x-0 top-0 h-96 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFDBED]/10 via-transparent to-transparent" />
      </div>

      {/* Main hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full flex-1 flex items-center">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center w-full py-20 lg:py-28">
          {/* Left: Text */}
          <div className="flex flex-col gap-7">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 w-fit">
              <span className="w-6 h-px bg-[#F7769B]" />
              <span className="text-xs font-semibold tracking-widest uppercase text-[#F7769B]">
                Social Commerce, Reimagined
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight text-[#111111]">
              Where{" "}
              <span className="font-serif-accent font-normal text-[#8D93CB]">
                discovery
              </span>
              <br />
              becomes{" "}
              <span className="font-serif-accent font-normal text-[#F7769B]">
                purchase
              </span>
            </h1>

            {/* Central phrase */}
            <div className="py-4 border-y border-gray-100">
              <p className="text-2xl lg:text-3xl font-bold tracking-tight text-[#111111]">
                Find it.{" "}
                <span className="text-[#8D93CB]">Love it.</span>{" "}
                <span className="text-[#F7769B]">Buy it.</span>
              </p>
            </div>

            {/* Subheadline */}
            <p className="text-base lg:text-lg text-gray-500 leading-relaxed max-w-md">
              Gimie transforms product discovery into a seamless path from inspiration to
              purchase. Save, share, and shop through public wishlists, trusted
              recommendations, and AI‑powered discovery — built for the way modern consumers
              connect around taste.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 pt-2">
              <div className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#111111] text-white text-sm font-semibold cursor-default select-none">
                <span className="w-2 h-2 rounded-full bg-[#F7769B] animate-pulse" />
                Your dream app is coming soon
              </div>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-gray-200 text-[#111111] text-sm font-semibold hover:border-[#F7769B] hover:text-[#F7769B] transition-all duration-300"
              >
                How it Works
              </a>
              <a
                href="#features"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-gray-200 text-[#111111] text-sm font-semibold hover:border-[#8D93CB] hover:text-[#8D93CB] transition-all duration-300"
              >
                Features
              </a>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4 pt-2">
              <div className="flex -space-x-2">
                {["#FFDBED", "#8D93CB", "#F7769B", "#c4c8e8"].map((color, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: color }}
                  >
                    {["S", "M", "A", "J"][i]}
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 font-medium">
                Join Gimie early adopters for shopping through non-invasive discovery
              </p>
            </div>
          </div>

          {/* Right: iPhone Mockup */}
          <div className="flex justify-center lg:justify-end animate-float">
            <div className="relative w-full max-w-sm xl:max-w-md">
              {/* Soft glow behind the phone */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#FFDBED]/50 via-[#8D93CB]/20 to-[#F7769B]/30 blur-3xl scale-110 rounded-full" />
              <Image
                src="/gimie-mockup.png"
                alt="Gimie app on iPhone"
                width={480}
                height={600}
                className="relative w-full h-auto drop-shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Glow atmosphere — absolute, rises from bottom to cover phone base */}
      <div className="absolute inset-x-0 bottom-0 h-[28rem] lg:h-[36rem] pointer-events-none z-20">
        {/* Pink left blob */}
        <div
          className="absolute -left-40 bottom-0 w-[700px] h-[22rem] rounded-full opacity-90"
          style={{
            background: "radial-gradient(ellipse, #FFDBED 0%, transparent 60%)",
            filter: "blur(70px)",
          }}
        />
        {/* Blue/violet center-left blob */}
        <div
          className="absolute left-[10%] bottom-4 w-[800px] h-[26rem] rounded-full opacity-85"
          style={{
            background: "radial-gradient(ellipse, #8D93CB 0%, transparent 58%)",
            filter: "blur(80px)",
          }}
        />
        {/* Rose center-right blob */}
        <div
          className="absolute right-[10%] bottom-2 w-[750px] h-[24rem] rounded-full opacity-88"
          style={{
            background: "radial-gradient(ellipse, #F7769B 0%, transparent 58%)",
            filter: "blur(75px)",
          }}
        />
        {/* Pink right blob */}
        <div
          className="absolute -right-32 bottom-0 w-[600px] h-[20rem] rounded-full opacity-80"
          style={{
            background: "radial-gradient(ellipse, #FFDBED 0%, transparent 60%)",
            filter: "blur(70px)",
          }}
        />

        {/* Top feather — glow fades to transparent so only the phone bottom is covered */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-transparent to-transparent" />

        {/* White floor — seamless transition into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent" />
      </div>
    </section>
  );
}
