import { Link } from "react-router-dom";
import { Product } from "../data/products";
import { Play, Download, Star, TrendingUp } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="group relative bg-[var(--color-dark-card)] rounded-xl overflow-hidden border border-gray-800 hover:border-[var(--color-neon-blue)] transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,243,255,0.2)]">
      {/* Thumbnail Aspect */}
      <Link to={`/product/${product.slug}`} className="aspect-[4/5] bg-gray-900 relative overflow-hidden block">
        {/* Thumbnail Image */}
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.title} referrerPolicy="no-referrer" className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-black opacity-80 group-hover:opacity-100 transition-opacity"></div>
        )}
        
        {/* Trending Badge */}
        {product.isTrending && (
          <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md border border-orange-500/50 flex items-center gap-1 z-10">
            <TrendingUp className="h-3 w-3 text-orange-400" />
            <span className="text-xs font-bold text-orange-400">Trending 🔥</span>
          </div>
        )}

        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center z-10">
          <Play className="h-12 w-12 text-white/50 group-hover:text-[var(--color-neon-blue)] transition-colors mb-2" />
          <h3 className="text-xl font-bold font-display text-white drop-shadow-md">
            {product.title}
          </h3>
          <p className="text-sm text-gray-300 mt-2 font-medium bg-black/40 px-3 py-1 rounded-full">
            {product.reelsCount.toLocaleString()}+ Reels
          </p>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-1 mb-2 text-yellow-400">
          <Star className="h-4 w-4 fill-current" />
          <Star className="h-4 w-4 fill-current" />
          <Star className="h-4 w-4 fill-current" />
          <Star className="h-4 w-4 fill-current" />
          <Star className="h-4 w-4 fill-current" />
          <span className="text-xs text-gray-400 ml-1">(5.0)</span>
        </div>
        
        <div className="mb-4">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">₹{product.price}</span>
            <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
            <span className="text-xs font-bold text-green-400 bg-green-400/10 px-2 py-0.5 rounded ml-auto">
              {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
            </span>
          </div>
        </div>

        <Link 
          to={`/checkout?product=${product.id}`}
          className="neon-button w-full flex items-center justify-center gap-2 py-3 rounded-lg"
        >
          <Download className="h-4 w-4" />
          Buy Now
        </Link>
      </div>
    </div>
  );
};
