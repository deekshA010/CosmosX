function StarBackground() {

  const stars = Array.from({ length: 80 });

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-black">

      {
        stars.map((_, index) => (

          <div
            key={index}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`
            }}
          >

          </div>

        ))
      }

    </div>
  );
}

export default StarBackground;