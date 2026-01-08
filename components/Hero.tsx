export default function Hero() {
  return (
    <section className="w-full px-10 py-16 flex flex-col md:flex-row items-center gap-5">
      
      {/* Left Text */}
      <div className="flex-1 space-y-6">
        <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
          Engineering the Future of <br /> Aviation & UAV Systems.
        </h1>

        <p className="text-gray-600 leading-relaxed max-w-xl">
          Hawk Aerosystem is a UK-based aerospace and UAV innovator,
          helping businesses and governments become high-performance
          organisations through advanced aviation technology, training
          and mission-ready drone solutions.
        </p>

        <p className="text-gray-600 leading-relaxed max-w-xl">
          At Hawk Aerosystem, we are committed to building reliable,
          scalable systems for real-world agricultural operations.
          Our focus is on long-term execution, technical rigor, and
          consistent delivery across environments.
        </p>
      </div>

      {/* Right Image */}
      <div className="flex-1 flex justify-center">
        <img
          src="/drone.jpg"
          alt="Drone"
          className="rounded-xl shadow-lg object-cover w-[650px] h-[400px]"
        />
      </div>

    </section>
  );
}
