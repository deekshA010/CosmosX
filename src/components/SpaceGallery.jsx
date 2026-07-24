import GalleryCard from "./GalleryCard";

function SpaceGallery() {

  const images = [
    {
      title: "Galaxy",
      image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564"
    },
    {
      title: "Earth",
      image: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9"
    },
    {
      title: "Moon",
      image: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3"
    }
  ];


  return (
    <section className="bg-black py-16">

      <h2 className="text-4xl text-center text-cyan-400 font-bold">
        Space Gallery
      </h2>


      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10 px-10">

        {
          images.map((item)=>(
            <GalleryCard
              key={item.title}
              title={item.title}
              image={item.image}
            />
          ))
        }

      </div>


    </section>
  );
}

export default SpaceGallery;