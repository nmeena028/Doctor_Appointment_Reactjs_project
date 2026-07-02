import React from "react";

export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* HERO SECTION */}
      <section className="bg-blue-600 text-white py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">
          Book Your Doctor Appointment Easily
        </h1>
        <p className="text-lg max-w-2xl mx-auto">
          Find trusted doctors, check availability, and book appointments online
          in just a few clicks.
        </p>

        <div className="mt-6">
          <button className="bg-white text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-200">
            Get Started
          </button>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10 py-10 text-center">
        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-2xl font-bold text-blue-600">50+</h2>
          <p className="text-gray-600">Doctors Available</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-2xl font-bold text-blue-600">1000+</h2>
          <p className="text-gray-600">Happy Patients</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <h2 className="text-2xl font-bold text-blue-600">24/7</h2>
          <p className="text-gray-600">Support</p>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="px-10 py-10">
        <h2 className="text-2xl font-bold text-center mb-8">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-bold text-lg mb-2">Easy Booking</h3>
            <p className="text-gray-600">
              Book appointments quickly with simple interface.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-bold text-lg mb-2">Verified Doctors</h3>
            <p className="text-gray-600">
              All doctors are verified and experienced professionals.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="font-bold text-lg mb-2">Instant Support</h3>
            <p className="text-gray-600">
              Get quick help anytime you need assistance.
            </p>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-blue-50 py-12 text-center">
        <h2 className="text-2xl font-bold mb-3">
          Ready to book your appointment?
        </h2>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700">
          Book Now
        </button>
      </section>

    </div>
  );
}
