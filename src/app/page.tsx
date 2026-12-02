import { Hero } from "@/components/sections/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { ClientWork } from "@/components/sections/ClientWork";

export default function Home() {
  return (
    <>
      <Hero />
      <ProofStrip />
      <SelectedWork />
      <ClientWork />
    </>
  );
}
