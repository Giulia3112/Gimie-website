import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Gimie — Where Discovery Becomes Purchase",
  description:
    "Gimie is a social commerce platform powered by AI. Discover products, save wishlists, and move from inspiration to purchase faster.",
  keywords: ["social commerce", "wishlists", "AI shopping", "product discovery"],
  openGraph: {
    title: "Gimie — Where Discovery Becomes Purchase",
    description:
      "Discover, save, and shop through public wishlists, trusted recommendations, and AI-powered product discovery.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col antialiased bg-white text-[#111111]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
