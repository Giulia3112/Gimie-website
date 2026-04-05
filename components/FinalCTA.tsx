export default function FinalCTA() {
  return (
    <section className="py-28 lg:py-36 bg-white relative overflow-hidden">
      {/* Background glow blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[400px] rounded-full opacity-30 blur-3xl"
          style={{ background: "radial-gradient(ellipse, #FFDBED 0%, transparent 70%)" }}
        />
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[400px] rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(ellipse, #8D93CB 0%, transparent 70%)" }}
        />
        <div
          className="absolute left-1/2 -translate-x-1/2 top-0 w-[700px] h-[300px] rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(ellipse, #F7769B 0%, transparent 70%)" }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        {/* Label */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="w-8 h-px bg-[#F7769B]" />
          <span className="text-xs font-semibold tracking-widest uppercase text-[#F7769B]">
            The Future of Shopping
          </span>
          <span className="w-8 h-px bg-[#F7769B]" />
        </div>

        {/* Main headline */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-[#111111] mb-6">
          The future of shopping is{" "}
          <span className="font-serif-accent font-normal text-[#8D93CB]">social</span>,{" "}
          <span className="font-serif-accent font-normal text-[#F7769B]">intelligent</span>,{" "}
          and seamless
        </h2>

        {/* Subheadline */}
        <p className="text-base lg:text-lg text-gray-500 leading-relaxed max-w-xl mx-auto mb-10">
          Gimie is building the platform where discovery, community, and commerce converge.
          Join us early and help shape what social shopping becomes next.
        </p>

        {/* Coming soon notice */}
        <div className="flex flex-wrap gap-4 justify-center">
          <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#111111] text-white text-sm font-semibold cursor-default select-none shadow-lg shadow-black/10">
            <span className="w-2 h-2 rounded-full bg-[#F7769B] animate-pulse" />
            Your dream app is coming soon
          </div>
          <a
            href="mailto:hello@gimie.com"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-gray-200 text-[#111111] text-sm font-semibold hover:border-[#8D93CB] hover:text-[#8D93CB] transition-all duration-300"
          >
            Contact Us
          </a>
        </div>

        {/* Trust note */}
        <p className="mt-8 text-xs text-gray-300 tracking-wide">
          Stay tuned · Something big is on the way
        </p>
      </div>
    </section>
  );
}
