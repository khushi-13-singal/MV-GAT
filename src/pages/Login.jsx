import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Login() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-50 p-10 text-center">
        <h1 className="text-3xl font-bold">
          Login / Sign Up
        </h1>

        <p className="text-gray-600 mt-4">
          Access your MV-GAT account and manage your rides.
        </p>
      </main>

      <Footer />
    </>
  );
}

export default Login;