import { motion } from "framer-motion";
import { useState } from "react";
import axios from "axios";

const Contact = () => {
  const [contactData, setContactData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setContactData({
      ...contactData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/contact",
        contactData,
      );

      alert(response.data.message);

      setContactData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.log(error);
      alert("Message Failed");
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-slate-950 flex justify-center items-center px-8 py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-5xl w-full bg-white/5 backdrop-blur-lg border border-cyan-500/20 rounded-[40px] p-16"
      >
        {" "}
        <h1 className="text-5xl md:text-7xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-16">
          Contact Us{" "}
        </h1>
        <div className="grid md:grid-cols-2 gap-8">
          <input
            type="text"
            name="name"
            value={contactData.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="bg-slate-900/80 p-5 rounded-2xl outline-none border border-cyan-500/10"
          />

          <input
            type="email"
            name="email"
            value={contactData.email}
            onChange={handleChange}
            placeholder="Your Email"
            className="bg-slate-900/80 p-5 rounded-2xl outline-none border border-cyan-500/10"
          />
        </div>
        <textarea
          rows="6"
          name="message"
          value={contactData.message}
          onChange={handleChange}
          placeholder="Write Your Message"
          className="mt-8 w-full bg-slate-900/80 p-5 rounded-2xl outline-none border border-cyan-500/10"
        />
        <button
          onClick={handleSubmit}
          className="mt-10 w-full bg-gradient-to-r from-cyan-500 to-blue-500 py-5 rounded-2xl text-xl font-bold"
        >
          Send Message
        </button>
      </motion.div>
    </section>
  );
};

export default Contact;