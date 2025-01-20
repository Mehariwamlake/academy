import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import ToasterProvider from "@/components/providers/ToasterProvider";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "next-themes";
import "primereact/resources/themes/lara-light-indigo/theme.css"; // PrimeReact theme CSS
import "primereact/resources/primereact.min.css"; // PrimeReact core CSS
import "primeicons/primeicons.css"; // PrimeIcons CSS
import ConvexClientProvider from "@/components/providers/ConvexClientProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tech Vision - Computer Science Bootcamp",
  description: "Tech Vision is a computer science Bootcamp founded in Addis Abeba to address the gap in the education system for aspiring software engineers.",
  verification: { google: "XhpJSBzY9kvONBvn_remUPHFqPOlkDrOFqVbkP66wD0" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY!}>
      <html lang="en">
        <head>
          <meta name="google-adsense-account" content="ca-pub-6080997488157974" />
        </head>
        <body className={inter.className}>
          <SpeedInsights />
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <ConvexClientProvider>
              
              {children}
            </ConvexClientProvider>
            <ToasterProvider />
          </ThemeProvider>
          <Analytics />
        </body>
      </html>
    </ClerkProvider>
  );
}
