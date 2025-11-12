// src/components/Footer.tsx
export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-gray-300 pt-16 pb-10 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Company */}
        <div>
          <h3 className="font-semibold text-white mb-4">Company</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">About us</a></li>
            <li><a href="#" className="hover:text-white">Team</a></li>
            <li><a href="#" className="hover:text-white">Careers</a></li>
            <li><a href="#" className="hover:text-white">Blog</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-white mb-4">Contact</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Help & Support</a></li>
            <li><a href="#" className="hover:text-white">Partner with us</a></li>
            <li><a href="#" className="hover:text-white">Ride with us</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="font-semibold text-white mb-4">Legal</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-white">Refund & Cancellation</a></li>
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white">Cookie Policy</a></li>
          </ul>
        </div>

        {/* Follow + Subscribe */}
        <div>
          <h3 className="font-semibold text-white mb-4">FOLLOW US</h3>

          {/* Social icons row */}
          <div className="flex items-center gap-4 mb-6">
            <a aria-label="Instagram" href="#" className="w-9 h-9 rounded-full bg-[#2A2A2A] flex items-center justify-center hover:bg-[#3A3A3A] transition">
              <span className="text-white text-sm">📸</span>
            </a>
            <a aria-label="Facebook" href="#" className="w-9 h-9 rounded-full bg-[#2A2A2A] flex items-center justify-center hover:bg-[#3A3A3A] transition">
              <span className="text-white text-sm">📘</span>
            </a>
            <a aria-label="Twitter" href="#" className="w-9 h-9 rounded-full bg-[#2A2A2A] flex items-center justify-center hover:bg-[#3A3A3A] transition">
              <span className="text-white text-sm">🐦</span>
            </a>
          </div>

          <p className="text-sm mb-3">Receive exclusive offers in your mailbox</p>

          {/* Email input + Subscribe button */}
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-[#2A2A2A] rounded-md px-3 py-2 flex-1">
              <span className="text-gray-400 mr-2">✉️</span>
              <input
                type="email"
                placeholder="Enter Your email"
                className="bg-transparent outline-none text-gray-200 placeholder-gray-500 flex-1"
              />
            </div>
            <button
              className="rounded-md px-5 py-2 text-black font-semibold bg-gradient-to-r from-[#FFB30E] to-[#FF8A00] shadow-[0_0_18px_rgba(255,138,0,0.5)] hover:shadow-[0_0_24px_rgba(255,138,0,0.7)] transition"
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 mt-10 pt-6 border-t border-[#2A2A2A] flex flex-col md:flex-row items-center justify-between text-sm">
        <div>All rights Reserved © Your Company, 2021</div>
        <div className="mt-3 md:mt-0 text-gray-400">
          Made with 🧡 by <span className="text-gray-200 font-medium">Themewagon</span>
        </div>
      </div>
    </footer>
  );
}
