import type { Metadata } from "next";


import "./globals.css";
import ToasterProvider from "@/components/providers/ToasterProvider";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "next-themes";
import "primereact/resources/themes/lara-light-indigo/theme.css"; // PrimeReact theme CSS
import "primereact/resources/primereact.min.css"; // PrimeReact core CSS
import "primeicons/primeicons.css"; // PrimeIcons CSS
import ConvexClientProvider from "@/components/providers/ConvexClientProvider";


export const metadata: Metadata = {
  title: "Tech Vision - Computer Science Bootcamp",
  description: "Tech Vision is a computer science Bootcamp founded in Addis Abeba to address the gap in the education system for aspiring software engineers.",
  verification: { google: "XhpJSBzY9kvONBvn_remUPHFqPOlkDrOFqVbkP66wD0" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  
  return (
      <html lang="en" suppressHydrationWarning>
        <head>
          <meta name="google-adsense-account" content="ca-pub-6080997488157974" />
        </head>
        <body>
          <SpeedInsights />
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
            <ConvexClientProvider>
              
              {children}
            </ConvexClientProvider>
            <ToasterProvider />
          </ThemeProvider>
          <Analytics />
        </body>
      </html>
  
  );
}
