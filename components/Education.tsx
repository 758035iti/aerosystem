export default function Education() {
  return (
    <section className="w-full px-16 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

      {/* Left Text */}
      <div className="space-y-4">
        <span className="uppercase text-sm tracking-wide text-gray-500">
          Education & Talent
        </span>

        <h2 className="text-4xl font-semibold leading-snug">
          Aviation Education as a Growth Engine
        </h2>

        <p className="text-gray-700 leading-relaxed text-[15px] max-w-xl">
          We believe education is the key to developing a competitive workforce,
          competitive companies and a competitive nation. Hawk Aerosystem
          supports programmes that build aviation and UAV skills, ensuring the UK
          remains at the forefront of global aerospace innovation.
        </p>
      </div>

      {/* Right Image */}
      <div className="flex justify-center">
        <img
          src="/education.jpg"
          alt="Education"
          className="rounded-xl shadow-md object-cover w-[650px] h-[250px]"
        />
      </div>

    </section>
  );
}
