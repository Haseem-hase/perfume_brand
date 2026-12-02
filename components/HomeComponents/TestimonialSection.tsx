import TestimonialCards from "@/components/HomeComponents/TestimonialCards";
import { Creepster } from "next/font/google";

const creepster = Creepster({ weight: "400", subsets: ["latin"] });

export default function TestimonialSection() {
  return (
    <section className="py-16 px-10">
      <h2 className={`${creepster.className} text-center text-4xl md:text-5xl uppercase mb-8`} style={{ color: "#8A9F6A" }}>
        What People Say
      </h2>
      <TestimonialCards />
    </section>
  );
}
