import heroImage from "../assets/hero.jpg";
function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-white bg-transparent">

      <h1 className="text-6xl font-extrabold text-center bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
        Explore the Universe
      </h1>


      <p className="mt-6 text-xl text-gray-300 text-center max-w-2xl">
        Discover planets, galaxies, rockets and mysteries of deep space.
      </p>


      <button
        className="
        mt-10
        px-8
        py-4
        rounded-full
        bg-cyan-400
        text-black
        font-bold
        hover:scale-110
        transition
        duration-300
        shadow-lg
        "
      >
        Start Exploring 🚀
      </button>
<div className="relative">
<div className="absolute inset-0 rounded-full bg-cyan-400 blur-3xl opacity-30"></div>
  <img
  src={heroImage}
  alt="Space"
  className="
    w-72
    h-72
    rounded-full
    object-cover
    shadow-2xl
    border-4
    border-cyan-400
    hover:scale-105
    transition
    duration-500
  "
/>

</div>

    </section>
  );
}

export default Hero;