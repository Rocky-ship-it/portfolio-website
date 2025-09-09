import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#04081A] text-white py-4 mt-4 border-t border-white/20">
      <div className="text-center text-sm">
        © {new Date().getFullYear()} Radhakrishnan V. All rights reserved.
      </div>
    </footer>
  );
}
