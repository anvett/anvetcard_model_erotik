import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import { Poppins } from "next/font/google";

export const metadata = {
  title: "Erotik Sex Shop - Sin tabú ni mitos",
  description:
    "Explora tu lado más sensual en Erotik. Lencería, juguetes, cosmética íntima y más, con atención experta y discreción garantizada.",
  keywords: "sex shop, erotismo, juguetes, lencería, bdsm, placer, Erotik",
  authors: [{ name: "Erotik Sex Shop" }],
  robots: "index, follow",
  openGraph: {
    title: "Erotik Sex Shop - Sin tabú ni mitos",
    description:
      "Explora tu lado más sensual en Erotik. Lencería, juguetes, cosmética íntima y más, con atención experta y discreción garantizada.",
    url: "https://erotik.anvetcard.com",
    images: [
      {
        url: "https://erotik.anvetcard.com/assets/images/shared.jpg",
        alt: "Erotik Sex Shop - Logo",
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Erotik Sex Shop",
    description:
      "Más de 2000 productos eróticos. Discreción, asesoría y placer garantizados.",
    images: ["https://erotik.anvetcard.com/assets/images/shared.jpg"],
  },
  icons: {
    icon: "/assets/icons/favicon.ico",
    shortcut: "/assets/icons/favicon.ico",
    apple: "/assets/icons/favicon.ico",
  },
  manifest: "/site.webmanifest",
};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
};

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "700", "900"],
});

export default function RootLayout({ children }) {
  const menuConfig = [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#services" },
    { label: "Galería", href: "#galeria" },
  ];

  const footerLinks = [...menuConfig];

  return (
    <html lang="es">
      <body
        suppressHydrationWarning
        className={`${poppins.className} min-h-screen flex flex-col bg-primary text-light`}
      >
        <Navbar
          bgColor="bg-dark"
          textColor="text-primary"
          borderColor="border-secondary"
          logoSrc="/assets/images/logo_navbar.png"
          menuItems={menuConfig}
          linkTextSize="text-size-2"
          navTextSize="text-size-4"
          mobileMenuBg="bg-primary"
          mobileMenuTextColor="text-light"
          mobileIconColor="text-light"
          mobileIconSize="w-10 h-10"
          customMobileIcon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-8 h-8 text-light shadow-md shadow-light"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          }
        />
        <main>{children}</main>
        <Footer
          bgColor="bg-gradient-dark"
          bgSecondColor="bg-dark"
          textColor="text-light"
          borderColor="border-secondary"
          footerLinks={footerLinks}
          linkTextSize="text-size-1"
          footerLogo="/assets/images/logo_footer.png"
          counterOptions={{
            namespace: "anvetcard",
            counterKey: "erotik_visitas",
            buttonLabel: "Contador de visitas",
            buttonStyles: "btn btn-rounded text-light border-light text-size-1",
            modalMessageText: "Actualmente {count} personas han visitado tu sitio.",
            modalBg: "bg-gradient-accent",
            modalTextColor: "text-dark",
            modalPadding: "p-6",
            modalRounded: "rounded-xl",
            modalShadow: "shadow-xl shadow-dark",
            buttonCloseText: "Cerrar",
            buttonCloseStyles: "main-button",
          }}
          copyrightText="© 2025 Anvetcorp SAS - Todos los derechos reservados."
          copyrightColor="text-light"
          copyrightSize="text-size-2"
        />
      </body>
    </html>
  );
}
