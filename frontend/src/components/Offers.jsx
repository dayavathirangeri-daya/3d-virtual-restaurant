import { motion } from "framer-motion";

const offers = [
  {
    title: "Weekend Grand Feast",
    discount: "50% OFF",
    description: "Saturday & Sunday | Bill Above ₹2000",
  },
  {
    title: "Family Dining Offer",
    discount: "30% OFF",
    description: "Groups of 4+ | Minimum Bill ₹3000",
  },
  {
    title: "Birthday Celebration",
    discount: "FREE Dessert",
    description: "Premium Dessert + Mocktail",
  },
  {
    title: "Elite Member Rewards",
    discount: "Special Benefits",
    description: "Earn points and unlock rewards",
  },
];

const Offers = () => {
  const handleClaimOffer = (offerTitle) => {
    localStorage.setItem("offer", offerTitle);

    document
      .getElementById("reservation")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="offers" className="min-h-screen bg-black px-8 py-24">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-7xl text-center font-bold mb-20 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500"
      >
        Exclusive Offers
      </motion.h1>
      ```
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {offers.map((offer, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-cyan-500/20 text-center"
          >
            <h2 className="text-2xl font-bold text-white mb-4">
              {offer.title}
            </h2>

            <h3 className="text-4xl font-bold text-cyan-400 mb-4">
              {offer.discount}
            </h3>

            <p className="text-gray-300 mb-6">{offer.description}</p>

            <button
              onClick={() => handleClaimOffer(offer.title)}
              className="px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold hover:scale-105 transition"
            >
              Claim Offer
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Offers;