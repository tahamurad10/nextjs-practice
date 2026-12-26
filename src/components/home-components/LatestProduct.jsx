import React from "react";
import ProductCard from "../common/ProductCard";

export default function LatestProduct() {
  return (
    <section className="bg-lime-50 py-10 px-4">
      <h2 className="text-3xl font-bold text-center text-gray-900">
        Latest Product
      </h2>

      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </div>
    </section>
  );
}