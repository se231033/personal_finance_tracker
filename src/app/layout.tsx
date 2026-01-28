import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { TransactionProvider } from "@/context/TransactionContext";
import { ToastProvider } from "@/components/ui/Toast/Toast";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Personal Finance Tracker",
  description: "Track your income and expenses with ease.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ToastProvider>
          <TransactionProvider>{children}</TransactionProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
