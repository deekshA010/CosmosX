function MissionCard({ year, title, description }) {

  return (
    <div className="bg-gray-900 text-white p-6 rounded-2xl border border-gray-700">

      <h3 className="text-cyan-400 text-2xl font-bold">
        {year}
      </h3>

      <h2 className="text-xl font-bold mt-2">
        {title}
      </h2>

      <p className="text-gray-300 mt-3">
        {description}
      </p>

    </div>
  );
}

export default MissionCard;