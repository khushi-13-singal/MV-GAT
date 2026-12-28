import { useState } from "react";
function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 md:px-16 py-5 bg-white shadow-sm">
      <h1 className="text-2xl font-bold text-blue-700">MV-GAT</h1>
      <div className="hidden md:flex gap-8 text-gray-700">
        <a href="#home">Home</a>
        <a href="#rides">Explore Rides</a>
        <a href="#about">About</a>
      </div>
      <button className="bg-blue-700 text-white px-5 py-2 rounded-lg">
        Sign In
      </button>
    </nav>
  );
}

function Hero({ pickup, setPickup, destination, setDestination, onFindRide }) {
  return (
    <section id="home" className="bg-blue-50 px-6 md:px-16 py-20 text-center">
      <p className="text-blue-700 font-semibold mb-3">
        YOUR RIDE. YOUR CHOICE.
      </p>
      <h2 className="text-4xl md:text-6xl font-bold text-gray-900">
        Know Your Ride
        <br /> Before You Book.
      </h2>
      <p className="text-gray-600 mt-5 max-w-xl mx-auto">
        Choose your preferred vehicle model, compare fares and pickup times,
        and travel your way with MV-GAT.
      </p>

      <div className="bg-white rounded-xl shadow-lg p-5 mt-10 max-w-3xl mx-auto grid md:grid-cols-3 gap-4">
        <input
  className="border p-3 rounded-lg w-full"
  placeholder="Pickup location"
  value={pickup}
  onChange={(e) => setPickup(e.target.value)}
/>

<input
  className="border p-3 rounded-lg w-full"
  placeholder="Where to?"
  value={destination}
  onChange={(e) => setDestination(e.target.value)}
/> 
        <button
  onClick={onFindRide}
  className="bg-blue-700 text-white rounded-lg p-3 font-semibold"
>
          Find My Ride
        </button>
      </div>
    </section>
  );
}

function RideCard({ name, type, price, onSelect }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md border">
      <div className="text-4xl mb-4">🛵</div>
      <h3 className="text-xl font-bold">{name}</h3>
      <p className="text-gray-500 mt-1">{type}</p>
      <p className="text-blue-700 font-semibold mt-4">{price}</p>

      <button
       onClick={() => onSelect({ name, type, price })}
        className="mt-4 border border-blue-700 text-blue-700 px-5 py-2 rounded-lg"
      >
        Explore
      </button>
    </div>
  );
}

function Footer() {
  return (
    <footer id="about" className="bg-gray-900 text-white text-center p-8">
      <h2 className="text-xl font-bold">MV-GAT</h2>
      <p className="text-gray-400 mt-2">Your Ride. Your Choice.</p>
      <p className="text-gray-500 text-sm mt-5">
        © 2026 MV-GAT. All rights reserved.
      </p>
    </footer>
  );
}

function App() {
  const [selectedRide, setSelectedRide] = useState(null);
  const [pickup, setPickup] = useState("");
const [destination, setDestination] = useState("");
const [rideResult, setRideResult] = useState(false);
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Hero
  pickup={pickup}
  setPickup={setPickup}
  destination={destination}
  setDestination={setDestination}
  onFindRide={() => {
    if (!pickup || !destination) {
      alert("Please enter pickup and destination!");
      return;
    }
    setRideResult(true);
  }}
/>

      <section id="rides" className="px-6 md:px-16 py-16">
        <h2 className="text-3xl font-bold text-center mb-3">
          Choose Your Ride
        </h2>
        <p className="text-gray-500 text-center mb-10">
          Explore vehicles that match your travel needs.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <RideCard name="Royal Enfield" type="Bike" price="From ₹99" onSelect={setSelectedRide} />
          <RideCard name="Honda Activa" type="Scooter" price="From ₹59" onSelect={setSelectedRide} />
          <RideCard name="Sedan" type="Car" price="From ₹199" onSelect={setSelectedRide} />
        </div>
        {selectedRide && (
  <div className="mt-8 p-6 bg-blue-100 rounded-xl text-center">
    <h3 className="text-xl font-bold">Your Selected Ride</h3>
    <p>{selectedRide.name}</p>
    <p>{selectedRide.type}</p>
    <p>{selectedRide.price}</p>
    <p className="mt-2 text-gray-600">
  Pickup: {pickup}
</p>

<p className="text-gray-600">
  Destination: {destination}
</p>
  </div>
)}
     {rideResult && selectedRide && (
  <div className="mt-8 p-6 bg-green-100 rounded-xl text-center">
    <h3 className="text-xl font-bold text-green-800">
      Ride Search Successful!
  
    </h3>
    <p>Vehicle: {selectedRide.name}</p>
    <p>Pickup: {pickup}</p>
    <p>Destination: {destination}</p>
    <p>Estimated fare: {selectedRide.price}</p>
    <p>Estimated pickup: 5-10 minutes</p>
<p>Estimated journey: 20-25 minutes</p>
  </div>
)} </section>

      <Footer />
    </div>
  );
}

export default App;