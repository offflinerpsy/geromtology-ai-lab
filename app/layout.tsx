import type {Metadata} from "next";
import Header from "@/components/site/header";
import Footer from "@/components/site/footer";
import Motion from "./motion";
import "./globals.css";
import "./premium.css";
import "./hero-animation.css";
import "./atlas.css";
import "./atlas-cinematic.css";
import "./audit-refinement.css";
import "./visual-system.css";
import "./funnel-system.css";
import "./beui-redesign.css";
import "./beui-home-footer.css";
import "./beui-tests-hub.css";
import "./beui-hubs-funnel.css";
import "./beui-articles.css";
import "./beui-polish.css";
import { SITE_ORIGIN, organizationStructuredData, websiteStructuredData } from "@/lib/seo";

export const metadata:Metadata={
  metadataBase:new URL(SITE_ORIGIN),
  title:{
    default:"Gerontology.app | Biological Age Calculator, Lab Tests & Healthy Aging",
    template:"%s | Gerontology.app",
  },
  description:"Calculate your biological age from routine US bloodwork, compare longevity lab tests, and plan for healthy aging with tools reviewed by gerontology professors.",
  icons:{icon:"/favicon.svg",shortcut:"/favicon.svg"},
};

const structuredData = [websiteStructuredData, organizationStructuredData];

export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){
  return <html lang="en"><head>
    <link rel="alternate" type="application/rss+xml" title="ProAge Atlas RSS" href="https://gerontology.app/rss.xml" />
    <link rel="alternate" type="text/markdown" title="ProAge Atlas LLMs Index" href="https://gerontology.app/llms.txt" />
    <link rel="preload" href="/fonts/dm-sans-regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><link rel="preload" href="/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,'\u003c')}}/></head><body><a className="skip-link" href="#main">Skip to content</a><Header/><Motion/>{children}<Footer/></body></html>
}
