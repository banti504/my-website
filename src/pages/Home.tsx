import { Link } from "react-router-dom";
import { MainLayout } from "../layouts/MainLayout";
import { PRODUCTS, CATEGORIES } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { useUrgency } from "../context/UrgencyContext";
import { ShieldCheck, Zap, DownloadCloud, Clock, CheckCircle2, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Rahul Verma",
    handle: "@rahul_creates",
    text: "Bought the AI Influencer bundle, posted 3 reels a day, and gained 5k followers in a week. The quality is insane and totally watermark-free.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    name: "Alex M.",
    handle: "@alex_digital",
    text: "The 3D Facts Reels completely changed my page. Engagement is through the roof. Worth every penny for the time it saves me.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
  },
  {
    name: "Sarah J.",
    handle: "@sarah_motivates",
    text: "I bought the Mega Bundle and now I have content scheduled for the next 6 months. Best investment for my faceless channel.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  }
];

export const Home = () => {
  const { timeLeft, formatTime, isExpired } = useUrgency();
  const trendingProducts = PRODUCTS.filter(p => p.isTrending).slice(0, 4);

  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-neon-purple)] rounded-full blur-[120px] opacity-20 pointer-events-none"></div>

        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--color-neon-blue)] bg-[var(--color-neon-blue)]/10 text-[var(--color-neon-blue)] font-medium text-sm mb-6">
            <Zap className="h-4 w-4" />
            <span>The #1 Secret to Viral Growth</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-display mb-6 tracking-tight">
            🚀 Stop Creating from Scratch — <br className="hidden md:block"/>
            <span className="neon-text-blue">Start Growing Today</span>
          </h1>
          
          <div className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 text-left bg-black/40 p-6 rounded-2xl border border-gray-800">
            <p className="mb-4">Access premium, ready-to-post Reels & Shorts designed to help you grow faster —</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-green-400 shrink-0" /> 100% Copyright-Free Content</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-green-400 shrink-0" /> No Editing Required</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-green-400 shrink-0" /> Built on Proven Viral Trends</li>
            </ul>
            <p className="mb-6 font-medium text-white">Simply download, post, and watch your content perform.</p>
            <div className="space-y-2 text-sm md:text-base text-gray-400">
              <p>📈 Accelerate your Instagram growth</p>
              <p>💰 Start monetizing your content sooner</p>
              <p>🎯 Perfect for beginners, creators, and digital sellers</p>
            </div>
          </div>

          {!isExpired ? (
            <div className="bg-[#1f2833]/80 p-4 rounded-xl border border-gray-700 max-w-md mx-auto mb-8 neon-border">
              <p className="text-sm text-gray-300 font-bold mb-2">⚡ FLASH SALE ENDS IN:</p>
              <div className="text-4xl font-mono font-bold text-white neon-text-purple">
                {formatTime(timeLeft)}
              </div>
              <p className="text-xs text-orange-400 mt-2">Only available at this price for a limited time!</p>
            </div>
          ) : (
            <div className="bg-[#1f2833]/80 p-4 rounded-xl border border-gray-700 max-w-md mx-auto mb-8">
              <p className="text-[var(--color-neon-purple)] font-bold">Offer Expired</p>
            </div>
          )}

          <a href="#categories" className="neon-button inline-flex py-4 px-8 rounded-full text-lg shadow-lg">
            Explore All Bundles
          </a>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6 mt-12 text-sm text-gray-400">
            <div className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-green-400" /> secure payments</div>
            <div className="flex items-center gap-2"><DownloadCloud className="h-5 w-5 text-blue-400" /> instant delivery</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-purple-400" /> ready to post</div>
          </div>
        </div>
      </section>

      {/* Trending / Featured Section */}
      <section className="py-16 bg-[#06070a]">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Trending <span className="neon-text-purple">Bundles</span> 🔥</h2>
            <p className="text-gray-400">Most downloaded bundles this week.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* All Categories Grid */}
      <section id="categories" className="py-20 relative">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Choose Your <span className="neon-text-blue">Niche</span></h2>
            <p className="text-gray-400">Over 20+ viral niches to choose from.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12">
            {CATEGORIES.map((cat, idx) => {
               // Just to map a slug for quick filtering or visual grouping
               const slug = cat.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, '');
               return (
                 <Link 
                   key={idx} 
                   to={`/product/${slug}`}
                   className="glass-card px-4 py-2 rounded-full text-sm font-medium hover:border-[var(--color-neon-purple)] hover:text-[var(--color-neon-purple)] transition-colors whitespace-nowrap"
                 >
                   {cat}
                 </Link>
               );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {PRODUCTS.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials / Social Proof */}
      <section className="py-16 bg-[#06070a] border-t border-gray-800 border-b">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-12">Loved by <span className="neon-text-blue">10,000+</span> Creators</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testimonial, i) => (
              <div key={i} className="glass-card p-6 rounded-xl text-left border-gray-800">
                <div className="flex text-yellow-400 mb-3">
                  {[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-current"/>)}
                </div>
                <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-700 bg-gray-800">
                    <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm">{testimonial.name}</p>
                    <p className="text-xs text-gray-500">{testimonial.handle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Bottom CTA */}
      <section className="py-20 relative text-center">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[300px] bg-[var(--color-neon-blue)] rounded-full blur-[150px] opacity-10 pointer-events-none"></div>
         
         <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">Ready to Go Viral?</h2>
         <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">Grab your bundle now and start posting within minutes.</p>
         <a href="#categories" className="neon-button inline-flex py-4 px-10 rounded-full text-lg shadow-[0_0_20px_rgba(0,243,255,0.4)]">
            Explore Store Now
         </a>
      </section>
    </MainLayout>
  );
};
