"use client";

import { useState } from "react";

// Demo testimonials
const demoTestimonials = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "CEO, TechStart",
    content: "This product completely transformed our workflow. We've seen a 40% increase in productivity since implementing it.",
    avatar: "https://i.pravatar.cc/100?img=1",
    rating: 5,
  },
  {
    id: "2",
    name: "Mike Chen",
    role: "Designer, Creative Co",
    content: "The best tool I've used in years. Simple, intuitive, and incredibly powerful.",
    avatar: "https://i.pravatar.cc/100?img=3",
    rating: 5,
  },
  {
    id: "3",
    name: "Emily Davis",
    role: "Founder, StartupXYZ",
    content: "Outstanding support team and a product that just works. Highly recommended!",
    avatar: "https://i.pravatar.cc/100?img=5",
    rating: 5,
  },
];

export default function Home() {
  const [theme, setTheme] = useState("light");
  const [layout, setLayout] = useState("grid");
  const [showCode, setShowCode] = useState(false);

  const embedCode = `<div id="testimonialbox-widget"></div>
<script src="https://testimonialbox.vercel.app/api/widget?id=demo&theme=${theme}&layout=${layout}"></script>`;

  const handleUpgrade = async () => {
    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error("Error creating checkout:", error);
    }
  };

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold gradient-text mb-4">
            TestimonialBox
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Beautiful, embeddable testimonial widgets for your website.
            Build trust and convert more visitors.
          </p>
        </div>

        {/* Pricing Banner */}
        <div className="glass-card rounded-2xl p-6 mb-8 text-center">
          <p className="text-gray-700 mb-3">
            <span className="font-semibold">Free tier:</span> 3 testimonials with "Powered by TestimonialBox" badge
          </p>
          <button
            onClick={handleUpgrade}
            className="bg-gradient-to-r from-amber-500 via-red-500 to-pink-500 text-white px-6 py-2 rounded-full font-medium hover:opacity-90 transition"
          >
            Upgrade to Pro - $12/month
          </button>
          <p className="text-sm text-gray-500 mt-2">
            Unlimited testimonials, no badge, custom branding
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Settings */}
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-2xl font-semibold mb-6">Customize Your Widget</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Theme
                </label>
                <select
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="gradient">Gradient</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Layout
                </label>
                <select
                  value={layout}
                  onChange={(e) => setLayout(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                >
                  <option value="grid">Grid</option>
                  <option value="carousel">Carousel</option>
                  <option value="list">List</option>
                </select>
              </div>

              <button
                onClick={() => setShowCode(!showCode)}
                className="w-full bg-gradient-to-r from-amber-500 via-red-500 to-pink-500 text-white py-3 rounded-lg font-medium hover:opacity-90 transition"
              >
                {showCode ? "Hide Embed Code" : "Get Embed Code"}
              </button>

              {showCode && (
                <div className="mt-4 bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto">
                  <pre className="text-sm whitespace-pre-wrap">{embedCode}</pre>
                  <button
                    onClick={() => navigator.clipboard.writeText(embedCode)}
                    className="mt-2 text-amber-400 hover:text-amber-300 text-sm"
                  >
                    Copy to clipboard
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Preview */}
          <div className="glass-card rounded-2xl p-6">
            <h2 className="text-2xl font-semibold mb-6">Live Preview</h2>

            <div
              className={`rounded-xl p-6 ${
                theme === "dark"
                  ? "bg-gray-900"
                  : theme === "gradient"
                  ? "bg-gradient-to-br from-amber-100 to-pink-100"
                  : "bg-gray-50"
              }`}
            >
              <div
                className={`${
                  layout === "grid"
                    ? "grid grid-cols-1 gap-4"
                    : layout === "carousel"
                    ? "flex overflow-x-auto gap-4 pb-4"
                    : "space-y-4"
                }`}
              >
                {demoTestimonials.slice(0, 3).map((testimonial) => (
                  <div
                    key={testimonial.id}
                    className={`${
                      layout === "carousel" ? "min-w-[280px]" : ""
                    } ${
                      theme === "dark"
                        ? "bg-gray-800 text-white"
                        : "bg-white"
                    } rounded-xl p-4 shadow-sm`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <p className={`font-semibold text-sm ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                          {testimonial.name}
                        </p>
                        <p className={`text-xs ${theme === "dark" ? "text-gray-400" : "text-gray-500"}`}>
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                    <div className="flex mb-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-4 h-4 text-amber-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className={`text-sm ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`}>
                      "{testimonial.content}"
                    </p>
                  </div>
                ))}
              </div>

              {/* Free tier badge */}
              <div className="mt-4 text-center">
                <a
                  href="https://testimonialbox.vercel.app"
                  className={`text-xs ${theme === "dark" ? "text-gray-500" : "text-gray-400"} hover:underline`}
                >
                  Powered by TestimonialBox
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Easy Collection</h3>
            <p className="text-gray-600">Collect testimonials via forms, email, or import from reviews</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Customizable</h3>
            <p className="text-gray-600">Match your brand with themes, layouts, and custom styles</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-pink-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2">Simple Embed</h3>
            <p className="text-gray-600">One line of code to add testimonials to any website</p>
          </div>
        </div>

        {/* How it works */}
        <div className="mt-16 glass-card rounded-2xl p-8">
          <h2 className="text-2xl font-semibold mb-6 text-center">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-amber-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="font-semibold mb-2">Add Testimonials</h3>
              <p className="text-gray-600 text-sm">Enter your customer testimonials in the dashboard</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="font-semibold mb-2">Customize Style</h3>
              <p className="text-gray-600 text-sm">Choose theme, layout, and colors to match your brand</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-pink-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="font-semibold mb-2">Embed & Go</h3>
              <p className="text-gray-600 text-sm">Copy the embed code and paste it on your website</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-500">
          <p>© 2026 TestimonialBox. All rights reserved.</p>
        </footer>
      </div>
    </main>
  );
}
