import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Detail() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 p-10 text-center">
        <h1 className="text-3xl font-bold">
          Ride Details
        </h1>

        <p className="text-gray-600 mt-4">
          View vehicle information, estimated fares and ride details here.
        </p>
      </main>

      <Footer />
    </>
  );
}

export default Detail;