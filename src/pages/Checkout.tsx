import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { MainLayout } from "../layouts/MainLayout";
import { PRODUCTS } from "../data/products";
import { ShieldCheck, Lock, CreditCard } from "lucide-react";

export const Checkout = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const productId = searchParams.get("product");
  
  const product = PRODUCTS.find(p => p.id === productId) || PRODUCTS[0]; // default to first if none
  
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Redirect to Razorpay payment gateway
    setTimeout(() => {
      setIsProcessing(false);
      const paymentUrl = product.price === 399 ? "https://rzp.io/rzp/iyrEgeug" : "https://rzp.io/rzp/ay0yGjg";
      window.open(paymentUrl, "_blank");
      
      // Navigate to thank you page so they get the drive links
      navigate(`/thank-you?product=${product.id}`);
    }, 1500);
  };

  return (
    <MainLayout>
      <div className="container max-w-5xl mx-auto px-4 py-12 md:py-20">
        <h1 className="text-3xl md:text-4xl font-display font-bold text-center mb-10">Secure <span className="neon-text-blue">Checkout</span></h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Order Summary */}
          <div className="order-2 lg:order-1">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-[var(--color-neon-blue)] text-black flex items-center justify-center font-bold">1</span>
              Order Summary
            </h2>
            
            <div className="glass-card p-6 rounded-xl border border-gray-800">
              <div className="flex gap-4 items-start pb-6 border-b border-gray-800">
                <div className="w-20 h-24 bg-gray-800 rounded-md border border-gray-700 flex-shrink-0"></div>
                <div>
                  <h3 className="font-bold text-lg text-white">{product.title}</h3>
                  <p className="text-sm text-gray-400 mt-1">{product.reelsCount.toLocaleString()} + High Quality Reels</p>
                </div>
                <div className="ml-auto text-right">
                  <p className="font-bold text-white text-lg">₹{product.price}</p>
                  <p className="text-xs text-gray-500 line-through">₹{product.originalPrice}</p>
                </div>
              </div>
              
              <div className="pt-6 space-y-3">
                <div className="flex justify-between text-gray-400 text-sm">
                  <span>Subtotal</span>
                  <span>₹{product.price}</span>
                </div>
                <div className="flex justify-between text-gray-400 text-sm">
                  <span>Discount</span>
                  <span className="text-green-400">-₹{product.originalPrice - product.price}</span>
                </div>
                <div className="flex justify-between text-white font-bold text-xl pt-4 border-t border-gray-800 border-dashed">
                  <span>Total to pay</span>
                  <span className="neon-text-blue">₹{product.price}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-between items-center text-sm text-gray-400 bg-[#1f2833]/50 p-4 rounded-lg">
               <div className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-green-400"/> 256-bit Encryption</div>
               <div className="flex items-center gap-2"><Lock className="h-5 w-5 text-gray-400"/> Secure Gateway</div>
            </div>
          </div>

          {/* Checkout Form */}
          <div className="order-1 lg:order-2">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-[var(--color-neon-purple)] text-white flex items-center justify-center font-bold">2</span>
              Contact & Payment Details
            </h2>

            <form onSubmit={handleSubmit} className="glass-card p-6 rounded-xl border border-[var(--color-neon-purple)]/50">
              <div className="space-y-4 mb-8">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-[#0b0c10] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-neon-blue)] focus:ring-1 focus:ring-[var(--color-neon-blue)] transition-colors"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Email Address (For Delivery)</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-[#0b0c10] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-neon-blue)] focus:ring-1 focus:ring-[var(--color-neon-blue)] transition-colors"
                    placeholder="Where should we send the files?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Phone Number (Optional)</label>
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-[#0b0c10] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-neon-blue)] focus:ring-1 focus:ring-[var(--color-neon-blue)] transition-colors"
                    placeholder="Enter your WhatsApp number"
                  />
                </div>
              </div>

              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-300 mb-3">Select Payment Method</label>
                <div className="grid grid-cols-2 gap-3">
                  <div className="border-2 border-[var(--color-neon-blue)] bg-[var(--color-neon-blue)]/10 rounded-lg p-3 flex items-center justify-center gap-2 cursor-pointer">
                    <span className="font-bold text-white">UPI / QR</span>
                  </div>
                  <div className="border border-gray-700 bg-[#0b0c10] hover:border-gray-500 rounded-lg p-3 flex items-center justify-center gap-2 cursor-pointer transition-colors">
                    <CreditCard className="h-5 w-5 text-gray-400" />
                    <span className="text-gray-300">Cards / Netbanking</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2 text-center">Powered by Razorpay Secure</p>
              </div>

              <button 
                type="submit"
                disabled={isProcessing}
                className="neon-button w-full py-4 rounded-xl text-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <span className="animate-pulse">Processing Payment...</span>
                ) : (
                  <>Pay ₹{product.price} Securely</>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </MainLayout>
  );
};
