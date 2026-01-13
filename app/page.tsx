import { Coffee, MapPin, Clock, CreditCard, Users, Utensils, ShoppingBag, Truck, Star, Car } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import MenuSection from "./components/MenuSection";
import Navbar from "./components/Navbar";
import GallerySection from "./components/GallerySection";

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <header id="home" className="relative bg-stone-900 text-white py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/Home%20BG.png')] bg-cover bg-center opacity-40"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            The Perfect Spot for <br />
            <span className="text-amber-400">Coffee & Conversations</span>
          </h1>
          <p className="text-lg md:text-xl text-stone-200 mb-8 max-w-2xl mx-auto">
            Experience the cozy, trendy atmosphere at Urban Theka Cafe. Great coffee, delicious desserts, and a vibe that keeps you coming back.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#location" className="bg-amber-500 text-stone-900 px-8 py-3 rounded-full font-bold hover:bg-amber-400 transition flex items-center justify-center gap-2">
              <MapPin className="w-5 h-5" /> Visit Us
            </a>
            <a href="#menu" className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-3 rounded-full font-bold hover:bg-white/20 transition">
              View Menu
            </a>
          </div>
        </div>
      </header>

      {/* Highlights */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-100 hover:shadow-lg transition text-center">
              <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-amber-900">
                <Coffee className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Great Coffee</h3>
              <p className="text-stone-600">Expertly brewed coffee to kickstart your day or keep the conversation going.</p>
            </div>
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-100 hover:shadow-lg transition text-center">
              <div className="bg-rose-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-rose-900">
                <Utensils className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Great Dessert</h3>
              <p className="text-stone-600">Indulge in our selection of sweet treats, perfect for any time of day.</p>
            </div>
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-100 hover:shadow-lg transition text-center">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-900">
                <Coffee className="w-8 h-8" /> {/* Using Coffee icon for tea as well for now */}
              </div>
              <h3 className="text-xl font-bold mb-2">Great Tea Selection</h3>
              <p className="text-stone-600">A wide variety of teas for those who prefer a soothing cup.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About / Info */}
      <section id="about" className="py-16 bg-stone-50">
        <div className="container mx-auto px-4 flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold mb-6 text-stone-900">A Trendy Hangout in Kishanganj</h2>
            <p className="text-stone-600 mb-6 text-lg leading-relaxed">
              Located in the heart of the city, Urban Theka Cafe is the go-to spot for university students, groups, and solo diners alike. Whether you&apos;re here for a quick bite or a long study session, our casual and cozy atmosphere makes everyone feel at home.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-6 h-6 text-amber-700 shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-stone-900">Location</h4>
                  <p className="text-stone-600">Shop No. 2, Jalan Complex, near SBI Gandhi Chowk, Kishanganj, Bihar 855107</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-6 h-6 text-amber-700 shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-stone-900">Hours</h4>
                  <p className="text-stone-600">Opens 12:00 PM Daily</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="w-6 h-6 text-amber-700 shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-stone-900">Atmosphere</h4>
                  <p className="text-stone-600">Casual, Cozy, Trendy • Good for Kids & Groups</p>
                </div>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 relative h-96 w-full rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/images/Gallery/1.png"
              alt="Urban Theka interior"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Services & Offerings */}
      <section id="services" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Services & Offerings</h2>
            <p className="text-stone-600">Everything you need for a perfect dining experience.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <div className="flex flex-col items-center p-6 bg-stone-50 rounded-xl">
              <ShoppingBag className="w-10 h-10 text-amber-600 mb-3" />
              <span className="font-semibold">Takeaway</span>
            </div>
            <div className="flex flex-col items-center p-6 bg-stone-50 rounded-xl">
              <Truck className="w-10 h-10 text-amber-600 mb-3" />
              <span className="font-semibold">Delivery</span>
            </div>
            <div className="flex flex-col items-center p-6 bg-stone-50 rounded-xl">
              <Utensils className="w-10 h-10 text-amber-600 mb-3" />
              <span className="font-semibold">Dine-in</span>
            </div>
            <div className="flex flex-col items-center p-6 bg-stone-50 rounded-xl">
              <Car className="w-10 h-10 text-amber-600 mb-3" />
              <span className="font-semibold">Kerbside Pickup</span>
            </div>
          </div>

          <div className="bg-amber-900 rounded-3xl p-8 md:p-12 text-white">
             <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                <div>
                  <h3 className="text-2xl font-bold mb-2">What&apos;s on the Menu?</h3>
                  <p className="text-amber-200 mb-6">Delicious options starting from just ₹1–200 per person.</p>
                  <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-amber-100">
                    <li className="flex items-center gap-2"><div className="w-2 h-2 bg-amber-500 rounded-full"></div> Coffee & Tea</li>
                    <li className="flex items-center gap-2"><div className="w-2 h-2 bg-amber-500 rounded-full"></div> Quick Bites</li>
                    <li className="flex items-center gap-2"><div className="w-2 h-2 bg-amber-500 rounded-full"></div> Small Plates</li>
                    <li className="flex items-center gap-2"><div className="w-2 h-2 bg-amber-500 rounded-full"></div> Desserts</li>
                  </ul>
                </div>
                <button className="bg-white text-amber-900 px-8 py-3 rounded-full font-bold hover:bg-amber-50 transition whitespace-nowrap">
                  View Full Menu
                </button>
             </div>
          </div>
        </div>
      </section>

      {/* Full Menu Section */}
      <MenuSection />

      {/* Gallery Section */}
      <GallerySection />

      {/* Customer Reviews Section */}
      <section id="reviews" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-stone-900">Customer Reviews</h2>
            <p className="text-stone-600">What our guests are saying about us.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Rahul Kumar", review: "Best coffee in Kishanganj! The vibe is unmatched.", rating: 5 },
              { name: "Priya Singh", review: "Loved the pasta and the cozy seating. Perfect for hanging out with friends.", rating: 5 },
              { name: "Amit Roy", review: "Great service and delicious desserts. Highly recommended!", rating: 4 },
            ].map((review, index) => (
              <div key={index} className="bg-stone-50 p-8 rounded-2xl border border-stone-100 hover:shadow-lg transition">
                <div className="flex gap-1 mb-4 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < review.rating ? "fill-current" : "text-stone-300"}`} />
                  ))}
                </div>
                <p className="text-stone-700 mb-6 italic">&ldquo;{review.review}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-200 flex items-center justify-center text-amber-900 font-bold">
                    {review.name[0]}
                  </div>
                  <span className="font-semibold text-stone-900">{review.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-stone-900 text-stone-400 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-white text-xl font-bold mb-4">Urban Theka.</h3>
              <p className="mb-4">
                Shop No. 2, Jalan Complex, <br/>
                near SBI Gandhi Chowk, <br/>
                Kishanganj, Bihar 855107
              </p>
              <div className="flex gap-2 text-white">
                 <CreditCard className="w-5 h-5" />
                 <span className="text-sm">Cards & NFC Accepted</span>
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link href="#" className="hover:text-amber-500 transition">Home</Link></li>
                <li><Link href="#about" className="hover:text-amber-500 transition">About</Link></li>
                <li><Link href="#menu" className="hover:text-amber-500 transition">Menu</Link></li>
                <li><Link href="#contact" className="hover:text-amber-500 transition">Contact</Link></li>
              </ul>
            </div>
            <div>
               <h4 className="text-white font-bold mb-4">Open Hours</h4>
               <p>Tuesday - Sunday: 12:00 PM - 10:00 PM</p>
               <p className="text-sm mt-2 text-stone-500">(Hours may vary)</p>
            </div>
          </div>
          <div className="border-t border-stone-800 pt-8 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} Urban Theka Cafe. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
