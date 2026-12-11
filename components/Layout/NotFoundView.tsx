import Image from "next/image";
import Link from "next/link";

interface NotFoundViewProps {
  line1?: string;
  line2?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function NotFoundView({
  line1 = "The page you are looking for is missing,",
  line2 = "explore our signature scents instead.",
  ctaLabel = "Go Back Home",
  ctaHref = "/",
}: NotFoundViewProps) {
  return (
    <section className="flex min-h-dvh -mt-11 pt-11 w-full flex-col items-center justify-center bg-white px-6 text-center">
      <div className="w-full max-w-4xl">
        {/* 4 [greenLogo] 4 Graphic */}
        <div
          className="flex items-end justify-center gap-0 select-none"
          aria-label="404"
        >
          <span className="text-[9.5rem] sm:text-[13.5rem] md:text-[17rem] lg:text-[20rem] font-semibold leading-[0.82] tracking-tight text-[#2b2421] [font-variant-numeric:lining-nums]">
            4
          </span>
          <div className="relative h-[10.5rem] w-[10.5rem] sm:h-[14.75rem] sm:w-[14.75rem] md:h-[18.75rem] md:w-[18.75rem] lg:h-[22rem] lg:w-[22rem] -mx-6 sm:-mx-9 md:-mx-12 lg:-mx-14 shrink-0 translate-y-2 sm:translate-y-2.5 md:translate-y-3 lg:translate-y-3.5">
            <Image
              src="/assets/logo/greenLogo.png"
              alt="Olour Logo representing 0"
              fill
              priority
              sizes="(max-width: 640px) 168px, (max-width: 768px) 236px, (max-width: 1024px) 300px, 352px"
              className="object-contain"
            />
          </div>
          <span className="text-[9.5rem] sm:text-[13.5rem] md:text-[17rem] lg:text-[20rem] font-semibold leading-[0.82] tracking-tight text-[#2b2421] [font-variant-numeric:lining-nums]">
            4
          </span>
        </div>

        {/* Message Copy */}
        <p className="mx-auto mt-8 max-w-xl text-base sm:text-xl md:text-2xl leading-relaxed text-[#8d796f]">
          {line1}
          <br />
          {line2}
        </p>

        {/* Action Link */}
        <div className="mt-6">
          <Link
            href={ctaHref}
            className="group inline-flex items-center gap-2 text-sm sm:text-base md:text-lg font-bold text-[#2b2421] transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A9F6A]"
          >
            <span>{ctaLabel}</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
