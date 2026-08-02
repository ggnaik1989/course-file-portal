import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { PageTransition } from "@/components/layout/PageTransition";
import { ToastProvider } from "@/components/ui/toast";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Course File Portal",
  description:
    "Create, manage, and export complete academic Course Files — Part I, II & III — in one structured workspace.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <ToastProvider>
          <CustomCursor />
          <Navbar />
          <PageTransition>
            <main className="min-h-screen pt-20">{children}</main>
          </PageTransition>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
