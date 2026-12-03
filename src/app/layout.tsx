import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Na Régua",
  description:
    "Aplicativo para Gestão de Agendamento de clientes e serviços de Barbearia",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="relative flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="system">
          <div className="relative h-50 bg-[#FFE600]">
            <svg
              viewBox="0 0 550 80"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute bottom-0 left-0 w-full h-20 fill-surface"
            >
              <path
                d="M0 10
   C180 10 220 80 420 80
   S680 0 860 20
   S1120 100 1440 35
   L1440 120
   L0 120
   Z"
              />
            </svg>
          </div>
          <div className="absolute w-full max-h-min top-[50%] z-10 ">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
