import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ClerkProvider} from '@clerk/nextjs';
import { ModalProvider } from "@/provider/modal-provider";
import { ToasterProvider } from "@/provider/toast-provider";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Website Admin",
  description: "Belajar Next.js dari awal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={inter.className}>
        <ToasterProvider/>
      <ModalProvider/>  
      {children}</body>
    </html>
    </ClerkProvider>
  );
}