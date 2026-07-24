function GalleryCard({ title, image }) {
  return (
    <div className="bg-gray-900 rounded-2xl overflow-hidden">

      <img
        src={image}
        alt={title}
        className="w-full h-60 object-cover"
      />

      <h3 className="text-white text-xl font-bold p-4">
        {title}
      </h3>

    </div>
  );
}

export default GalleryCard;