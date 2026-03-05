import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/theme-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "FinancePath — Your Step-by-Step Financial Plan. No Overwhelm.",
  description:
    "Answer a few questions. Get a clear roadmap. Build financial stability with confidence. FinancePath is the beginner personal finance operating system.",
  keywords: ["personal finance", "financial roadmap", "budgeting", "debt payoff", "savings", "investing for beginners"],
  openGraph: {
    title: "FinancePath — Your Step-by-Step Financial Plan",
    description: "Build financial stability step by step. No overwhelm.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
