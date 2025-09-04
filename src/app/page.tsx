import ProductCard from "@/components/ui/ProductCard";
import { products } from "@/data/mock-products";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
        <header className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Catálogo</h1>
          <p className="text-muted-foreground">Productos en oferta y financiación.</p>
        </header>

        <div
          className="grid gap-4 sm:gap-6
                     grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
