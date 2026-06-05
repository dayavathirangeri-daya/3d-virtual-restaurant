const MapSection = () => {
  return (
    <section id="map" className="py-24 bg-black px-8">
      <h1 className="text-5xl md:text-7xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-12">
        Find Us
      </h1>
      <div className="max-w-6xl mx-auto rounded-3xl overflow-hidden border border-cyan-500/20 shadow-lg shadow-cyan-500/10">
        <iframe
          title="Elite Flavors Hyderabad"
          src="https://maps.google.com/maps?q=Hyderabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="500"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
        />
      </div>
    </section>
  );
};

export default MapSection;


// const Map = () => {
//   return (
//     <section id="map" className="py-24 bg-black px-8">
//       {" "}
//       <h1 className="text-5xl md:text-7xl text-center font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-12">
//         Find Us{" "}
//       </h1>
//       <div className="max-w-6xl mx-auto rounded-3xl overflow-hidden border border-cyan-500/20 shadow-lg">
//         <iframe
//           title="Elite Flavors Hyderabad"
//           src="https://maps.google.com/maps?q=Hyderabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
//           width="100%"
//           height="500"
//           style={{ border: 0 }}
//           allowFullScreen
//           loading="lazy"
//         ></iframe>
//       </div>
//       <div className="text-center mt-8">
//         <h2 className="text-2xl font-bold text-cyan-400">Elite Flavors</h2>

//         <p className="text-gray-300 mt-2">Hyderabad, Telangana, India</p>
//       </div>
//     </section>
//   );
// };

// export default Map;
