import React from 'react'
import { motion } from "motion/react"
import Image from 'next/image'
import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "خدماتنا | Wekan - ويكان",
  description:
    "اكتشف خدمات Wekan في التسويق الرقمي، وإدارة الحملات الإعلانية، وتصميمات السوشيال ميديا، وتصميم الشعارات، وتصميم وبرمجة المواقع الإلكترونية وصناعة المحتوى الإبداعي.",
};


export default function Services() {
return(

    <ServicesClient/>
)
}
