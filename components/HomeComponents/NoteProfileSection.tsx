import Image from "next/image";
import Link from "next/link";
import { Creepster } from "next/font/google";

const creepster = Creepster({ weight: "400", subsets: ["latin"] });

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
      image: "/assets/Images/gourmand1.webp",
      href: "/notes/gourmand",
    },
    {
      id: 2,
      name: "Floral",
      image: "/assets/Images/floral1.webp",
      href: "/notes/floral",
    },
    {
      id: 3,
      name: "Fruity",
      image: "/assets/Images/fruity.webp",
      href: "/notes/fruity",
    },
    {
      id: 4,
      name: "Fresh",
      image: "/assets/Images/fresh.webp",
      href: "/notes/fresh",
    },
    {
      id: 5,
      name: "Woody",
      image: "/assets/Images/woody.webp",
      href: "/notes/woody",
    },
    {
      id: 6,
      name: "Spicy",
      image: "/assets/Images/spicy.webp",
      href: "/notes/spicy",
    },
  ];

  return (
    <section className="py-10 px-10">
      <div className="mx-auto">
        <h2 className={`${creepster.className} text-4xl md:text-5xl uppercase mb-6 text-center`} style={{ color: "#8A9F6A" }}>
          Shop By Note Profile
        </h2>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
          {noteProfiles.map((profile) => (
            <Link
              key={profile.id}
              href={profile.href}
              className="group flex flex-col items-center"
            >
              {/* Image Box */}
              <div className="relative w-full aspect-square overflow-hidden rounded-2xl bg-gray-100 mb-3">
                <Image
                  src={profile.image}
                  alt={profile.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Label */}
              <h3 className="text-base md:text-lg font-medium text-center">
                {profile.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
