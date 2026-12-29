function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-5 bg-white shadow-sm">
      <h1 className="text-2xl font-bold text-blue-700">
        MV-GAT
      </h1>

      <div className="hidden md:flex gap-8 text-gray-700">
        <a href="/">Home</a>
        <a href="/dashboard">Dashboard</a>
        <a href="/about">About</a>
      </div>

      <button className="bg-blue-700 text-white px-5 py-2 rounded-lg">
        Sign In
      </button>
    </nav>
  );
}

export default Navbar;