import React, { useState } from "react";
import { useParams } from "react-router-dom";

export default function BookDoctor() {
  const { id } = useParams();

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


  const doctor = doctors.find((d) => d.id === Number(id));

  const initialForm = {
    name: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    date: "",
    time: "",
    symptoms: "",
  };

  const [form, setForm] = useState(initialForm);
  const [submittedData, setSubmittedData] = useState(null);

  const timeSlots = [
    "09:00 AM",
    "09:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmittedData(form);
    setForm(initialForm);

    alert("Appointment Booked Successfully ✅");
  };

  const handleReset = () => {
    setForm(initialForm);
    setSubmittedData(null);
  };

  if (!doctor) {
    return (
      <div className="text-center mt-10 text-red-500">
        Doctor not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 py-10 px-4">

      {/* SUCCESS CARD */}
      {submittedData && (
        <div className="max-w-3xl mx-auto mb-6 bg-green-50 border border-green-300 p-5 rounded-xl">
          <h2 className="text-green-700 font-bold text-lg">
            ✅ Appointment Confirmed
          </h2>
          <p><b>Name:</b> {submittedData.name}</p>
          <p><b>Date:</b> {submittedData.date}</p>
          <p><b>Time:</b> {submittedData.time}</p>

          <button
            onClick={() => setSubmittedData(null)}
            className="mt-3 text-blue-600 underline"
          >
            Book another appointment
          </button>
        </div>
      )}

      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl p-8">

        {/* DOCTOR CARD */}
        <div className="flex flex-col md:flex-row items-center gap-6 bg-blue-50 p-6 rounded-2xl">
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-28 h-28 rounded-full border-4 border-white"
          />

          <div className="flex-1">
            <h2 className="text-2xl font-bold">{doctor.name}</h2>
            <p className="text-gray-600">{doctor.specialization}</p>

            <div className="flex gap-3 mt-2 text-sm">
              <span>⭐ {doctor.rating}</span>
              <span>{doctor.experience}</span>
              <span className="text-green-600 font-bold">
                ₹{doctor.consultationFee}
              </span>
            </div>
          </div>

          <span
            className={`px-4 py-1 rounded-full text-sm font-semibold ${
              doctor.availability === "Available"
                ? "bg-green-200 text-green-800"
                : "bg-red-200 text-red-800"
            }`}
          >
            {doctor.availability}
          </span>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="mt-10 space-y-6">

          {/* PATIENT INFO */}
          <div className="bg-gray-50 p-5 rounded-xl">
            <h2 className="font-bold mb-3">👤 Patient Info</h2>

            <div className="grid md:grid-cols-2 gap-3">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Full Name"
                className="p-2 border rounded"
              />

              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                className="p-2 border rounded"
              />

              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone"
                className="p-2 border rounded"
              />

              <input
                name="age"
                value={form.age}
                onChange={handleChange}
                placeholder="Age"
                className="p-2 border rounded"
              />

              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                className="p-2 border rounded md:col-span-2"
              >
                <option value="">Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          {/* APPOINTMENT */}
          <div className="bg-gray-50 p-5 rounded-xl">
            <h2 className="font-bold mb-3">📅 Appointment</h2>

            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />

            <div className="grid grid-cols-3 gap-2 mt-4">
              {timeSlots.map((slot) => (
                <button
                  type="button"
                  key={slot}
                  onClick={() => setForm({ ...form, time: slot })}
                  className={`p-2 border rounded ${
                    form.time === slot
                      ? "bg-blue-600 text-white"
                      : ""
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* SYMPTOMS */}
          <div className="bg-gray-50 p-5 rounded-xl">
            <h2 className="font-bold mb-3">📝 Symptoms</h2>

            <textarea
              name="symptoms"
              value={form.symptoms}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              rows="3"
            />
          </div>

          {/* BUTTONS */}
          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-2 bg-gray-300 rounded"
            >
              Reset
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Book Appointment
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}