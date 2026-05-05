import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="border-t border-gray-800 bg-[#06070a] pt-12 pb-6 mt-20">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold font-display neon-text-blue mb-4">Digital Dukaan</h3>
            <p className="text-gray-400 mb-4 max-w-sm">
              Your One-Stop Reels Store. We provide high-quality, viral-ready shorts and reels bundles to help creators grow fast and monetize effectively.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white transition">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white transition">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition">Contact Us</Link></li>
              <li><a href="#categories" className="text-gray-400 hover:text-white transition">Browse Bundles</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><Link to="/legal/privacy" className="text-gray-400 hover:text-white transition">Privacy Policy</Link></li>
              <li><Link to="/legal/terms" className="text-gray-400 hover:text-white transition">Terms & Conditions</Link></li>
              <li><Link to="/legal/refund" className="text-gray-400 hover:text-white transition">Refund Policy</Link></li>
              <li><Link to="/legal/disclaimer" className="text-gray-400 hover:text-white transition">Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          <p className="mb-2">
            Digital Dukaan is a digital product reselling platform providing curated reels bundles for content creation and educational purposes. All trademarks, brand names, and references belong to their respective owners. We do not claim ownership of third-party content unless stated.
          </p>
          <p className="text-gray-400 font-medium">
            © {new Date().getFullYear()} Digital Dukaan | Digital Product Reselling Platform | All rights belong to respective owners
          </p>
        </div>
      </div>
    </footer>
  );
};
