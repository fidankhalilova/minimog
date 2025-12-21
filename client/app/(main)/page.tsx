import HomeTemplate from "@/Templates/HomeTemplate";
import { prisma } from "@/lib/prisma";
import { transformProduct } from "@/lib/utils";

export default async function Home() {
  try {
    // Fetch products from database
    const products = await prisma.product.findMany();

    // Transform Prisma products to frontend format
    const serializedProducts = products.map(transformProduct);

    return <HomeTemplate products={serializedProducts} />;
  } catch (error) {
    console.error("Error fetching products:", error);
    return <HomeTemplate products={[]} error={error} />;
  }
}
