import React from "react";
import Link from "next/link";

export default function ProductCard({ data }) {
  return (
    <>
      {data ? (
        <figure className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden flex flex-col">
          <img
            src={data.thumbnail}
            alt={data.title}
            className="w-full h-56 object-cover"
          />
          <div className="p-5 flex flex-col flex-grow">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {data.title}
            </h3>
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">
              {data.description}
            </p>
            <div className="mt-auto flex items-center justify-between">
              <span className="text-lg font-bold text-gray-900">
                ${data.price}
              </span>
              <Link
                href={`/product/${data.id}`}
                className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-700 transition"
              >
                Read More
              </Link>
            </div>
          </div>
        </figure>
      ) : (
        <figure className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
          <img
            src="/image06.jpg"
            alt="Product1"
            className="w-full h-56 object-cover"
          />
          <div className="p-5">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Product1
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas,
              voluptate.
            </p>
          </div>
        </figure>
      )}
    </>
  );
}