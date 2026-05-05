import { MainLayout } from "../layouts/MainLayout";
import { Mail, MessageCircle, MapPin } from "lucide-react";

export const Contact = () => {
  return (
    <MainLayout>
      <div className="container max-w-6xl mx-auto px-4 py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-center">Get in <span className="neon-text-blue">Touch</span></h1>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">Have questions about our bundles, delivery, or a recent purchase? Reach out to us and our support team will get back to you within 24 hours.</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div className="space-y-6">
             <div className="glass-card p-8 rounded-2xl border border-gray-800 flex items-start gap-6">
                <div className="w-14 h-14 rounded-full bg-[var(--color-neon-blue)]/20 flex items-center justify-center shrink-0">
                  <Mail className="h-6 w-6 text-[var(--color-neon-blue)]" />
                </div>
                <div>
                   <h3 className="text-xl font-bold text-white mb-2">Email Support</h3>
                   <p className="text-gray-400 mb-2">For general queries and support.</p>
                   <a href="mailto:support@digitaldukaan.com" className="text-[var(--color-neon-blue)] hover:underline font-bold">support@digitaldukaan.com</a>
                </div>
             </div>

             <div className="glass-card p-8 rounded-2xl border border-gray-800 flex items-start gap-6">
                <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
                  <MessageCircle className="h-6 w-6 text-green-400" />
                </div>
                <div>
                   <h3 className="text-xl font-bold text-white mb-2">WhatsApp Custom Support</h3>
                   <p className="text-gray-400 mb-2">Need a custom bundle or fast help?</p>
                   <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition-colors mt-2">
                     Chat on WhatsApp
                   </a>
                </div>
             </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card p-8 rounded-2xl border border-[var(--color-neon-purple)]/30 relative">
             <div className="absolute -top-4 -right-4 w-32 h-32 bg-[var(--color-neon-purple)] rounded-full blur-[60px] opacity-20 pointer-events-none"></div>
             <h3 className="text-2xl font-bold text-white mb-6">Send us a Message</h3>
             
             <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Message sent!"); }}>
                <div>
                   <label className="block text-sm font-medium text-gray-300 mb-1">Your Name</label>
                   <input type="text" required className="w-full bg-[#0b0c10] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-neon-purple)] transition-colors" placeholder="John Doe" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-300 mb-1">Email Address</label>
                   <input type="email" required className="w-full bg-[#0b0c10] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-neon-purple)] transition-colors" placeholder="john@example.com" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-300 mb-1">Message</label>
                   <textarea rows={4} required className="w-full bg-[#0b0c10] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-neon-purple)] transition-colors" placeholder="How can we help you?"></textarea>
                </div>
                <button type="submit" className="neon-button w-full py-4 rounded-xl text-lg mt-4">
                  Send Message
                </button>
             </form>
          </div>

        </div>
      </div>
    </MainLayout>
  );
};
