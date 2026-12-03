import Image from "next/image";

type Product = {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
};

export default function PopularProducts() {
  const products: Product[] = [
    {
      id: 1,
      name: "Oud Noir",
      description: "Rich and mysterious oriental fragrance",
      price: "$129.00",
      image: "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
    },
    {
      id: 2,
      name: "Bleu Royal",
      description: "Fresh aquatic notes with woody base",
      price: "$119.00",
      image: "/assets/Images/perfume1.webp",
    },
    {
      id: 3,
      name: "Vert Émeraude",
      description: "Green and herbal with citrus twist",
      price: "$109.00",
      image: "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
    },
    {
      id: 4,
      name: "Rose Fumé",
      description: "Smoky floral with amber warmth",
      price: "$139.00",
      image: "/assets/Images/perfume1.webp",
    },
    {
      id: 5,
      name: "Ambre Soleil",
      description: "Warm amber with vanilla notes",
      price: "$115.00",
      image: "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
    },
    {
      id: 6,
      name: "Violet Nuit",
      description: "Deep violet with powdery finish",
      price: "$125.00",
      image: "/assets/Images/perfume1.webp",
    },
    {
      id: 7,
      name: "Blanc Musc",
      description: "Clean musk with cotton notes",
      price: "$99.00",
      image: "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
    },
    {
      id: 8,
      name: "Cuir Intense",
      description: "Leather accord with spicy undertones",
      price: "$149.00",
      image: "/assets/Images/perfume1.webp",
    },
  ];

  return (
    <section className="px-10">
      <div className="mx-auto">
        <h2 className="text-3xl font-bold tracking-tight md:text-5xl uppercase mb-6 md:mb-10 text-center" style={{ color: "#8A9F6A" }}>
          Popular Products
        </h2>
        
        <div className="flex flex-nowrap overflow-x-auto scrollbar-hide snap-x snap-mandatory gap-4 -mx-10 px-10 pb-2 md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group w-[75%] sm:w-[46%] shrink-0 snap-start md:w-auto cursor-pointer"
            >
              {/* Product Image */}
              <div className="relative aspect-square mb-4 overflow-hidden rounded-2xl bg-gray-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 75vw, (max-width: 1024px) 46vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Product Info */}
              <div className="space-y-2">
                <h3 className="text-lg font-semibold uppercase tracking-wide">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {product.description}
                </p>
                <p className="text-xl font-bold">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
