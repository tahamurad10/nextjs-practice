import React from "react";
import ProductList from "../../components/product-list/ProductList";

export const metadata = {
  title: "Products | MyApp",
  description: "Explore our latest collection of products.",
};

export default function Product() {
  return <ProductList />;
}