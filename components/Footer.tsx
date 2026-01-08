export default function Footer() {
  return (
    <footer className="w-full bg-[#07090C] text-white px-10 py-14">

      {/* GRID background pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.12] bg-[url('/grid.svg')] bg-repeat" />

      <div className="relative grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Left Card Block */}
        <div className="col-span-1 md:col-span-2 bg-[#0E1115] p-6 rounded-xl space-y-4 border border-gray-800/50">

          {/* Logo */}
          <h2 className="text-2xl font-semibold tracking-wider">AEROSYSTEM</h2>

          {/* Address */}
          <p className="text-gray-300 text-[14px] leading-relaxed">
            71–75 Shelton Street, Covent Garden,
            <br /> London, WC2H 9JQ
          </p>

          {/* Phone */}
          <p className="text-gray-300 text-[14px] flex items-center gap-2">
            📞 +44 203 540 502
          </p>

          {/* Email */}
          <p className="text-gray-300 text-[14px] flex items-center gap-2">
            ✉️ info@hawkaerosystem.co.uk
          </p>

          {/* Social */}
          <div className="space-y-1 pt-2">
            <span className="text-[14px] text-gray-400">
              Follow us on our Socials
            </span>

            <div className="flex items-center gap-3 text-[20px]">
              <span>🐦</span>
              <span>📷</span>
              <span>📸</span>
              <span>📘</span>
              <span>🔗</span>
              <span>▶️</span>
            </div>
          </div>
        </div>

        {/* Right Columns */}
        <div className="space-y-2">
          <h4 className="font-semibold text-[15px]">Drones</h4>
          <ul className="space-y-1 text-gray-400 text-[16px]">
            <li>Agri-Hawk 100</li>
            <li>Agri-Hawk 80</li>
            <li>Agri-Hawk 30</li>
            <li>Agri-Hawk 10</li>
          </ul>
        </div>

        <div className="space-y-2">
          <h4 className="font-semibold text-[15px]">Support</h4>
          <ul className="space-y-1 text-gray-400 text-[16px]">
            <li>About-us</li>
            <li>Become a Distributor</li>
            <li>Career</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div className="space-y-2">
          <h4 className="font-semibold text-[15px]">Legal</h4>
          <ul className="space-y-1 text-gray-400 text-[14px]">
            <li>Privacy Policy</li>
            <li>Refund Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

      </div>

      {/* Copyright */}
      <div className="text-center text-gray-500 text-[15px] mt-10">
        © 2025 Hawk Aero Systems. All rights reserved.
      </div>
    </footer>
  );
}
