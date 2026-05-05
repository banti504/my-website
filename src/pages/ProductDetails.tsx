import { useParams, Link, useNavigate } from "react-router-dom";
import { MainLayout } from "../layouts/MainLayout";
import { PRODUCTS } from "../data/products";
import { useUrgency } from "../context/UrgencyContext";
import { ShieldCheck, DownloadCloud, Clock, CheckCircle2, ChevronRight, PlayCircle, Lock } from "lucide-react";
import { useEffect } from "react";

export const ProductDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { timeLeft, formatTime, isExpired } = useUrgency();
  
  const product = PRODUCTS.find(p => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!product) {
    return (
      <MainLayout>
        <div className="container mx-auto py-32 text-center">
          <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
          <Link to="/" className="text-[var(--color-neon-blue)] hover:underline">Go back home</Link>
        </div>
      </MainLayout>
    );
  }

  const handleBuyNow = () => {
    // Navigate to checkout and pass the product ID
    navigate(`/checkout?product=${product.id}`);
  };

  return (
    <MainLayout>
      {/* Breadcrumb */}
      <div className="bg-[#06070a] border-b border-gray-800">
        <div className="container max-w-7xl mx-auto px-4 py-3 flex items-center text-sm text-gray-400">
          <Link to="/" className="hover:text-white">Home</Link>
          <ChevronRight className="h-4 w-4 mx-2" />
          <Link to="/#categories" className="hover:text-white">Bundles</Link>
          <ChevronRight className="h-4 w-4 mx-2" />
          <span className="text-white">{product.title}</span>
        </div>
      </div>

      <section className="py-12 md:py-20">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Visuals */}
            <div>
              {product.demoVideos && product.demoVideos.length > 0 ? (
                <div className="space-y-6">
                  {product.demoVideos.map((video, idx) => (
                    <div key={idx} className="bg-gray-900 rounded-2xl relative overflow-hidden border border-[var(--color-neon-blue)]/50 glow-on-hover shadow-2xl">
                      <div className="aspect-[9/16] bg-black">
                        {/* We use controls, autoplay, loop and muted to mimic shorts */}
                        <video 
                          src={video.url} 
                          controls
                          className="w-full h-full object-contain"
                          poster="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100%' height='100%'><rect fill='black' width='100%' height='100%'/><text x='50%' y='50%' fill='white' font-family='sans-serif' font-size='24' text-anchor='middle'>Video Preview</text></svg>"
                        >
                          Your browser does not support the video tag.
                        </video>
                      </div>
                      <div className="p-4 bg-black/80 backdrop-blur-sm absolute bottom-0 w-full left-0 border-t border-gray-800">
                        <h3 className="text-white font-bold text-lg mb-1">{video.title}</h3>
                        <p className="text-xs text-gray-300">{video.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  <div className="aspect-[4/5] bg-gray-900 rounded-2xl relative overflow-hidden border border-gray-800 glow-on-hover shadow-2xl mb-6 flex flex-col items-center justify-center group">
                     {/* Mock preview graphic */}
                     {product.imageUrl ? (
                       <img src={product.imageUrl} alt={product.title} referrerPolicy="no-referrer" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500" />
                     ) : (
                       <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/50 via-purple-900/50 to-black"></div>
                     )}
                     <PlayCircle className="h-20 w-20 text-white/60 mb-4 group-hover:scale-110 transition-transform group-hover:text-[var(--color-neon-blue)] z-10" />
                     <h2 className="text-3xl font-display font-bold text-center z-10 px-4 drop-shadow-md">{product.title} Demo</h2>
                     <p className="text-gray-300 z-10 mt-2">Preview available after download</p>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                     {[1,2,3].map(i => (
                        <div key={i} className="aspect-[9/16] bg-gray-800 rounded-lg flex items-center justify-center border border-gray-700">
                           <PlayCircle className="h-8 w-8 text-white/30" />
                        </div>
                     ))}
                  </div>
                </>
              )}
            </div>

            {/* Details */}
            <div className="flex flex-col">
              {product.isTrending && (
                <div className="inline-flex max-w-fit mb-4 bg-orange-500/10 border border-orange-500/50 text-orange-400 px-3 py-1 rounded-full text-sm font-bold items-center gap-2">
                  🔥 Trending Now
                </div>
              )}
              
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">{product.title}</h1>
              
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                {product.description}
              </p>

              {/* Price & Urgency Box */}
              <div className="glass-card p-6 rounded-xl border border-[var(--color-neon-blue)]/50 mb-8 neon-border relative overflow-hidden">
                {!isExpired && (
                  <div className="absolute top-0 left-0 w-full bg-gradient-to-r from-red-500 to-orange-500 py-1 text-center text-xs font-bold text-white tracking-widest uppercase">
                    Ends In: {formatTime(timeLeft)}
                  </div>
                )}
                
                <div className={`flex items-baseline gap-4 mb-2 ${!isExpired ? 'mt-4' : ''}`}>
                  <span className="text-5xl font-bold text-white">₹{product.price}</span>
                  <span className="text-2xl text-gray-500 line-through">₹{product.originalPrice}</span>
                  <span className="text-sm font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded">
                    Save ₹{product.originalPrice - product.price}
                  </span>
                </div>
                {!isExpired && <p className="text-sm text-red-400 font-medium mb-6 animate-pulse">Only available at this price for a limited time!</p>}

                <button 
                  onClick={handleBuyNow}
                  className="neon-button w-full py-4 rounded-xl text-xl flex items-center justify-center gap-3 relative overflow-hidden group"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <Lock className="h-5 w-5" />
                    Buy Now & Download
                  </span>
                </button>
                
                <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
                  <ShieldCheck className="h-4 w-4" /> 100% Secure Checkout via Razorpay / UPI
                </p>
              </div>

              {/* Specs & Features */}
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-4 text-white">Bundle Details:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="mt-1 bg-[var(--color-neon-blue)]/20 p-1 rounded-full"><CheckCircle2 className="h-4 w-4 text-[var(--color-neon-blue)]" /></div>
                    <div><span className="text-gray-400">Total Reels:</span> <span className="font-bold text-white">{product.reelsCount.toLocaleString()}+</span></div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1 bg-[var(--color-neon-blue)]/20 p-1 rounded-full"><CheckCircle2 className="h-4 w-4 text-[var(--color-neon-blue)]" /></div>
                    <div><span className="text-gray-400">Format:</span> <span className="font-bold text-white">{product.format}</span></div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="mt-1 bg-[var(--color-neon-blue)]/20 p-1 rounded-full"><CheckCircle2 className="h-4 w-4 text-[var(--color-neon-blue)]" /></div>
                    <div><span className="text-gray-400">Niche:</span> <span className="font-bold text-white">{product.niche}</span></div>
                  </li>
                </ul>
              </div>
              
              {/* Features List */}
              <div className="space-y-2 mb-8">
                {product.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-gray-300">
                    <CheckCircle2 className="h-5 w-5 text-green-400" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {/* Delivery info */}
               <div className="glass-card p-4 rounded-lg flex items-start gap-4">
                  <div className="bg-purple-500/20 p-2 rounded-lg">
                    <DownloadCloud className="h-6 w-6 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Instant Delivery via Email</h4>
                    <p className="text-sm text-gray-400">You will instantly receive a download link to your Google Drive folder containing all files after payment.</p>
                  </div>
               </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Mini FAQ */}
      <section className="py-16 bg-[#06070a] border-t border-gray-800">
        <div className="container max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-display font-bold mb-8 text-center">Frequently Asked <span className="neon-text-blue">Questions</span></h2>
          
          <div className="space-y-4">
            <div className="glass-card p-5 rounded-lg">
              <h4 className="font-bold text-white mb-2">Can I monetize these reels on YouTube and Instagram?</h4>
              <p className="text-gray-400 text-sm">Yes! These are copyright-free materials designed for creators to edit, add value, and monetize on social platforms.</p>
            </div>
            <div className="glass-card p-5 rounded-lg">
              <h4 className="font-bold text-white mb-2">How do I receive the files?</h4>
              <p className="text-gray-400 text-sm">Immediately after a successful payment, you'll be redirected to a download page. We will also send the download link to your provided email address.</p>
            </div>
            <div className="glass-card p-5 rounded-lg">
              <h4 className="font-bold text-white mb-2">Are there any watermarks?</h4>
              <p className="text-gray-400 text-sm">No, all our videos are completely watermark-free, clean, and in high quality 1080p MP4 format.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Sticky Buy Button for Mobile */}
      <div className="fixed bottom-0 left-0 w-full p-4 glass-card border-t border-gray-800 z-50 md:hidden flex justify-between items-center bg-[#0b0c10]/95">
        <div>
          <p className="text-white font-bold text-lg">₹{product.price}</p>
          <p className="text-xs text-green-400 font-bold -mt-1">Save ₹{product.originalPrice - product.price}</p>
        </div>
        <button 
          onClick={handleBuyNow}
          className="neon-button py-3 px-6 rounded-xl flex items-center justify-center gap-2 relative overflow-hidden flex-grow ml-4 shadow-[0_0_15px_rgba(0,243,255,0.3)] animate-pulse"
        >
           <DownloadCloud className="h-4 w-4" />
           Buy Now
        </button>
      </div>
    </MainLayout>
  );
};
