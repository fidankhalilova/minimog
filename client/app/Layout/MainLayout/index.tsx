"use client";
import Header from "./Header";
import Footer from "./Footer";
// import { usePathname } from "next/navigation";
export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  //const pathname = usePathname();
  // if (pathname === "/home") {
  //   return <>{children}</>;
  // }
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
