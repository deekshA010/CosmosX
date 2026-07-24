import PlanetCard from "./PlanetCard";

function PlanetSection() {

const planets = [
  {
    name: "Earth",
    image: "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg",
    moons: 1,
    distance: "149.6 million km"
  },

  {
    name: "Mars",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg",
    moons: 2,
    distance: "227.9 million km"
  },

  {
    name: "Jupiter",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg",
    moons: 95,
    distance: "778.5 million km"
  },

  {
  name: "Saturn",
  image: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg",
  moons: 146,
  distance: "1.43 billion km"
}
];


  return (
    <section className="bg-black text-white py-16">

      <h2 className="text-4xl font-bold text-center text-cyan-400">
        Featured Planets
      </h2>


      <div className="flex flex-wrap justify-center gap-8 mt-10">

        {
          planets.map((planet)=>(
            <PlanetCard
              key={planet.name}
              name={planet.name}
              image={planet.image}
              moons={planet.moons}
               distance={planet.distance}
            />
          ))
        }

      </div>

    </section>
  );
}

export default PlanetSection;