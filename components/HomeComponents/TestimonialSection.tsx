import TestimonialCards from "@/components/HomeComponents/TestimonialCards";

export default function TestimonialSection() {
  return (
    <section className="py-16 px-10">
      <h2 className="text-center text-5xl font-light tracking-tight md:text-7xl uppercase mb-8" style={{ color: "#8A9F6A" }}>
        What People Say
      </h2>
      <TestimonialCards />
    </section>
  );
}
