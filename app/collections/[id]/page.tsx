import ProductDetailPage from "@/components/collectionDetail/ProductDetailPage";
import { productsData } from "@/lib/productsData";

type PageProps = {
  params: Promise<{ id: string }>;
};

// Generate static paths for all products
export async function generateStaticParams() {
  return productsData.map((product) => ({
    id: product.id.toString(),
  }));
}

export default async function ProductDetailDynamic({ params }: PageProps) {
  const { id } = await params;

  // Find product by id
  const product = productsData.find((p) => p.id === parseInt(id));

  // Fallback to first product if not found
  const selectedProduct = product || productsData[0];

  return <ProductDetailPage product={selectedProduct} />;
}