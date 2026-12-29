function Footer() {
  return (
    <footer className="bg-gray-900 text-white px-6 py-8 text-center">
      <h2 className="text-xl font-bold">MV-GAT</h2>

      <p className="text-gray-400 mt-2">
        Your Ride. Your Choice.
      </p>

      <div className="flex justify-center gap-6 mt-5 text-sm">
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </div>

      <p className="text-gray-500 text-sm mt-6">
        © 2026 MV-GAT. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;