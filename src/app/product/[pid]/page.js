"use client";

import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

export default function ProductDetails() {
  const { pid } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    if (pid) {
      axios
        .get(`https://dummyjson.com/products/${pid}`)
        .then((res) => setProduct(res.data))
        .catch((err) => console.log(err));
    }
  }, [pid]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-gray-600 text-lg">
        Loading product details...
      </div>
    );
  }

  return (
    <section className="py-12 bg-white">
      <div className="max-w-screen-xl px-4 mx-auto">
        <Link
          href="/product"
          className="inline-block mb-6 text-blue-600 hover:underline font-medium"
        >
          &larr; Back to Products
        </Link>

        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          <div className="bg-gray-100 rounded-xl p-6 flex items-center justify-center">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full max-w-md object-contain rounded-lg"
            />
          </div>

          <div className="mt-8 lg:mt-0">
            <p className="text-sm uppercase tracking-wider text-blue-600 font-semibold">
              {product.category}
            </p>
            <h1 className="text-3xl font-bold text-gray-900 mt-2">
              {product.title}
            </h1>
            <p className="text-2xl font-bold text-gray-900 mt-4">
              ${product.price}
            </p>
            <p className="text-gray-600 mt-4 leading-relaxed">
              {product.description}
            </p>

            <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition cursor-pointer">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}