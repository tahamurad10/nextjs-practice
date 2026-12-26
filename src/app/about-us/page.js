import React from "react";

export default function About() {
  return (
    <div className="bg-gray-50 text-gray-900">
      {/* Top Hero Banner */}
      <section className="bg-gray-900 text-white py-20 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-gray-300 text-lg">
            We build modern, fast, and reliable web applications using Next.js
            and Tailwind CSS to help ideas grow online.
          </p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="max-w-[1280px] mx-auto py-16 px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <img
            src="/image06.jpg"
            alt="About our team"
            className="w-full h-80 object-cover rounded-xl shadow-md"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-4">Who We Are</h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            MyApp is a passionate team of developers and designers focused on
            creating clean user experiences and scalable digital products. From
            simple landing pages to complete full-stack platforms, we turn
            complex problems into simple solutions.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Our mission is to combine great design with modern engineering so
            every project runs smoothly on every device.
          </p>
        </div>
      </section>

      {/* Stats / Values Cards */}
      <section className="max-w-[1280px] mx-auto pb-16 px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="text-3xl font-bold text-gray-900 mb-2">50+</h3>
            <p className="text-gray-600">Projects Completed</p>
          </div>
          <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="text-3xl font-bold text-gray-900 mb-2">100%</h3>
            <p className="text-gray-600">Client Satisfaction</p>
          </div>
          <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="text-3xl font-bold text-gray-900 mb-2">24/7</h3>
            <p className="text-gray-600">Dedicated Support</p>
          </div>
        </div>
      </section>
    </div>
  );
}