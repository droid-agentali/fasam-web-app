import { Suspense } from "react";
import products from "@/data/products.json";
import ProductsClientWrapper from "@/components/ProductsClientWrapper";

export default function ProductsPage() {
  return (
    <main className="w-full px-2 sm:px-4 lg:px-6 py-10 min-h-screen">
      {/* By passing products directly to the client wrapper here, 
          Next.js includes them in the server-rendered HTML. 
          Googlebot will now see all your products!
      */}
      <Suspense
        fallback={
          <div className="text-center py-20 font-bold">Loading Catalog...</div>
        }
      >
        <ProductsClientWrapper initialProducts={products} />
      </Suspense>
    </main>
  );
}
