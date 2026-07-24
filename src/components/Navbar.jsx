function Navbar() {
  return (
    <nav className="bg-black text-white px-8 py-5 flex items-center justify-between">

      <h2 className="text-2xl font-bold text-cyan-400">
        🚀 CosmosX
      </h2>


      <div className="flex gap-8">

        <a href="#" className="hover:text-cyan-400">
          Home
        </a>

        <a href="#" className="hover:text-cyan-400">
          Explore
        </a>

        <a href="#" className="hover:text-cyan-400">
          Gallery
        </a>

        <a href="#" className="hover:text-cyan-400">
          Missions
        </a>

      </div>


      <button className="bg-cyan-500 text-black px-5 py-2 rounded-full">
        Login
      </button>


    </nav>
  );
}

export default Navbar;