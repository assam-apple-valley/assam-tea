import type { Metadata } from "next";
import { ProductCarousel } from "../carousels";
import { Footer, Header } from "../site";

export const metadata: Metadata = { title: "Products" };

export default function ProductsPage() {
  return (
    <>
      <main className="catalog" aria-label="Tea products">
        <Header current="/products" />
        <ProductCarousel />
      </main>
      <Footer />
    </>
  );
}
