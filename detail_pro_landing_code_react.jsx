import React from "react";
import { motion } from "framer-motion";

export default function DetailProLanding() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
      {/* Header */}
      <header className="bg-black text-white">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Logo placeholder - replace with actual SVG or image */}
            <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center">
              <span className="text-black font-bold">DP</span>
            </div>
            <h1 className="text-xl font-semibold tracking-tight">DetailPro</h1>
          </div>

          <nav className="hidden md:flex items-center space-x-6 text-sm">
            <a href="#services" className="hover:underline">Services</a>
            <a href="#pricing" className="hover:underline">Pricing</a>
            <a href="#gallery" className="hover:underline">Gallery</a>
            <a href="#contact" className="hover:underline">Contact</a>
            <button className="ml-4 px-4 py-2 rounded-md border border-white/20">Book Now</button>
          </nav>

          <button className="md:hidden p-2 rounded bg-white/10">Menu</button>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-extrabold leading-tight"
          >
            Professional mobile car detailing — spotless, fast, reliable.
          </motion.h2>

          <p className="mt-6 text-gray-600 max-w-xl">
            We bring showroom shine to your driveway. Affordable packages, eco-friendly products, and flexible scheduling — perfect for busy students and working professionals.
          </p>

          <div className="mt-8 flex gap-4">
            <a href="#contact" className="inline-block bg-black text-white px-6 py-3 rounded-md font-semibold">Get a Quote</a>
            <a href="#services" className="inline-block border border-gray-300 px-6 py-3 rounded-md">See Services</a>
          </div>

          <div className="mt-8 text-sm text-gray-500">
            <strong>Pro tip:</strong> Book a recurring monthly plan and save 15%.
          </div>
        </div>

        <div className="flex-1">
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80"
              alt="Car detail preview"
              className="w-full h-72 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-2xl font-bold">Services</h3>
          <p className="mt-2 text-gray-600">From quick washes to full interior restoration — choose what fits your schedule and budget.</p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Express Wash",
                desc: "Exterior wash, quick vacuum, windows. 30-45 minutes.",
                price: "$29"
              },
              {
                title: "Deluxe Detail",
                desc: "Exterior + deep interior clean, carpet shampoo, trim restore.",
                price: "$129"
              },
              {
                title: "Paint Correction",
                desc: "Single-stage polish to remove swirl marks and light scratches.",
                price: "From $249"
              }
            ].map((s) => (
              <article key={s.title} className="p-6 border rounded-xl">
                <h4 className="font-semibold text-lg">{s.title}</h4>
                <p className="mt-2 text-gray-600">{s.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <div className="text-xl font-bold">{s.price}</div>
                  <a href="#contact" className="text-sm underline">Book</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-2xl font-bold">Gallery</h3>
          <p className="mt-2 text-gray-600">Before & after shots from recent jobs.</p>

          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-lg overflow-hidden shadow-sm">
                <img
                  src={`https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=60&sig=${i}`}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-40 object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-2xl font-bold">Pricing Plans</h3>
          <p className="mt-2 text-gray-600">Simple, transparent pricing for every need.</p>

          <div className="mt-6 flex flex-col md:flex-row gap-6">
            <div className="flex-1 p-6 border rounded-lg">
              <div className="text-sm font-semibold">Basic</div>
              <div className="text-3xl font-bold mt-2">$29</div>
              <p className="mt-3 text-gray-600">Exterior wash & interior vacuum. Quick and affordable.</p>
              <ul className="mt-4 text-gray-600 space-y-2">
                <li>Exterior wash</li>
                <li>Quick interior vacuum</li>
                <li>Window clean</li>
              </ul>
              <div className="mt-6">
                <a href="#contact" className="inline-block bg-black text-white px-5 py-2 rounded">Select</a>
              </div>
            </div>

            <div className="flex-1 p-6 border-2 border-black rounded-lg shadow-md">
              <div className="text-sm font-semibold">Most Popular</div>
              <div className="text-3xl font-bold mt-2">$129</div>
              <p className="mt-3 text-gray-600">Complete interior & exterior detail. Great for maintenance.</p>
              <ul className="mt-4 text-gray-600 space-y-2">
                <li>Deep interior clean</li>
                <li>Shampoo carpets</li>
                <li>Wax & trim restore</li>
              </ul>
              <div className="mt-6">
                <a href="#contact" className="inline-block bg-black text-white px-5 py-2 rounded">Select</a>
              </div>
            </div>

            <div className="flex-1 p-6 border rounded-lg">
              <div className="text-sm font-semibold">Premium</div>
              <div className="text-3xl font-bold mt-2">$249</div>
              <p className="mt-3 text-gray-600">Advanced correction & protection for serious results.</p>
              <ul className="mt-4 text-gray-600 space-y-2">
                <li>Paint correction</li>
                <li>Ceramic coating option</li>
                <li>Engine bay detail</li>
              </ul>
              <div className="mt-6">
                <a href="#contact" className="inline-block bg-black text-white px-5 py-2 rounded">Select</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-12">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-2xl font-bold">Contact & Book</h3>
          <p className="mt-2 text-gray-600">Send a quick message or request a quote — we'll get back within 24 hours.</p>

          <form className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <input className="p-3 border rounded" placeholder="Full name" />
            <input className="p-3 border rounded" placeholder="Phone or email" />
            <input className="p-3 border rounded md:col-span-2" placeholder="Vehicle make & model" />
            <textarea className="p-3 border rounded md:col-span-2" placeholder="Tell us about what you need" rows={4} />

            <div className="md:col-span-2 flex items-center justify-between">
              <div className="text-sm text-gray-600">Prefer a time? Add it in the message.</div>
              <button type="submit" className="bg-black text-white px-5 py-3 rounded">Send Message</button>
            </div>
          </form>

          <div className="mt-6 text-sm text-gray-500">
            Note: This demo contact form is client-side only. To accept bookings, connect it to a backend or a service like Formspree / Hubspot / Google Forms.
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8 mt-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
          <div>
            <div className="font-semibold">DetailPro</div>
            <div className="text-sm text-gray-300">Mobile detailing • Eco products • Satisfaction guaranteed</div>
          </div>

          <div className="mt-4 md:mt-0 text-sm text-gray-300">© {new Date().getFullYear()} DetailPro. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}
