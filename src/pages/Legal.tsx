import { useParams, Navigate } from "react-router-dom";
import { MainLayout } from "../layouts/MainLayout";

export const Legal = () => {
  const { page } = useParams();

  const getPageTitle = () => {
    switch(page) {
      case 'privacy': return "Privacy Policy";
      case 'terms': return "Terms & Conditions";
      case 'refund': return "Refund Policy";
      case 'disclaimer': return "Full Disclaimer";
      default: return "Legal Information";
    }
  };

  if (!['privacy', 'terms', 'refund', 'disclaimer'].includes(page || '')) {
    return <Navigate to="/" />;
  }

  const renderContent = () => {
    switch(page) {
      case 'privacy':
        return (
          <>
            <p>At Digital Dukaan, we take your privacy seriously. This privacy policy describes how we collect, use, and handle your personal information when you use our website and services.</p>
            <h3>Information Collection</h3>
            <p>We collect basic information such as your name and email address when you make a purchase. We do not store your credit card information on our servers; all payments are processed securely by our payment providers (e.g., Razorpay, UPI).</p>
            <h3>Use of Information</h3>
            <p>Your email is used to deliver the digital products you purchase and send important updates about your order. We will not share or sell your data to third parties.</p>
          </>
        );
      case 'terms':
        return (
          <>
            <p>Welcome to Digital Dukaan. By accessing our website and purchasing our products, you agree to these terms.</p>
            <h3>Product Usage</h3>
            <p>Our reels and short videos are provided for your personal and commercial content creation. You may edit, modify, and post them. However, you may not resell the raw bundles as your own digital products.</p>
            <h3>Account & Purchases</h3>
            <p>Digital Dukaan provides instant download links upon successful payment. Ensure your email is entered correctly during checkout.</p>
          </>
        );
      case 'refund':
        return (
          <>
            <p>Due to the nature of our products being digital goods, <strong>all sales are final.</strong></p>
            <h3>No Refund Policy</h3>
            <p>Once a purchase is made and the download link is generated, we cannot offer refunds, exchanges, or cancellations. By completing your purchase, you acknowledge and agree to this no-refund policy.</p>
            <p>If you experience any technical issues with downloading your files, please contact our support team, and we will ensure you receive your content.</p>
          </>
        );
      case 'disclaimer':
        return (
          <>
             <p className="lead font-bold text-white text-xl border-l-4 border-[var(--color-neon-blue)] pl-4 py-2 bg-[var(--color-neon-blue)]/10">Digital Dukaan is a digital product reselling platform providing curated reels bundles for content creation and educational purposes.</p>
             <p>All trademarks, brand names, and references belong to their respective owners. We do not claim ownership of third-party content unless explicitly stated.</p>
             <p>Content in the bundles may be AI-generated, modified, or sourced from royalty-free or public sources. We curate and package this content to save creators time.</p>
             <p>Users are solely responsible for how they use the content. We do not guarantee any specific monetization results, views, or follower growth, as platform algorithms and guidelines are constantly changing.</p>
             <p>For any copyright concerns or if you believe content belongs to you, contact us immediately for removal at <a href="mailto:copyright@digitaldukaan.com" className="text-[var(--color-neon-blue)] hover:underline">copyright@digitaldukaan.com</a>.</p>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <MainLayout>
      <div className="container max-w-4xl mx-auto px-4 py-16 md:py-24">
         <h1 className="text-4xl md:text-5xl font-display font-bold mb-12 text-center text-white">
           {getPageTitle()}
         </h1>
         
         <div className="glass-card p-8 md:p-12 rounded-2xl border border-gray-800">
            <div className="prose prose-invert max-w-none prose-lg text-gray-300">
              {renderContent()}
            </div>
         </div>
      </div>
    </MainLayout>
  );
};
