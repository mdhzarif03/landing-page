import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";
export const metadata: Metadata = { title: { default: "Hishora — Orders, under control.", template: "%s | Hishora" }, description: "A calmer way to manage orders, customers, cash on delivery and courier fulfilment for growing commerce businesses." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><SmoothScroll /><Navbar />{children}<Footer /></body></html>; }