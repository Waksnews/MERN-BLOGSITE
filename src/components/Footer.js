// src/components/Footer.js
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Top part with About only */}
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h2 className="text-xl font-bold text-white mb-2">WAKOSTECH</h2>
          <p className="text-gray-400 text-sm">
            Sharing stories, insights, and inspiration with the world.
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-gray-800 py-4">
        <div className="container mx-auto text-center text-sm text-gray-500">
          © {new Date().getFullYear()} WAKOSTECH. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
