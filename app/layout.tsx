import type { Metadata } from "next";
import { Geist, Geist_Mono ,Alexandria } from "next/font/google";
import "./globals.css";
import Navbar from "./Navbar/navbar";
import Footer from "./footer/Footer";


const alexandria = Alexandria({
  variable: "--font-alexandria",
  subsets: ["arabic"],
});



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});







export const metadata: Metadata = {
  title: "ويكان | Wekan - التسويق الرقمي وبرمجة المواقع",
  description:
    "ويكان تقدم خدمات التسويق الرقمي، وإدارة الحملات الإعلانية، وتصميمات السوشيال ميديا، وتصميم الشعارات، وتصميم وبرمجة المواقع الإلكترونية، وصناعة المحتوى الإبداعي لمساعدة علامتك التجارية على النمو والتميز.",

  openGraph: {
    title: "ويكان | Wekan - التسويق الرقمي وبرمجة المواقع",
    description:
      "نقدم خدمات التسويق الرقمي، وتصميمات السوشيال ميديا، وتصميم وبرمجة المواقع الإلكترونية لمساعدة علامتك التجارية على النمو.",
    type: "website",
    locale: "ar_EG",
    siteName: "Wekan",
    images: [
      {
        url: "/logowekan copy.png",
        width: 1200,
        height: 630,
        alt: "Wekan - التسويق الرقمي وبرمجة المواقع",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "ويكان | Wekan - التسويق الرقمي وبرمجة المواقع",
    description:
      "خدمات التسويق الرقمي وتصميم السوشيال ميديا وتصميم وبرمجة المواقع الإلكترونية.",
    images: ["/logowekan copy.png"],
  },
};
  





export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
        lang="ar"
 

      className={`${alexandria.className} ${alexandria.className} h-full antialiased`}
    >

      <body className={`${alexandria.className} ${alexandria.className}min-h-full flex flex-col`}>
    <Navbar/>
{children}
    <Footer/>
      </body>
    </html>
  );
}
