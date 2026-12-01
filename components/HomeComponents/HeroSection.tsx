import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden -mt-11 pt-14 flex flex-col">
      {/* Background Image with rounded corners only on top */}
      <div className="relative w-full flex-1 rounded-t-[3rem] overflow-hidden">
        <Image
          src="/assets/Images/Hero1.webp"
          alt="Hero background"
          fill
          priority
          quality={100}
          className="object-cover object-center"
        />
        
        {/* Optional Overlay for better text contrast */}
        {/* <div className="absolute inset-0 bg-black/20" /> */}
        
        {/* Content Container - Ready for your content */}
        <div className="relative z-10 flex h-full items-center justify-center">
          {/* Add your hero content here */}
        </div>
      </div>
    </section>
  );
}
