export default function Navbar() {
  return (
    <div className="w-full px-10 py-4 flex justify-between items-center border-b border-gray-200">
      <div className="font-bold text-3xl tracking-wide">
        AEROSYSTEM
      </div>

      <div className="flex space-x-6 text-md text-gray-800 ">
        <button>Products</button>
        <button>Become a Distributor</button>
        <button>Careers</button>
        <button>About</button>
        <button>Contact</button>
      </div>

      <div className="flex gap-3">
        <button className="px-5 py-2 border border-gray-800 rounded text-sm">
          Login
        </button>
        <button className="px-4 py-1 rounded text-sm bg-black text-white">
          Register
        </button>
      </div>
    </div>
  );
}
