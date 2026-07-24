import MissionCard from "./MissionCard";

function MissionSection() {

  const missions = [
    {
      year: "1969",
      title: "Apollo 11",
      description: "First humans landed on the Moon."
    },
    {
      year: "1990",
      title: "Hubble Telescope",
      description: "A powerful telescope that changed our view of space."
    },
    {
      year: "2025",
      title: "Future Space Missions",
      description: "Exploring new worlds and deep space."
    }
  ];


  return (
    <section className="bg-black text-white py-16">

      <h2 className="text-4xl text-center font-bold text-cyan-400">
        Space Missions
      </h2>


      <div className="flex flex-col gap-8 mt-10 px-10">

        {
          missions.map((mission)=>(
            <MissionCard
              key={mission.year}
              year={mission.year}
              title={mission.title}
              description={mission.description}
            />
          ))
        }

      </div>


    </section>
  );
}

export default MissionSection;