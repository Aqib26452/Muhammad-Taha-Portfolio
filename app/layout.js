import { Jost, Playfair_Display } from "next/font/google";
import Nav from "../components/Nav";
import ScrollTop from "../components/ScrollTop";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--sans",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--serif",
});
export const metadata = { title: "M-Taha | Mechanicial Engineer" };

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${jost.variable} ${playfair.variable}`}>
      <body className="bg-ink font-sans text-[15px] font-light leading-relaxed text-neutral-800">
        <Nav />
        {children}
        <ScrollTop />
      </body>
    </html>
  );
}
