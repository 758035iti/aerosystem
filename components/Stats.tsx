export default function Stats() {
  const stats = [
    {
      title: "7+ Years",
      subtitle: "Operating in the UK",
    },
    {
      title: "Global Clients",
      subtitle: "Businesses & Governments",
    },
    {
      title: "Aviation & UAV",
      subtitle: "Education at the Core",
    },
  ];

  return (
    <section className="w-full px-10 py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className="border rounded-xl px-6 py-8 bg-gray-300 text-center"
          >
            <h2 className="text-3xl font-semibold">{item.title}</h2>
            <p className="text-gray-800 text-md mt-2">{item.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
