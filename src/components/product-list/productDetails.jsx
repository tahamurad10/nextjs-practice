import React from "react";

export default function productDetails({ data }) {
  return (
    <div>
      <section className="py-8 bg-white md:py-16 dark:bg-gray-900 antialiased">
        <div className="max-w-screen-xl px-4 mx-auto 2xl:px-0">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 xl:gap-16">
            <div className="shrink-0 max-w-md lg:max-w-lg mx-auto">
              <img
                className="w-full"
                src={data?.thumbnail}
                alt={data?.title}
              />
            </div>

            <div className="mt-6 sm:mt-8 lg:mt-0">
              <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl dark:text-white">
                {data?.title}
              </h1>
              <p className="mt-4 text-gray-600">{data?.description}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}