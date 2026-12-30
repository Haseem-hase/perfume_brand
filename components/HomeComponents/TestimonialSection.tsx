import HeadingMark from "@/components/ui/HeadingMark";
import HeadingReveal from "./HeadingReveal";
import TestimonialCards from "@/components/HomeComponents/TestimonialCards";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function TestimonialSection() {
  return (
    <section id="testimonials" className="px-10">
      <ScrollReveal>
        <h2 className="chapter text-center text-3xl font-bold tracking-tight md:text-5xl uppercase mb-6 md:mb-8">
          <HeadingMark name="quotes" />
          <HeadingReveal><span>What</span>{" "}<span>People</span>{" "}<em>Say</em></HeadingReveal>
        </h2>
      </ScrollReveal>
      <TestimonialCards />
    </section>
  );
}
