import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Soup | Manhattan",
  description:
    "Luxury is Patient. The Soup is a Manhattan-based luxurious and high-end restaurant.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"
          defer
        ></script>
      </head>
      <body
        suppressHydrationWarning
        className="bg-[#F4EBE1] text-[#2c1608] antialiased min-h-screen selection:bg-[#f91814] selection:text-white font-inter"
      >
        {children}
      </body>
    </html>
  );
}
