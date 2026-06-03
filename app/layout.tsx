import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/ui/Navbar";

export const metadata: Metadata = {
  title: "Mini Car",
  description: "Car Management System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}