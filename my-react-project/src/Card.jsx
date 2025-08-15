
const Card = () => {
  return (
    <div className="max-w-sm w-full mx-auto my-2 bg-white shadow-lg rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img
        className="w-full h-48 object-cover sm:h-56 md:h-64 lg:h-72"
        src="https://picsum.photos/800/600"
        alt="Card Image"
      />
      <div className="p-5">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Responsive React Card</h2>
        <p className="text-gray-600 text-sm">
          This card is styled with Tailwind CSS, includes a default image from Unsplash, and is fully responsive across devices.
        </p>
        <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          Learn More
        </button>
      </div>
    </div>
  );
};


export default Card;
