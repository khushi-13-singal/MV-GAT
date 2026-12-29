function Card({ name, type, price }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md border">
      <div className="bg-blue-50 rounded-lg p-8 text-center mb-4">
        <span className="text-4xl">🚘</span>
      </div>

      <h2 className="text-xl font-bold">{name}</h2>
      <p className="text-gray-500 mt-1">{type}</p>
      <p className="text-blue-700 font-semibold mt-3">{price}</p>

      <button className="mt-4 w-full border border-blue-700 text-blue-700 py-2 rounded-lg">
        Explore
      </button>
    </div>
  );
}

export default Card;