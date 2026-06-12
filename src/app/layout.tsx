import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'CryptoTrade: Free Crypto Trading & Social Investing App',
  description: 'Invest in cryptocurrencies, post your trades, and manage your portfolio with zero fees on CryptoTrade. Join a vibrant community of traders today.',
  keywords: ["crypto trading app, free crypto trading, social investing, cryptocurrency, bitcoin, ethereum, invest, trade, blockchain, fintech"],
  openGraph: {
    "title": "CryptoTrade: Free Crypto Trading & Social Investing App",
    "description": "Invest in cryptocurrencies, post your trades, and manage your portfolio with zero fees on CryptoTrade. Join a vibrant community of traders today.",
    "url": "https://www.cryptotrade.com",
    "siteName": "CryptoTrade",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/trading-stock-stock-market-business-graph-trading-investment-broker-stock-exchange-market_169016-66676.jpg",
        "alt": "Crypto trading app dashboard"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "CryptoTrade: Free Crypto Trading & Social Investing App",
    "description": "Invest in cryptocurrencies, post your trades, and manage your portfolio with zero fees on CryptoTrade. Join a vibrant community of traders today.",
    "images": [
      "http://img.b2bpic.net/free-photo/trading-stock-stock-market-business-graph-trading-investment-broker-stock-exchange-market_169016-66676.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${publicSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
