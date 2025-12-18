"use client";
import { useState } from "react";
import {
  ChevronDown,
  Search,
  ShoppingCart,
  Heart,
  Menu,
  X,
  User,
} from "lucide-react";

export default function MinimogFashion() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="bg-white">
      <div className="border-b fixed top-0 right-0 left-0 bg-white z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo */}
            <div className="text-2xl font-bold">MINIMOG</div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-8 text-sm">
              <div className="relative group">
                <button className="flex items-center gap-1 py-6 hover:opacity-70">
                  Home <ChevronDown size={16} />
                </button>
              </div>
              <div className="relative group">
                <button className="flex items-center gap-1 py-6 hover:opacity-70">
                  Shops <ChevronDown size={16} />
                </button>
              </div>
              <div className="relative group">
                <button className="flex items-center gap-1 py-6 hover:opacity-70">
                  Products <ChevronDown size={16} />
                </button>
              </div>
              <div className="relative group">
                <button className="flex items-center gap-1 py-6 hover:opacity-70">
                  Pages <ChevronDown size={16} />
                </button>
              </div>
            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-4">
              <button className="p-2 hover:opacity-70">
                <Search size={20} />
              </button>
              <button className="p-2 hover:opacity-70">
                <User size={20} />
              </button>
              <button className="p-2 hover:opacity-70">
                <Heart size={20} />
              </button>
              <button className="p-2 hover:opacity-70 relative">
                <ShoppingCart size={20} />
                <span className="absolute -top-1 -right-1 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  0
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t">
            <nav className="container mx-auto px-4 py-4 space-y-4">
              <button className="flex items-center justify-between w-full py-2">
                Home <ChevronDown size={16} />
              </button>
              <button className="flex items-center justify-between w-full py-2">
                Shops <ChevronDown size={16} />
              </button>
              <button className="flex items-center justify-between w-full py-2">
                Products <ChevronDown size={16} />
              </button>
              <button className="flex items-center justify-between w-full py-2">
                Pages <ChevronDown size={16} />
              </button>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
}
