import type {Metadata} from "next";
import Header from "@/components/site/header";
import Footer from "@/components/site/footer";
import { Toaster } from "@/components/ui/sonner";
import Motion from "./motion";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/components.css";
import "./styles/editorial.css";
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
    <link rel="preload" href="/fonts/dm-sans-regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><link rel="preload" href="/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structuredData).replace(/</g,'\u003c')}}/></head><body><a className="skip-link" href="#main">Skip to content</a><Header/><Motion/>{children}<Footer/><Toaster theme="light" position="bottom-right" duration={2400}/></body></html>
}
