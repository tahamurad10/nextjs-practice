import { getProductDetails } from "@/api-services/productApi";
import React from "react";

export default async function ProductDetails({ params }) {
  let { pid } = await params;
  let data = await getProductDetails(pid);

  // console.log(data);

  return (
    <div>
      {/* Yahan productDetails component ya UI pass hoga */}
      <h1 className="text-3xl font-bold">{data.title}</h1>
      <p>{data.description}</p>
    </div>
  );
}