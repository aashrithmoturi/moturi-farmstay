import type { Metadata } from "next";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { FaPhoneAlt as FaPhone, FaWhatsapp } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Best Hotel in Vemulawada | Moturi Farmstay – Affordable Rooms & Stay",
  description:
    "Looking for the best hotel in Vemulawada? Moturi Farmstay offers affordable rooms, family-friendly accommodation near Raja Rajeshwara Temple. Book your stay in Vemulawada, Sircilla today.",
  keywords: [
    "hotel in vemulawada", "best hotel in vemulawada", "vemulawada hotel",
    "cheap hotel vemulawada", "hotel near temple vemulawada", "sircilla hotel",
    "hotel in sircilla", "rajanna sircilla hotel", "vemulawada accommodation",
  ],
  alternates: { canonical: "/hotel-in-vemulawada" },
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-5xl font-bold mb-6 text-teal-800">
          Best Hotel in Vemulawada – Moturi Farmstay
        </h1>

        <p className="text-base sm:text-lg leading-8 text-stone-700 mb-6">
          Moturi Farmstay is one of the <strong>best hotels in Vemulawada</strong>, offering a unique blend of comfort, nature, and affordability. Located at Marupaka Rd, near reddy bhavan, Vemulawada, Telangana 505302 (CRXP+26 Vemulawada, Telangana), our <strong>hotel in Vemulawada</strong> is the perfect choice for families, temple visitors, and groups looking for a peaceful stay in the <strong>Rajanna Sircilla</strong> district.
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-teal-700">
          Why Choose Our Hotel in Vemulawada?
        </h2>
        <ul className="list-disc pl-6 space-y-3 text-stone-700 text-base sm:text-lg mb-8">
          <li><strong>Affordable hotel rooms</strong> with spacious two attached rooms layout</li>
          <li>Accommodates up to <strong>10 adults</strong> comfortably</li>
          <li>Just <strong>6 km from Sri Raja Rajeshwara Swamy Temple</strong></li>
          <li>Surrounded by greenery, cattle farm, and open spaces</li>
          <li>Perfect for <strong>Bonalu celebrations</strong>, family gatherings, and photoshoots</li>
          <li>Easy access from <strong>Sircilla</strong> and nearby towns</li>
        </ul>

        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-teal-700">
          Hotel Amenities & Facilities
        </h2>
        <p className="text-base sm:text-lg leading-8 text-stone-700 mb-4">
          Our <strong>hotel in Vemulawada</strong> goes beyond what a typical town hotel offers. The property features two attached rooms, a spacious living area, and a clean washroom to ensure a comfortable and hygienic stay throughout.
        </p>
        <p className="text-base sm:text-lg leading-8 text-stone-700 mb-6">
          Unlike most <strong>hotels in Vemulawada</strong> that are cramped and noisy, Moturi Farmstay is set on open farmland with fresh air and natural surroundings. Guests enjoy free parking, a music and speaker facility for celebrations, and the freedom to explore the cattle farm and grasslands at their leisure.
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-teal-700">
          Hotel Near Raja Rajeshwara Temple, Vemulawada
        </h2>
        <p className="text-base sm:text-lg leading-8 text-stone-700 mb-6">
          Our <strong>hotel near Raja Rajeshwara Temple</strong> in Vemulawada provides the most convenient stay for devotees. Whether you are visiting during <strong>Bonalu season</strong> or for a weekend temple trip, Moturi Farmstay is the ideal <strong>hotel in Vemulawada</strong> that combines spiritual proximity with a natural farmhouse experience. The temple is easily reachable within 15 minutes by auto or car.
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-teal-700">
          How to Reach Our Hotel
        </h2>
        <p className="text-base sm:text-lg leading-8 text-stone-700 mb-6">
          Moturi Farmstay is located at Marupaka Rd, near reddy bhavan, Vemulawada, Telangana 505302. Map code: CRXP+26 Vemulawada, Telangana. The property is well-connected by road from all major cities. From <strong>Hyderabad</strong>, it is approximately 180 km (3.5 hours by car). From <strong>Karimnagar</strong>, it is about 50 km, and from <strong>Sircilla town</strong>, just 15 km. Regular bus services and shared autos are available from Vemulawada bus stand to our location.
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-teal-700">
          Hotel in Sircilla District
        </h2>
        <p className="text-base sm:text-lg leading-8 text-stone-700 mb-6">
          Serving as the top <strong>hotel in Sircilla</strong> district, Moturi Farmstay is easily reachable from Sircilla town, Karimnagar, and Hyderabad. Whether you search for a <strong>hotel in Vemulawada</strong> or a <strong>hotel in Sircilla</strong>, our farmstay delivers the best value with nature, comfort, and temple proximity.
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-teal-700">
          Ideal For
        </h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-amber-50 p-5 rounded-xl border border-amber-100">
            <h3 className="font-bold text-teal-800 mb-2">🛕 Temple Visitors</h3>
            <p className="text-stone-600 text-sm">Devotees visiting Sri Raja Rajeshwara Swamy Temple, Nampally Narasimha Swamy Temple, and Agraharam Temple.</p>
          </div>
          <div className="bg-amber-50 p-5 rounded-xl border border-amber-100">
            <h3 className="font-bold text-teal-800 mb-2">👨‍👩‍👧‍👦 Family Gatherings</h3>
            <p className="text-stone-600 text-sm">Large families and groups looking for a spacious stay with open spaces and room for children.</p>
          </div>
          <div className="bg-amber-50 p-5 rounded-xl border border-amber-100">
            <h3 className="font-bold text-teal-800 mb-2">🎉 Celebrations</h3>
            <p className="text-stone-600 text-sm">Bonalu celebrations, birthday parties, anniversary trips, and friends get-togethers with music facility.</p>
          </div>
          <div className="bg-amber-50 p-5 rounded-xl border border-amber-100">
            <h3 className="font-bold text-teal-800 mb-2">📸 Photoshoots</h3>
            <p className="text-stone-600 text-sm">Pre-wedding shoots, family portraits, and nature photography with beautiful farmland backdrops.</p>
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-teal-700">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4 mb-8">
          <div className="bg-stone-50 p-5 rounded-xl">
            <h3 className="font-bold text-teal-800 mb-2">What is the check-in and check-out time?</h3>
            <p className="text-stone-600">Check-in is at 11:00 AM and check-out is at 10:00 AM.</p>
          </div>
          <div className="bg-stone-50 p-5 rounded-xl">
            <h3 className="font-bold text-teal-800 mb-2">How far is the hotel from Raja Rajeshwara Temple?</h3>
            <p className="text-stone-600">Our hotel is approximately 6 km from Sri Raja Rajeshwara Swamy Temple, about 15 minutes by auto or car.</p>
          </div>
          <div className="bg-stone-50 p-5 rounded-xl">
            <h3 className="font-bold text-teal-800 mb-2">Is parking available at the hotel?</h3>
            <p className="text-stone-600">Yes, free parking is available for cars and two-wheelers within the farmstay premises.</p>
          </div>
          <div className="bg-stone-50 p-5 rounded-xl">
            <h3 className="font-bold text-teal-800 mb-2">How do I book a room?</h3>
            <p className="text-stone-600">You can book by calling us at 9505834657 or messaging us on WhatsApp. We confirm availability instantly.</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <a href="tel:+919505834657" className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition"><FaPhone className="mr-2 inline align-[-0.125em]" />Call Now</a>
          <a href="https://wa.me/919505834657" target="_blank" rel="noopener noreferrer" className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition"><FaWhatsapp className="mr-2 inline align-[-0.125em]" />WhatsApp</a>
          <a href="/" className="bg-teal-700 hover:bg-teal-800 text-white px-6 py-3 rounded-lg font-semibold transition">🏠 Home</a>
        </div>
      </main>
      <Footer />
    </>
  );
}