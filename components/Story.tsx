export default function Story() {
  return (
    <section className="w-full px-10 py-16 flex flex-col md:flex-row gap-10 items-center">
      
      {/* Image */}
      <div className="flex-1 flex justify-center">
        <img
          src="/uk-city.jpg"
          alt="UK City"
          className="rounded-xl shadow-lg object-cover w-[650px] h-[400px]"
        />
      </div>

      {/* Text Section */}
      <div className="flex-1 space-y-4">
        <h2 className="text-5xl font-semibold leading-snug">
          Built in the UK. <br />
          Connected to the World.
        </h2>

        <p className="text-gray-700 leading-relaxed text-[15px]">
          Hawk Aerosystem is built in the United Kingdom and operates with a
          global outlook. Our UK presence plays a critical role in supporting
          clients across regions through aerospace, unmanned systems, and
          intelligent aviation solutions.
        </p>

        <p className="text-gray-700 leading-relaxed text-[15px]">
          With more than seven years of operations in the UK, Hawk Aerosystem is
          embedded in the country’s growing aerospace and UAV ecosystem. We actively
          engage with global industry and policy forums, contributing to conversations
          around the future of aviation, infrastructure, and innovation.
        </p>

        <p className="text-gray-700 leading-relaxed text-[15px]">
          We believe long-term growth depends on strong physical and digital
          infrastructure — and on building future-ready talent through accessible,
          accountable education. These principles guide how we design systems that
          scale responsibly and reliably.
        </p>
      </div>

    </section>
  );
}
