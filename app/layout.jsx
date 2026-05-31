import "./globals.css";
import { Inter, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import BookingProvider from "@/components/booking/BookingProvider";
import LekBot from "@/components/LekBot/LekBot";
import PersonalizationModal from "@/components/PersonalizationModal";
import IntentHighlighter from "@/components/IntentHighlighter";
import ActivityFeed from "@/components/ActivityFeed";
import CustomCursor from "@/components/ui/CustomCursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  title: "LekTech — You don't just learn technology. You build the future.",
  description:
    "LekTech is an IT services company and EdTech platform — education, development, research, and design. Join our internship program and build the future.",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  metadataBase: new URL("https://lektech.example"),
  openGraph: {
    title: "LekTech",
    description:
      "Premium IT services & EdTech — courses, internships, development, research, and design.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body className="bg-ink-950 text-white antialiased overflow-x-hidden">
        <ScrollProgress />
        <CustomCursor />
        <BookingProvider>
          <Navbar />
          {children}
          <Footer />
          <ActivityFeed />
          <LekBot />
          <PersonalizationModal />
          <IntentHighlighter />
        </BookingProvider>
      </body>
    </html>
  );
}
