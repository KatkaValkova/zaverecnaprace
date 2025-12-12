import React from "react";
import { CollaborationSection } from "./sections/CollaborationSection";
import { FooterSection } from "./sections/FooterSection";
import { HeaderSection } from "./sections/HeaderSection";
import { HeroSection } from "./sections/HeroSection";
import { PhilosophySection } from "./sections/PhilosophySection";
import { PortfolioSection } from "./sections/PortfolioSection";
import { ServicesSection } from "./sections/ServicesSection";
import { WorkflowSection } from "./sections/WorkflowSection";
import { Separator } from "../../components/ui/separator";

export const Prototyp = (): JSX.Element => {
  return (
    <div className="bg-white-k w-full min-w-[1440px] flex flex-col pt-[120px]" >
      <HeaderSection />

      <HeroSection />

      <Separator />

      <PhilosophySection />

      <Separator />

      <ServicesSection />

      <Separator />

      <WorkflowSection />

      <Separator />

      <PortfolioSection />

      <Separator />

      <CollaborationSection />

      <FooterSection />
    </div>
  );
};
