
import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "تواصل معنا | Wekan - ويكان",
  description:
    "تواصل مع Wekan لطلب خدمات التسويق الرقمي، وتصميمات السوشيال ميديا، وتصميم الشعارات، وتصميم وبرمجة المواقع الإلكترونية، ودعنا نساعدك على تطوير علامتك التجارية.",
};

export default function Contact() {
  return <ContactClient />;
}
