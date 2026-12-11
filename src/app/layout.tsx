import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RiceByte Robotics | Travel",
  description:
    "Travel resources and trip updates for the RiceByte Robotics team.",
  icons: { icon: "/images/ricebyte-logo.webp" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
