export default function ScentsOfColoursSection() {
  return (
    <section
      aria-label="Scents of Colours"
      className="relative w-full overflow-hidden"
    >
      <video
        src="/assets/Videos/find.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="block h-auto w-full"
      />
    </section>
  );
}
