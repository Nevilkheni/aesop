import { Geist, Geist_Mono } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Header";
import Footer from "@/components/Footer";
import { IoChatboxOutline } from "react-icons/io5";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});


export const metadata = {
  title: "Next.js App",
  description: "Next.js with Tailwind + Fonts",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable}`}
    >
      <body className="antialiased font-sans">
        <Navbar />
        {children}
        <Footer />
        <button className=" fixed font-extrabold right-5 bottom-15 cursor-pointer bg-[#333333] rounded-full text-white border-white border-2  p-5"><IoChatboxOutline />

        </button>
      </body>
    </html>
  );
}
