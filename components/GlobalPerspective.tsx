export default function GlobalPerspective() {
  return (
    <section className="w-full px-10 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

      {/* Left Image */}
      <div className="flex justify-center">
        <img
          src="/global-map.jpg"
          alt="Global Aviation Map"
          className="rounded-xl shadow-md object-cover w-[650px] h-[260px]"
        />
      </div>

      {/* Right Text */}
      <div className="space-y-4">
        <span className="uppercase text-sm tracking-wide text-gray-500">
          Global Perspective
        </span>

        <h2 className="text-4xl font-semibold leading-snug">
          Contributing to Global Aviation Dialogues
        </h2>

        <p className="text-gray-700 leading-relaxed text-[15px] max-w-xl">
          From world economic forums to sector-specific convergence events, 
          we engage with industry leaders, policymakers and innovators to 
          explore what makes the UK unique, what will fuel its growth, and 
          how the future of aviation and UAVs will be shaped.
        </p>
      </div>

    </section>
  );
}
