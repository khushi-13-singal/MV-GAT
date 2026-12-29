function Hero() {
  return (
    <section className="bg-blue-50 px-6 py-20 text-center">
      <p className="text-blue-700 font-semibold mb-3">
        YOUR RIDE. YOUR CHOICE.
      </p>

      <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
        Know Your Ride
        <br />
        Before You Book.
      </h1>

      <p className="text-gray-600 mt-5 max-w-xl mx-auto">
        Explore available vehicle models, compare fares
        and choose the ride that suits you.
      </p>

      <button className="mt-8 bg-blue-700 text-white px-7 py-3 rounded-lg">
        Explore Rides
      </button>
    </section>
  );
}

export default Hero;
