import React from "react";
import Navbar from "../../components/marketing/Navbar";
import Footer from "../../components/marketing/Footer";

export default function MarketingLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 flex flex-col relative">{children}</main>
      <Footer />
    </div>
  );
}
