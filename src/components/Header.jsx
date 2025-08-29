import React from "react";
import {
  Search,
  Home,
  MessageCircle,
  PlusSquare,
  Compass,
  Heart,
  User,
  Wallet,
  Trophy,
} from "lucide-react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <>
      {/* Top Header */}
      <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-300 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo (goes to Home) */}
          <Link to="/" className="flex items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
              SocialHub
            </h1>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-xs mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search"
                className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg border-0 focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200"
              />
            </div>
          </div>

          {/* Profile + Heart */}
          <div className="flex items-center space-x-4">
            <Link to="/notifications">
              <Heart className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform duration-200" />
            </Link>
            <Link to="/profile">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 cursor-pointer hover:scale-110 transition-transform duration-200 flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
            </Link>
          </div>
        </div>
      </header>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-300 z-50">
        <div className="flex items-center justify-center gap-x-12 h-14">
          <Link to="/">
            <Home className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform duration-200" />
          </Link>
          <Link to="/messages">
            <MessageCircle className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform duration-200" />
          </Link>
          <Link to="/add">
            <PlusSquare className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform duration-200" />
          </Link>
          <Link to="/explore">
            <Compass className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform duration-200" />
          </Link>
          <Link to="/wallet">
            <Wallet className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform duration-200" />
          </Link>
          <Link to="/leaderboard">
            <Trophy className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform duration-200" />
          </Link>
        </div>
      </nav>
    </>
  );
};

export default Header;
