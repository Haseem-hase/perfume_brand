import Image from "next/image";
import Link from "next/link";

type ProductCardProps = {
  id: number;
  name: string;
  price: string;
  image: string;
};

export default function ProductCard({ id, name, price, image }: ProductCardProps) {
  return (
    <Link href={`/collections/${id}`} className="group cursor-pointer block">
      {/* Product Image */}
      <div className="relative aspect-[3/4] mb-4 overflow-hidden rounded-2xl bg-gray-100">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Product Info */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold uppercase tracking-wide">
          {name}
        </h3>
        
        {/* Buy Option with Price */}
        <div className="flex items-center justify-between">
          <p className="text-xl font-bold">
            {price}
          </p>
          <button className="px-6 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition-colors duration-300 uppercase text-sm font-medium">
            Buy Now
          </button>
        </div>
      </div>
    </Link>
  );
}
