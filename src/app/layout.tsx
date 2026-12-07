import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { LangProvider, LocalizationProvider } from "@/locales";
import { Toaster } from "sonner";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "La Boda de Ricardo y Nora",
  description:
    "Acompáñanos a celebrar nuestra boda el 13 de marzo de 2027. Conoce nuestra historia de amor, los detalles del evento y confirma tu asistencia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${poppins.variable} antialiased`}>
        <LangProvider>
          <LocalizationProvider>
            {children}
            <Toaster />
          </LocalizationProvider>
        </LangProvider>
      </body>
    </html>
  );
}
