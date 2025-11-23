import "./globals.css";
import React from "react";
import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";

export const metadata = {
  title: "Portofolio Lutfi",
  description: "Portofolio Frontend Developer Lutfi",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-gray-50">
        <Navbar />
        {/* Elemen ScrollVelocity */}

        {/* Konten utama */}
        {children}

        {/* Footer */}
        <Footer />

      </body>
    </html>
  );
}
