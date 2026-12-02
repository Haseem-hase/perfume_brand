import ProductCard from "./ProductCard";

type Product = {
  id: number;
  name: string;
  price: string;
  image: string;
};

export default function ProductGrid() {
  const products: Product[] = [
    {
      id: 1,
      name: "Oud Noir",
      price: "$129.00",
      image: "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
    },
    {
      id: 2,
      name: "Bleu Royal",
      price: "$119.00",
      image: "/assets/Images/perfume1.webp",
    },
    {
      id: 3,
      name: "Vert Émeraude",
      price: "$109.00",
      image: "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
    },
    {
      id: 4,
      name: "Rose Fumé",
      price: "$139.00",
      image: "/assets/Images/perfume1.webp",
    },
    {
      id: 5,
      name: "Ambre Soleil",
      price: "$115.00",
      image: "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
    },
    {
      id: 6,
      name: "Violet Nuit",
      price: "$125.00",
      image: "/assets/Images/perfume1.webp",
    },
    {
      id: 7,
      name: "Blanc Musc",
      price: "$99.00",
      image: "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
    },
    {
      id: 8,
      name: "Cuir Intense",
      price: "$149.00",
      image: "/assets/Images/perfume1.webp",
    },
    {
      id: 9,
      name: "Citrus Fresh",
      price: "$105.00",
      image: "/assets/Images/front-view-cologne-bottle-rotten-tree-branch-beige-wooden-background.jpg",
    },
    {
      id: 10,
      name: "Velvet Dream",
      price: "$135.00",
      image: "/assets/Images/perfume1.webp",
    },
  ];

  return (
    <section className="py-16 px-10">
      <div className="mx-auto">
        <h2 className="text-3xl md:text-4xl uppercase mb-12 text-center">
          Our Collections
        </h2>
        
        {/* Grid with 5 cards per row, 2 rows = 10 products */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
