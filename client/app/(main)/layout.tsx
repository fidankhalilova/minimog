import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import MainLayout from "../Layout/MainLayout";
import "../globals.css";
import UseQueryProvider from "@/Providers/UseQuery";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Minimong - Next.js E-commerce Template",
  description: "E-commerce Next.js Project 1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <UseQueryProvider>
          <MainLayout>{children}</MainLayout>
        </UseQueryProvider>
      </body>
    </html>
  );
}
