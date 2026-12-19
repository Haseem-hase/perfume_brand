import TestimonialCards from "@/components/HomeComponents/TestimonialCards";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function TestimonialSection() {
  return (
    <section className="px-10">
      <ScrollReveal>
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-5xl uppercase mb-6 md:mb-8" style={{ color: "#8A9F6A" }}>
          What People Say
        </h2>
      </ScrollReveal>
      <TestimonialCards />
    </section>
  );
}
