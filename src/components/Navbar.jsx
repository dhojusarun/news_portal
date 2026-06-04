const Navbar = () => {
  const links = [
    "Business",
    "Entertainment",
    "General",
    "Health",
    "Science",
    "Sports",
    "Technology",
  ];
  return (
    <div className="fixed w-full bg-white z-10 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="md:text-2xl text-lg font-bold text-blue-600 cursor-pointer">
          News Web
        </div>
        <div className="hidden md:flex space-x-6">
          {links.map((link) => {
            return (
              <p
                key={link}
                className="text-gray-600 hover:text-blue-600 transition"
              >
                {link}
              </p>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
