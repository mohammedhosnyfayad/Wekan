import CounterNum from "../Counter";
import { motion } from "motion/react"
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "من نحن | Wekan - ويكان",
  description:
    "تعرف على Wekan، شريكك في التسويق الرقمي وتصميم المحتوى الإبداعي وتصميم وبرمجة المواقع الإلكترونية لمساعدة العلامات التجارية على النمو.",
};
export default function About() {
  return (
    <AboutClient/>
  );
}