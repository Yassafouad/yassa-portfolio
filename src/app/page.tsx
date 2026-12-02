import { Hero } from "@/components/sections/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { ClientWork } from "@/components/sections/ClientWork";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Lab } from "@/components/sections/Lab";
import { About } from "@/components/sections/About";
import { Reviews } from "@/components/sections/Reviews";
import { ContactCta } from "@/components/sections/ContactCta";

export default function Home() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <SelectedWork />
      <ClientWork />
      <Services />
      <Process />
      <Lab />
      <About />
      <Reviews />
      <ContactCta />
    </>
  );
}
