import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Little Letter for Lokkhi",
  description: "A personal letter, a few favorite memories, and an apology made with love.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
