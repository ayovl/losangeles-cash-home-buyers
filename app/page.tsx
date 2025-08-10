"use client";

import { motion } from "framer-motion";
import ModernHeader from "@/components/ModernHeader";
import ModernHero from "@/components/ModernHero";
import StatsSection from "@/components/StatsSection";
import ModernProcess from "@/components/ModernProcess";
import ValueProposition from "@/components/ValueProposition";
import ModernTestimonials from "@/components/ModernTestimonials";
import ModernComparison from "@/components/ModernComparison";
import ModernFAQ from "@/components/ModernFAQ";
import ModernContact from "@/components/ModernContact";
import SituationsWeHelp from "@/components/SituationsWeHelp";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <ModernHeader />
      <ModernHero />
      <StatsSection />
      <ModernProcess />
      <SituationsWeHelp />
      <WhyChooseUs />
      <ValueProposition />
      <ModernTestimonials />
      <ModernComparison />
      <ModernFAQ />
      <ModernContact />
    </div>
  );
}