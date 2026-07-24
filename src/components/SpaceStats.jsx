function SpaceStats() {
  return (
    <section className="bg-black text-white py-16">

      <h2 className="text-4xl font-bold text-center text-cyan-400">
        Universe Statistics
      </h2>


      <div className="flex justify-center gap-10 mt-10">


        <div className="bg-gray-900 p-6 rounded-xl text-center">
          <h3 className="text-3xl font-bold">
            🚀 250+
          </h3>
          <p>
            Missions
          </p>
        </div>


        <div className="bg-gray-900 p-6 rounded-xl text-center">
          <h3 className="text-3xl font-bold">
            🌍 8
          </h3>
          <p>
            Planets
          </p>
        </div>


        <div className="bg-gray-900 p-6 rounded-xl text-center">
          <h3 className="text-3xl font-bold">
            🛰 5000+
          </h3>
          <p>
            Satellites
          </p>
        </div>


      </div>

    </section>
  );
}


export default SpaceStats;