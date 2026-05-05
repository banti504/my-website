import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { UrgencyProvider } from "./context/UrgencyContext";
import { Home } from "./pages/Home";
import { ProductDetails } from "./pages/ProductDetails";
import { Checkout } from "./pages/Checkout";
import { ThankYou } from "./pages/ThankYou";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Legal } from "./pages/Legal";

export default function App() {
  return (
    <UrgencyProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:slug" element={<ProductDetails />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/legal/:page" element={<Legal />} />
          {/* Fallback */}
          <Route path="*" element={<Home />} />
        </Routes>
      </Router>
    </UrgencyProvider>
  );
}
