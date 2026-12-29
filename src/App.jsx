import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Card";
import Footer from "./components/Footer";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Details from "./pages/Details";
import Login from "./pages/Login";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <>
            <Navbar />
            <Hero />

            <section className="px-6 md:px-16 py-12">
              <h2 className="text-3xl font-bold text-center mb-8">
                Explore Available Rides
              </h2>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card name="Royal Enfield" type="Bike" price="From ₹99" />
                <Card name="Honda Activa" type="Scooter" price="From ₹59" />
                <Card name="Sedan" type="Car" price="From ₹199" />
              </div>
            </section>

            <Footer />
          </>
        } />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/detail" element={<Details />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;