import { useState } from "react";
import { Search, ShoppingBag, Apple, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // Mobile menu
  const [searchOpen, setSearchOpen] = useState(false); // Search bar toggle
  const [searchTerm, setSearchTerm] = useState(""); // Search input

  const links = [
    "iPhone", "IPhoneDetails", "Store", "Mac", "iPad", "Watch", "AirPods",
    "TV & Home", "Entertainment", "Accessories", "Support"
  ];

  const handleScroll = (section) => {
    const element = document.getElementById(
      section.toLowerCase().replace(/ & /g, "-").replace(/\s+/g, "-")
    );
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
      setSearchOpen(false);
      setSearchTerm("");
    }
  };

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      const match = links.find(
        (link) => link.toLowerCase() === searchTerm.toLowerCase()
      );
      if (match) {
        handleScroll(match);
      } else {
        alert("No matching section found!");
      }
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-sm border-b border-gray-200 z-50">
      <div className="flex items-center justify-between px-4 md:px-10 py-2 md:py-3">

        {/* Apple Logo */}
        <div
          className="flex items-center gap-1 md:gap-2 cursor-pointer hover:scale-105 transition-transform"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <Apple className="w-5 h-5 md:w-6 md:h-6 text-black" />
          <span className="hidden md:inline font-bold text-sm md:text-lg">Apple</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-4 md:gap-6 text-sm">
          {links.map((item, index) => (
            <li
              key={index}
              onClick={() => handleScroll(item)}
              className="cursor-pointer relative group px-1 md:px-2 py-1"
            >
              <span className="hover:text-blue-600 transition">{item}</span>
              <span className="absolute left-0 bottom-0 w-0 h-2px bg-blue-600 group-hover:w-full transition-all"></span>
            </li>
          ))}
        </ul>

        {/* Icons + Mobile Hamburger */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Search */}
          <div className="relative">
            <Search 
              className="w-4 h-4 md:w-5 md:h-5 cursor-pointer hover:text-blue-600 transition"
              onClick={() => setSearchOpen(!searchOpen)}
            />
            {searchOpen && (
              <input
                type="text"
                placeholder="Search Apple..."
                className="absolute top-full right-0 mt-2 w-40 md:w-60 px-3 py-1 border border-gray-300 rounded shadow-md focus:outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleSearch}
                autoFocus
              />
            )}
          </div>

          <ShoppingBag className="w-4 h-4 md:w-5 md:h-5 cursor-pointer hover:text-blue-600 transition" />

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            {isOpen ? (
              <X className="w-5 h-5 cursor-pointer" onClick={() => setIsOpen(false)} />
            ) : (
              <Menu className="w-5 h-5 cursor-pointer" onClick={() => setIsOpen(true)} />
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden flex flex-col gap-2 bg-white shadow-md w-full px-4 py-3 text-sm">
          {links.map((item, index) => (
            <li
              key={index}
              onClick={() => handleScroll(item)}
              className="cursor-pointer py-1 border-b border-gray-200"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
