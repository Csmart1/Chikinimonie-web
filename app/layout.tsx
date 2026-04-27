import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "./context/CartContext";
import LayoutClientWrapper from "@/components/LayoutClientWrapper";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata = {
  title: "Chikinimonie | Taste the Perfection",
  description: "Restaurant, Pastries, and Coffee - The best crunch in town.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased text-brand-dark bg-white">
        <CartProvider>
          {/* This wrapper handles the floating cart and side drawer on every page */}
          <LayoutClientWrapper>
            {children}
          </LayoutClientWrapper>
        </CartProvider>
      </body>
    </html>
  );
}