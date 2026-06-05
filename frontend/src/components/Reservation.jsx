import { motion } from "framer-motion";
import { useState } from "react";
import axios from "axios";

const Reservation = () => {
  const selectedOffer = localStorage.getItem("offer");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    request: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleBooking = async () => {
    try {
      if (
        !formData.name ||
        !formData.email ||
        !formData.date ||
        !formData.time
      ) {
        alert("Please fill all required fields");
        return;
      }

      const response = await axios.post(
        "http://localhost:5000/api/reservations",
        formData,
      );

      alert(response.data.message || "Reservation Successful");

      setFormData({
        name: "",
        email: "",
        date: "",
        time: "",
        request: "",
      });
    } catch (error) {
      console.log(error);
      alert("Booking Failed");
    }
  };

  return (
    <section
      id="reservation"
      className="min-h-screen bg-black flex justify-center items-center px-8 py-24"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative max-w-5xl w-full bg-white/5 backdrop-blur-lg border border-cyan-500/20 rounded-[40px] p-16 overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full"></div>

        <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/10 blur-[120px] rounded-full"></div>

        <div className="relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-8">
            Reserve Your Table
          </h1>

          {selectedOffer && (
            <div className="mb-10 p-5 rounded-2xl bg-cyan-500/20 border border-cyan-500 text-center">
              <p className="text-cyan-300 text-xl font-bold">
                🎉 Selected Offer: {selectedOffer}
              </p>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-8">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="bg-slate-900/80 border border-cyan-500/10 p-5 rounded-2xl outline-none focus:border-cyan-400 transition"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="bg-slate-900/80 border border-cyan-500/10 p-5 rounded-2xl outline-none focus:border-cyan-400 transition"
            />

            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="bg-slate-900/80 border border-cyan-500/10 p-5 rounded-2xl outline-none focus:border-cyan-400 transition"
            />

            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="bg-slate-900/80 border border-cyan-500/10 p-5 rounded-2xl outline-none focus:border-cyan-400 transition"
            />
          </div>

          <textarea
            name="request"
            value={formData.request}
            onChange={handleChange}
            placeholder="Special Requests"
            rows="5"
            className="mt-8 w-full bg-slate-900/80 border border-cyan-500/10 p-5 rounded-2xl outline-none focus:border-cyan-400 transition"
          ></textarea>

          <button
            onClick={handleBooking}
            className="mt-8 w-full bg-gradient-to-r from-cyan-500 to-blue-500 py-4 rounded-2xl text-white font-bold text-xl hover:scale-105 transition"
          >
            Book Table
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default Reservation;