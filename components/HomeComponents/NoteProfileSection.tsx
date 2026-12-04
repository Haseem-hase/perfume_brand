import Image from "next/image";
import Link from "next/link";

type NoteProfile = {
  id: number;
  name: string;
  image: string;
  href: string;
};

export default function NoteProfileSection() {
  const noteProfiles: NoteProfile[] = [
    {
      id: 1,
      name: "Gourmand",
      image: "/assets/scentFamilies/gourmand.webp",
      href: "/notes/gourmand",
    },
    {
      id: 2,
      name: "Floral",
      image: "/assets/scentFamilies/floral1.webp",
      href: "/notes/floral",
    },
    {
      id: 3,
      name: "Fruity",
      image: "/assets/scentFamilies/fruity.webp",
      href: "/notes/fruity",
    },
    {
      id: 4,
      name: "Fresh",
      image: "/assets/scentFamilies/fresh.webp",
      href: "/notes/fresh",
    },
    {
      id: 5,
      name: "Woody",
      image: "/assets/scentFamilies/woody.webp",
      href: "/notes/woody",
    },
    {
      id: 6,
      name: "Spicy",
      image: "/assets/scentFamilies/spicy.webp",
      href: "/notes/spicy",
    },
  ];

  return (
    <section className="relative overflow-x-clip px-10">
      {/* Left Floral Element Between Hero and NoteProfile */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 sm:-top-10 md:-top-14 left-0 z-0 w-28 sm:w-40 md:w-52 lg:w-60 opacity-20 sm:opacity-25 md:opacity-30"
      >
        <Image
          src="/assets/elements/element1.webp"
          alt=""
          width={941}
          height={1672}
          className="h-auto w-full object-contain mix-blend-multiply"
        />
      </div>

      {/* Right Floral Element Between Hero and NoteProfile */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 sm:-top-10 md:-top-14 right-0 z-0 w-28 sm:w-40 md:w-52 lg:w-60 -scale-x-100 opacity-20 sm:opacity-25 md:opacity-30"
      >
        <Image
          src="/assets/elements/element1.webp"
          alt=""
          width={941}
          height={1672}
          className="h-auto w-full object-contain mix-blend-multiply"
        />
      </div>

      <div className="relative z-10 mx-auto">
        <h2
          className="text-3xl font-bold tracking-tight md:text-5xl uppercase mb-6 md:mb-10 text-center"
          style={{ color: "#8A9F6A" }}
        >
          SCENT FAMILIES
        </h2>

        <div className="flex flex-nowrap overflow-x-auto scrollbar-hide snap-x snap-mandatory gap-5 -mx-10 px-10 py-2 md:mx-0 md:px-0 md:py-0 md:overflow-visible md:grid md:grid-cols-6 md:gap-8">
          {noteProfiles.map((profile) => (
            <Link
              key={profile.id}
              href={profile.href}
              className="group flex w-28 sm:w-32 shrink-0 snap-start flex-col items-center md:w-auto"
            >
              {/* Circular Card Frame */}
              <div className="relative w-full aspect-square rounded-full overflow-hidden bg-[#FAF3EE] ring-1 ring-[#EAE0D8] mb-4 transition-all duration-500 group-hover:shadow-[0_12px_28px_rgba(38,37,34,0.08)] group-hover:ring-[#8A9F6A]/40">
                <Image
                  src={profile.image}
                  alt={profile.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 16vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                />
              </div>

              {/* Uppercase Tracked Label */}
              <h3 className="text-xs md:text-sm font-semibold uppercase tracking-[0.18em] text-[#262522] text-center transition-colors duration-300 group-hover:text-[#8A9F6A]">
                {profile.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
