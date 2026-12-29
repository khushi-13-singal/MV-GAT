import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Dashboard() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 p-10 text-center">
        <h1 className="text-3xl font-bold">
          Welcome to Your Dashboard
        </h1>

        <p className="text-gray-600 mt-4">
          Manage your rides and explore available vehicles here.
        </p>
      </main>

      <Footer />
    </>
  );
}

export default Dashboard;