const ParticlesBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none">
      <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-[120px]"></div>

      <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-500/10 rounded-full blur-[120px]"></div>

      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-cyan-300/10 rounded-full blur-[120px]"></div>
    </div>
  );
};

export default ParticlesBackground;