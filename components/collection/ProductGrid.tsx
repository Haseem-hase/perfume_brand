import ProductCard from "./ProductCard";
import { productsData } from "@/lib/productsData";
import { Creepster } from "next/font/google";

const creepster = Creepster({ weight: "400", subsets: ["latin"] });

export default function ProductGrid() {
  return (
    <section className="py-16 px-10">
      <div className="mx-auto">
        <h2 className={`${creepster.className} text-3xl md:text-5xl uppercase mb-12 text-center`} style={{ color: "#8A9F6A" }}>
          Our Collections
        </h2>
        
        {/* Grid with 5 cards per row, 2 rows = 10 products */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {productsData.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={`$${product.price}.00`}
              image={product.images[0]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
