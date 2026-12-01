import type { Metadata } from "next";
import { Prompt } from "next/font/google";
import "./globals.css";

import { TopBar } from "../components/layout/TopBar";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { MobileStickyBar } from "../components/layout/MobileStickyBar";
import { JsonLd } from "../components/seo/JsonLd";
import { buildGlobalGraph } from "../lib/schema";
import { SITE, SITE_URL, absoluteUrl } from "../data/site-config";

const prompt = Prompt({
  weight: ['400', '600', '700', '800'],
  subsets: ['thai', 'latin'],
  display: 'swap',
  variable: '--font-prompt',
});

const HOME_TITLE =
  "N&M18 TRANSPORT - รถกระบะตู้ทึบรับจ้าง ย้ายบ้าน ย้ายคอนโด กรุงเทพฯ ฝั่งธนบุรี เริ่ม 1,000.-";
const HOME_DESCRIPTION =
  "N&M18 TRANSPORT บริการรถกระบะตู้ทึบรับจ้างและรถ 4 ล้อใหญ่ ย้ายบ้าน ย้ายคอนโด ย้ายหอพัก ฝั่งธนบุรี กรุงเทพฯ ปทุมธานี นนทบุรี ชลบุรี ระยอง และขนส่งทั่วไทย พร้อมทีมยกของ เริ่มต้น 1,000 บาท โทร 095-801-0958 LINE @952yyanc";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: "%s | N&M18 TRANSPORT"
  },
  description: HOME_DESCRIPTION,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE_URL }],
  creator: SITE.name,
  publisher: SITE.legalName,
  manifest: '/site.webmanifest',
  keywords: [
    "รถกระบะตู้ทึบรับจ้าง",
    "รถกระบะรับจ้างย้ายบ้าน",
    "รถรับจ้างย้ายคอนโด",
    "ย้ายบ้านฝั่งธนบุรี",
    "ย้ายคอนโดฝั่งธนบุรี",
    "รถรับจ้างขนของ",
    "รถ 4 ล้อใหญ่รับจ้าง",
    "รถขนของ กรุงเทพ ปริมณฑล",
    "รับส่งสัตว์เลี้ยง Pet Taxi",
    "ขนส่งมอเตอร์ไซค์ บิ๊กไบค์",
    "รถรับจ้าง ปทุมธานี",
    "รถรับจ้าง นนทบุรี",
    "รถรับจ้าง ชลบุรี",
    "รถรับจ้าง ระยอง",
    "N&M18 TRANSPORT",
    "เอ็นแอนด์เอ็ม 18 ทรานสปอร์ต"
  ],
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE.name,
    images: [
      {
        url: absoluteUrl(SITE.ogImage),
        width: SITE.ogImageWidth,
        height: SITE.ogImageHeight,
        alt: "N&M18 TRANSPORT บริการรถกระบะตู้ทึบรับจ้าง ย้ายบ้าน ย้ายคอนโด ฝั่งธนบุรี กรุงเทพฯ ปริมณฑล",
        type: "image/jpeg",
      }
    ],
    locale: SITE.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [absoluteUrl(SITE.ogImage)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const globalGraph = buildGlobalGraph();

  return (
    <html lang="th" className={`${prompt.variable} overflow-x-hidden`}>
      <head>
      </head>
      <body className="overflow-x-hidden w-full relative min-h-screen flex flex-col">
        {/* Global @graph: MovingCompany/LocalBusiness + WebSite entities.
            Server-rendered on every route, single #organization @id. */}
        <JsonLd id="moving-company-jsonld" data={globalGraph} />
        <TopBar />
        <Header />
        <div className="flex-1 w-full overflow-x-hidden">
          {children}
        </div>
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  );
}
