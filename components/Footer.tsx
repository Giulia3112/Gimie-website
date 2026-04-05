const footerLinks = [
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Contact", href: "mailto:hello@gimie.com" },
  { label: "Instagram", href: "https://instagram.com" },
];

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white">
      {/* Top divider with gradient */}
      <div className="h-px bg-gradient-to-r from-[#8D93CB] via-[#F7769B] to-[#FFDBED]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          {/* Brand */}
          <div className="text-center md:text-left space-y-1">
            <p className="text-xl font-bold tracking-tight">Gimie</p>
            <p className="text-sm text-gray-400">Social Commerce, Reimagined</p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Gimie. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F7769B] animate-pulse" />
            <span className="text-xs text-gray-500">Beta launching soon</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
