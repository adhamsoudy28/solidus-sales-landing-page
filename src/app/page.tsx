import { Classroom } from "@/components/Classroom";
import { Comparison } from "@/components/Comparison";
import { Faq } from "@/components/Faq";
import { Format } from "@/components/Format";
import { Hero } from "@/components/Hero";
import { Hub } from "@/components/Hub";
import { LeadDialog } from "@/components/LeadDialog";
import { Parts } from "@/components/Parts";
import { Roadblocks } from "@/components/Roadblocks";
import { ScrollPolish } from "@/components/ScrollPolish";
import { FinalCta, Footer, Nav, StickyCta, Offer, PitchCard, Trainer } from "@/components/Sections";
import { WhoFor } from "@/components/WhoFor";

export default function Page() {
  return (
    <>
      <Nav />
      <main className="page">
        <Hero />
        <Hub />
        <Format />
        <Parts />
        <Trainer />
        <Classroom />
        <Roadblocks />
        <PitchCard />
        <Comparison />
        <WhoFor />
        <Offer />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyCta />
      <LeadDialog />
      <ScrollPolish />
    </>
  );
}
