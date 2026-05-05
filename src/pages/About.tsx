import { MainLayout } from "../layouts/MainLayout";
import { Link } from "react-router-dom";

export const About = () => {
  return (
    <MainLayout>
      <div className="container max-w-4xl mx-auto px-4 py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-display font-bold mb-8 text-center">About <span className="neon-text-blue">Digital Dukaan</span></h1>
        
        <div className="glass-card p-8 md:p-12 rounded-2xl border border-gray-800">
          <div className="prose prose-invert max-w-none prose-lg">
            <h2 className="text-2xl font-bold font-display neon-text-purple mb-4">Our Mission</h2>
            <p className="text-gray-300 mb-8 leading-relaxed">
              At Digital Dukaan, our mission is simple: <strong>Help creators grow fast.</strong> We believe that everyone should have the opportunity to build an audience and monetize their content, without spending hundreds of hours editing videos from scratch.
            </p>

            <h2 className="text-2xl font-bold font-display neon-text-purple mb-4">The Brand Story</h2>
            <p className="text-gray-300 mb-8 leading-relaxed">
              The idea for Digital Dukaan was born out of frustration. As content creators ourselves, we know how time-consuming it is to research trends, find clips, edit videos, and try to make them go viral. We realized that many aspiring creators gave up before they even saw results.
            </p>
            <p className="text-gray-300 mb-8 leading-relaxed">
              We decided to do the heavy lifting. We sourced, edited, and curated the highest-quality, most engaging short-form content across multiple niches. We removed watermarks, ensured copyright safety, and bundled them in easy-to-download packages.
            </p>

            <h2 className="text-2xl font-bold font-display neon-text-purple mb-4">Why Choose Us?</h2>
            <ul className="space-y-4 text-gray-300 mb-8">
              <li><strong className="text-white">Time-Saving:</strong> Skip the editing process and start uploading immediately.</li>
              <li><strong className="text-white">High Quality:</strong> All our videos are in crisp 1080p MP4 format.</li>
              <li><strong className="text-white">Viral Potential:</strong> We specifically curate content types that are proven to get millions of views.</li>
              <li><strong className="text-white">Instant Access:</strong> No waiting. You get a download link the second your payment is confirmed.</li>
            </ul>

            <div className="mt-12 text-center">
              <Link to="/#categories" className="neon-button inline-flex py-4 px-8 rounded-full text-lg shadow-lg">
                Start Growing Today
              </Link>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
