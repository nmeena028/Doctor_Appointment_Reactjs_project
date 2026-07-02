import React from "react";
import { Link } from "react-router-dom";

const doctors = [
  {
    id: 101,
    name: "Dr. Aarav Sharma",
    specialization: "Cardiologist",
    qualification: "MBBS, MD (Cardiology)",
    experience: "12 Years",
    availability: "Available",
    consultationFee: 800,
    rating: 4.9,
    image: "https://th.bing.com/th/id/OIP.7tVwz8jQ4I_6HHx2Kh7kTAAAAA?w=180&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 102,
    name: "Dr. Priya Verma",
    specialization: "Dermatologist",
    qualification: "MBBS, MD (Dermatology)",
    experience: "9 Years",
    availability: "Not Available",
    consultationFee: 700,
    rating: 4.8,
    image: "https://th.bing.com/th/id/OIP.YWF7BOiD6s12nwuj49ZsvAHaHa?w=153&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 103,
    name: "Dr. Rohan Mehta",
    specialization: "Neurologist",
    qualification: "MBBS, DM (Neurology)",
    experience: "15 Years",
    availability: "Available",
    consultationFee: 1200,
    rating: 4.9,
    image: "https://th.bing.com/th/id/OIP.AjY3KKA9JQYPfxJrLXhRMAHaHa?w=177&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 104,
    name: "Dr. Neha Gupta",
    specialization: "Pediatrician",
    qualification: "MBBS, MD (Pediatrics)",
    experience: "4 Years",
    availability: "Available",
    consultationFee: 600,
    rating: 4.1,
    image: "https://yt3.googleusercontent.com/ytc/AIdro_mhgbZCLMrjf_pmpWtoJgJD4KvQgz4IfXYoaFi2et7KKIc=s900-c-k-c0x00ffffff-no-rj",
  },
  {
    id: 105,
    name: "Dr. Karan Singh",
    specialization: "Orthopedic Surgeon",
    qualification: "MBBS, MS (Orthopedics)",
    experience: "14 Years",
    availability: "Not Available",
    consultationFee: 900,
    rating: 4.8,
    image: "https://randomuser.me/api/portraits/men/31.jpg",
  },
  {
    id: 106,
    name: "Dr. Sneha Iyer",
    specialization: "Gynecologist",
    qualification: "MBBS, MS (OBGYN)",
    experience: "11 Years",
    availability: "Available",
    consultationFee: 850,
    rating: 4.9,
    image: "https://th.bing.com/th/id/OIP.OkSkxBqB52csEqyCziVo-wAAAA?w=136&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
];

export default function Doctors() {

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 py-10 px-5">

      {/* Header */}
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
        Book Your Doctor
      </h1>

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

        {doctors.map((doc) => (
          <div
            key={doc.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition duration-300 p-5 flex flex-col items-center">

            {/* Image */}
            <img
              src={doc.image}
              alt={doc.name}
              className="w-24 h-24 rounded-full object-cover  object-top border-4 border-blue-500"
            />

            {/* Name */}
            <h2 className="mt-4 text-lg font-semibold text-gray-800 text-center">
              {doc.name}
            </h2>

            {/* Specialization */}
            <p className="text-blue-600 font-medium">
              {doc.specialization}
            </p>

            <p
              className={`mt-1 text-sm font-semibold ${doc.availability === "Available"
                ? "text-green-600"
                : "text-red-600"
                }`}
            >
              {doc.availability}
            </p>

            {/* Stats */}
            <div className="flex justify-between w-full mt-3 text-sm text-gray-600">
              <span><h2>Rating </h2> {doc.rating}</span>
              <span>{doc.experience}</span>
            </div>

            {/* Price */}
            <div className="mt-3 text-lg font-bold text-green-600">
              ₹{doc.consultationFee} / visit
            </div>

            {/* Book Button */}
            <Link to = {`/book/${doc.id}`}> <button

              disabled={doc.availability === "Not Available"}
              className={`mt-5 w-full py-2 rounded-xl font-medium transition ${doc.availability === "Available"
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "bg-gray-400 cursor-not-allowed text-white"
                }`}
            >
              {doc.availability === "Available"
                ? "Book Appointment"
                : "Not Available"}
            </button> </Link>
          </div>
        ))}
      </div>
    </div>
  );
}