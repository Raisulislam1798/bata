import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import BlackNav from "./component/BlackNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Make Your Way–Bata ",
  description: " Make Your Way–Bata ",
  icons: {
    icon: "/bata_43866b82-8696-433a-bd50-0036cd4dfb2d_32x32.jxl", 
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col ">
        <BlackNav/>
        <Navbar/>
        {children}
        <Footer/>
        </body>
    </html>
  );
}
