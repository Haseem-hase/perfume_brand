import TestimonialCards from "@/components/HomeComponents/TestimonialCards";

export default function TestimonialSection() {
  return (
    <section className="py-16 px-10">
      <h2 className="text-center text-3xl font-bold tracking-tight md:text-5xl uppercase mb-8" style={{ color: "#8A9F6A" }}>
        What People Say
      </h2>
      <TestimonialCards />
    </section>
  );
}
