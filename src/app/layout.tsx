import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";

const ofeliaBold = localFont({
  src: "../../public/fonts/OfeliaBold.otf",
  variable: "--font-ofellia-bold",
});

const ofeliaMedium = localFont({
  src: "../../public/fonts/OfeliaMedium.otf",
  variable: "--font-ofellia-medium",
});

const ofeliaLight = localFont({
  src: "../../public/fonts/OfeliaLight.otf",
  variable: "--font-ofellia-light",
});

const ofeliaExtraBold = localFont({
  src: "../../public/fonts/OfeliaExtraBold.otf",
  variable: "--font-ofellia-extrabold",
});

export const metadata: Metadata = {
  title: "Avccrush",
  description: "Avvcrush Suppliments and Foods",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`
          ${ofeliaBold.variable}
          ${ofeliaMedium.variable}
          ${ofeliaLight.variable}
          ${ofeliaExtraBold.variable}
           antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
