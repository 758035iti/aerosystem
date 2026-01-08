export default function Team() {
  return (
    <section className="w-full px-10 py-16 flex flex-col md:grid-cols-2 gap-10 items-center">
        <div>
              <span className="uppercase text-sm tracking-wide text-gray-500 text-center justify-center">
          Our Team
        </span>

        <h2 className="text-4xl font-semibold leading-snug">
          Our Team of Professionals
        </h2>
        </div>

      {/* Left Image */}
      <div className="flex justify-center">
        <img
          src="/team.jpg"
          alt="Team of Professionals"
          className="rounded-3xl shadow-md object-cover w-[1300px] h-[260px]"
        />
      </div>

      {/* Right Text */}
      <div className="space-y-4">
      

        <p className="text-gray-800 leading-relaxed text-[20px] max-w-6xl">
          At Hawk Aerosystem, our people drive our success. We combine proven
          expertise with a commitment to continuous upskilling in UAV and aviation
          technology. This ensures our team—from technical specialists to quality
          auditors—remains at the forefront of the industry to deliver exceptional
          results for our clients.
        </p>
      </div>

    </section>
  );
}
