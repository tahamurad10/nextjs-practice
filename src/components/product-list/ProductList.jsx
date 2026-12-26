"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../common/ProductCard";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  const getProducts = () => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => {
        setProducts(res.data.products);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold py-10 text-center text-gray-900">
        Product
      </h1>

      <div className="max-w-[1320px] mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((item) => (
            <ProductCard key={item.id} data={item} />
          ))}
        </div>
      </div>
    </div>
  );
}