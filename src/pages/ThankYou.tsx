import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { MainLayout } from "../layouts/MainLayout";
import { PRODUCTS } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { CheckCircle2, Download, Mail, ArrowRight } from "lucide-react";

export const ThankYou = () => {
  const [searchParams] = useSearchParams();
  const productId = searchParams.get("product");
  const product = PRODUCTS.find(p => p.id === productId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Suggested Upsell - Get some random product that isn't the bought one
  const upsellProducts = PRODUCTS.filter(p => p.id !== productId).sort(() => 0.5 - Math.random()).slice(0, 2);

  return (
    <MainLayout>
      <div className="container max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-green-500/20 mb-8 border border-green-500">
          <CheckCircle2 className="h-12 w-12 text-green-400" />
        </div>
        
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Payment <span className="text-green-400">Successful!</span></h1>
        
        <p className="text-xl text-gray-300 mb-10">Thank you for your purchase. Your files are ready to download.</p>

        {/* Download Section */}
        <div className="glass-card p-8 rounded-2xl max-w-2xl mx-auto mb-16 border-green-500/30 shadow-[0_0_30px_rgba(74,222,128,0.1)]">
          <h2 className="text-2xl font-bold mb-2">{product?.title || 'Your Bundle'}</h2>
          <p className="text-gray-400 mb-8">Click the buttons below to access your Google Drive folders containing all the high-quality reels.</p>
          
          <div className="space-y-4">
            {product?.downloadLinks ? (
              product.downloadLinks.map((link, index) => (
                <a key={index} href={link} target="_blank" rel="noopener noreferrer" className="neon-button inline-flex w-full py-4 rounded-xl text-xl items-center justify-center gap-3">
                  <Download className="h-6 w-6" />
                  {product.downloadLinks!.length > 1 ? `Download Folder ${index + 1}` : 'Download Files Now'}
                </a>
              ))
            ) : (
                <a href="#" onClick={(e) => { e.preventDefault(); alert("Mock download started!"); }} className="neon-button inline-flex w-full py-4 rounded-xl text-xl items-center justify-center gap-3">
                  <Download className="h-6 w-6" />
                  Download Files Now
                </a>
            )}
           </div>

          <div className="mt-8 flex items-start gap-4 p-4 bg-[#0b0c10] rounded-lg border border-gray-800 text-left">
             <Mail className="h-6 w-6 text-[var(--color-neon-blue)] shrink-0 mt-1" />
             <div>
                <h4 className="font-bold text-white">We've also emailed you</h4>
                <p className="text-sm text-gray-400 mt-1">A backup link has been sent to your email address. Please check your spam folder if you don't see it within 5 minutes.</p>
             </div>
          </div>
        </div>

        {/* Upsell Section */}
        <div className="pt-16 border-t border-gray-800">
           <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-orange-500/20 text-orange-400 font-bold text-sm mb-6 border border-orange-500/50">
             WAIT! EXCLUSIVE OFFER
           </div>
           <h2 className="text-3xl font-display font-bold mb-4">Add More Viral Niches Before You Go</h2>
           <p className="text-gray-400 mb-10 max-w-lg mx-auto">Get these high-converting bundles right now. Most creators buy multiple niches to run multiple faceless channels.</p>

           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left max-w-3xl mx-auto">
             {upsellProducts.map(p => (
               <ProductCard key={p.id} product={p} />
             ))}
           </div>
           
           <div className="mt-12">
             <Link to="/#categories" className="text-gray-400 hover:text-white flex items-center justify-center gap-1 transition-colors">
               Not now, take me to homepage <ArrowRight className="h-4 w-4" />
             </Link>
           </div>
        </div>

      </div>
    </MainLayout>
  );
};
