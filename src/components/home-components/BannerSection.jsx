"use client";

import React, { useState } from "react";

export default function BannerSection() {
  const [modalStatus, setModalStatus] = useState(false);

  return (
    <>
      {/* Enquire Now Popup Form (Sirf tab show hoga jab modalStatus true ho) */}
      {modalStatus && (
        <div className="w-[350px] fixed top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 z-50 bg-white p-6 rounded-lg shadow-xl border border-gray-200">
          {/* Header with Cross Button */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Enquire Now</h2>
            <button
              onClick={() => setModalStatus(false)}
              className="text-gray-500 hover:text-gray-900 text-2xl font-bold leading-none cursor-pointer"
              aria-label="Close modal"
            >
              &times;
            </button>
          </div>

          <form>
            <div className="mb-4">
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                placeholder="Enter your name"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-gray-900 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-gray-900 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700"
              >
                Message
              </label>
              <textarea
                id="message"
                rows="3"
                placeholder="Write your message..."
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 text-gray-900 focus:ring-blue-500 focus:border-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 transition cursor-pointer"
            >
              Submit
            </button>
          </form>
        </div>
      )}

      {/* Background Banner Section */}
      <section
        className="relative bg-cover bg-center h-screen w-full"
        style={{ backgroundImage: "url('/image06.jpg')" }}
      >
        {/* Text ko saaf dikhane ke liye halka dark overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 max-w-[1280px] mx-auto h-full flex flex-col items-center justify-center gap-6 px-4">
          <h1 className="text-4xl font-bold text-white text-center">
            Live Above It All – The Pinnacle by <br /> STJ Group, Mohali
          </h1>
          <p className="text-white text-center max-w-2xl">
            Standing tall at 36 floors, The Pinnacle offers panoramic views,
            futuristic engineering, and an elite lifestyle in the heart of
            Mohali&apos;s booming urban landscape.
          </p>

          {/* Enquire Now Button */}
          <button
            onClick={() => setModalStatus(true)}
            className="bg-white text-gray-900 font-semibold px-6 py-2.5 rounded-md shadow hover:bg-gray-100 transition cursor-pointer"
          >
            Enquire Now
          </button>
        </div>
      </section>
    </>
  );
}