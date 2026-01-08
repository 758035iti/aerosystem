export default function Governance() {
  return (
    <section className="w-full px-16 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

      {/* Left Text */}
      <div className="space-y-4">
        <span className="uppercase text-md tracking-wide text-gray-500">
          Corporate Governance
        </span>

        <h2 className="text-4xl font-bold leading-snug">
          Governance Grounded in Responsibility & Trust
        </h2>

        <p className="text-gray-700 leading-relaxed text-[15px] max-w-xl">
          Earning the trust of Hawk Aerosystem’s investors, customers,
          employees, suppliers and the communities we serve requires a
          relentless focus on sound corporate governance principles. It demands
          a commitment from every individual — from the Boardroom to the hangar
          floor — to do what is right, every time.
        </p>

        <p className="text-gray-700 leading-relaxed text-[15px] max-w-xl">
          Our Board of Directors has adopted a set of corporate governance
          principles that, together with our constitutional documents and
          committee charters, provide a clear and effective framework for
          oversight. These principles are reviewed regularly by the Governance,
          Organisation and Nominating Committee to ensure they evolve in line
          with regulatory guidance and best practice.
        </p>

        <p className="text-gray-700 leading-relaxed text-[15px] max-w-xl">
          Hawk Aerosystem’s business is conducted by its employees, managers
          and officers, led by the Chief Executive Officer and overseen by the
          Board. Directors are responsible for exercising their business
          judgement in what they reasonably believe to be the best interests of
          the company and its shareholders.
        </p>

        <p className="text-gray-700 leading-relaxed text-[15px] max-w-xl">
          Sustainable value is created when we also consider the perspectives
          of employees, customers, partners, suppliers and the wider communities
          in which we operate.
        </p>
      </div>

      {/* Right Image */}
      <div className="flex justify-center">
        <img
          src="/governance.jpg"
          alt="Governance Meeting"
          className="rounded-xl shadow-md object-cover w-[750px] h-[550px]"
        />
      </div>

    </section>
  );
}
