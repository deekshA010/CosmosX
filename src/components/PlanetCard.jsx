function PlanetCard({ name, image, moons, distance }) {
  return (
    <div
      className="
      bg-white/10
      backdrop-blur-lg
      text-white
      p-6
      rounded-2xl
      w-72
      border
      border-cyan-400/30
      hover:scale-110
      hover:shadow-2xl
      transition
      duration-300
      "
    >

       <div className="relative w-40 h-40 mx-auto">

  {/* Glow */}
  <div
    className="
    absolute
    inset-0
    rounded-full
    bg-cyan-400
    blur-2xl
    opacity-30
    "
  ></div>
{ name === "Saturn" && (
  <div className="saturn-ring"></div>
)}

  {/* Planet Image */}
  <img
    src={image}
    alt={name}
    className="
    relative
    z-index: 5;
    w-40
    h-40
    rounded-full
    object-cover
    shadow-2xl
    planet-rotate
    brightness-90
    "
  />

</div>


      <h2 className="text-2xl font-bold text-cyan-400 mt-5">
        {name}
      </h2>


      <p className="mt-2">
        🌙 Moons: {moons}
      </p>


      <p>
        ☀️ Distance: {distance}
      </p>


    </div>
  );
}

export default PlanetCard;