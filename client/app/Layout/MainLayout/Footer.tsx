"use client";
import { useState } from "react";

export default function MinimogFashion() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className=" bg-white">
      <footer className="bg-gray-100 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">Quick Link</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a href="#" className="hover:text-black">
                    My Account
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black">
                    Cart
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black">
                    Wishlist
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>
                  <a href="#" className="hover:text-black">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-black">
                    Delivery Information
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Our Store</h3>
              <p className="text-sm text-gray-600">
                123 Fashion Street
                <br />
                New York, NY 10001
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a href="#" className="text-gray-600 hover:text-black">
                  FB
                </a>
                <a href="#" className="text-gray-600 hover:text-black">
                  IG
                </a>
                <a href="#" className="text-gray-600 hover:text-black">
                  TW
                </a>
              </div>
            </div>
          </div>
          <div className="border-t pt-8 text-center text-sm text-gray-600">
            © MINIMOG 2024
          </div>
        </div>
      </footer>
    </div>
  );
}
