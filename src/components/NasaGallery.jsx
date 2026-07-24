import { useEffect, useState } from "react";

function NasaGallery() {

  const [spaceData, setSpaceData] = useState(null);


  useEffect(() => {

    fetch(
      "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY"
    )
      .then((res) => res.json())
      .then((data) => {
        setSpaceData(data);
      });

  }, []);



  return (

    <section className="bg-black text-white py-16">

      <h2 className="text-4xl text-center text-cyan-400 font-bold mb-10">
        NASA Astronomy Picture of the Day 🚀
      </h2>


      {
        spaceData && (

          <div className="max-w-4xl mx-auto bg-white/10 p-6 rounded-2xl">

            <img
              src={spaceData.url}
              alt={spaceData.title}
              className="
              w-full
              rounded-xl
              "
            />


            <h3 className="text-3xl mt-5 font-bold">
              {spaceData.title}
            </h3>


            <p className="text-gray-300 mt-3">
              {spaceData.explanation}
            </p>

          </div>

        )
      }


    </section>

  );
}


export default NasaGallery;