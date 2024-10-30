import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";

import "./globals.css";
import ToasterProvider from "@/components/providers/ToasterProvider";

import { ThemeProvider } from "next-themes";

const inter = Inter({ subsets: ["latin"] });
verification: { google: "<meta  />" }
export const metadata: Metadata = {
  title: "Tech Vision",
  description: "Empowering minds, shaping future",
  verification: { google: "XhpJSBzY9kvONBvn_remUPHFqPOlkDrOFqVbkP66wD0" },
  
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={inter.className}>
        <ThemeProvider attribute='class' defaultTheme='system' enableSystem>
            
          
          <ToasterProvider />
          {children}
          </ThemeProvider>
          </body>
      </html>
    </ClerkProvider>
  );
}
