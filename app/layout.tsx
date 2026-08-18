import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const poppins = localFont({
  src: [
    { path: "./fonts/Poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Poppins-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--fonte",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rota Católica, hospedagem do Vale do Paraíba pelo calendário das romarias",
  description:
    "A busca de hospedagem começa pela romaria e não pela data. Disponibilidade única, pedido confirmado pelo hoteleiro e roteiro de duas noites entre Aparecida, Guaratinguetá e Cachoeira Paulista.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={poppins.variable}>
      <body>{children}</body>
    </html>
  );
}
