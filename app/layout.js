import { Inter } from "next/font/google";
import "./globals.css";
import BubbleField from "@/components/BubbleField";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  title: "Attendance 360 — AI-Powered Attendance From Existing CCTV",
  description:
    "AI-powered attendance tracking on the cameras you already have. No new hardware. No manual registers. A Krazio Cloud product.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}>
        <BubbleField />
        {children}
      </body>
    </html>
  );
}
