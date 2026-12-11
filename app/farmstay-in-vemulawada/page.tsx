import type { Metadata } from "next";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { FaPhoneAlt as FaPhone, FaWhatsapp } from "react-icons/fa";

export const metadata: Metadata = {
  title: "Farmstay in Vemulawada | Best Farmhouse Stay – Moturi Farmstay",
  description:
    "Experience the best farmstay in Vemulawada at Moturi Farmstay. Enjoy nature, cattle farming, open spaces & comfortable farmhouse accommodation near Raja Rajeshwara Temple, Sircilla district.",
  keywords: [
    "farmstay in vemulawada", "farmhouse in vemulawada", "farm stay vemulawada",
    "best farmstay vemulawada", "farmhouse near temple vemulawada",
    "farmstay sircilla", "farmhouse sircilla", "vemulawada farmstay",
    "nature stay vemulawada", "farmhouse near raja rajeshwara temple",
  ],
  alternates: { canonical: "/farmstay-in-vemulawada" },
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-5xl font-bold mb-6 text-teal-800">
          Best Farmstay in Vemulawada – Moturi Farmstay
        </h1>

        <p className="text-base sm:text-lg leading-8 text-stone-700 mb-6">
          Moturi Farmstay is the best <strong>farmstay in Vemulawada</strong>, offering a one-of-a-kind <strong>farmhouse experience</strong> surrounded by greenery, cattle, and open fields. Located at Marupaka Rd, near reddy bhavan, Vemulawada, Telangana 505302 (CRXP+26 Vemulawada, Telangana), our <strong>farmhouse in Vemulawada</strong> is the ideal escape from city life while being close to the sacred <strong>Raja Rajeshwara Temple</strong>.
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-teal-700">
          The Farmstay Experience
        </h2>
        <ul className="list-disc pl-6 space-y-3 text-stone-700 text-base sm:text-lg mb-8">
          <li><strong>Authentic farmhouse living</strong> — wake up to nature, fresh air, and cattle sounds</li>
          <li>Explore our <strong>cattle farm</strong> with cows, calves, and farm animals</li>
          <li>Open grasslands perfect for <strong>photoshoots</strong> and outdoor activities</li>
          <li>Spacious <strong>two attached rooms</strong> accommodating up to 10 adults</li>
          <li><strong>Family-friendly farmhouse</strong> with living room and washroom</li>
          <li>Music and speaker facility for <strong>celebrations and get-togethers</strong></li>
        </ul>

        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-teal-700">
          What Makes Our Farmstay Unique
        </h2>
        <p className="text-base sm:text-lg leading-8 text-stone-700 mb-4">
          Most visitors to Vemulawada stay in cramped town hotels and miss out on the beautiful rural landscape that surrounds the temple town. Our <strong>farmstay in Vemulawada</strong> changes that. Set on open farmland, guests can walk through lush grasslands, interact with cattle, and experience the authentic village atmosphere of Telangana.
        </p>
        <p className="text-base sm:text-lg leading-8 text-stone-700 mb-6">
          Children especially love the <strong>farm experience</strong> — watching calves, running on open grass, and breathing fresh countryside air. For adults, it is a much-needed break from the hustle of city life. Many families visit our <strong>farmhouse in Vemulawada</strong> not just for the temple but specifically for the farmstay experience itself.
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-teal-700">
          Activities at the Farmstay
        </h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-amber-50 p-5 rounded-xl border border-amber-100">
            <h3 className="font-bold text-teal-800 mb-2">🐄 Cattle Farm Visit</h3>
            <p className="text-stone-600 text-sm">Interact with cows and calves on our farm. Children love feeding and watching the animals up close.</p>
          </div>
          <div className="bg-amber-50 p-5 rounded-xl border border-amber-100">
            <h3 className="font-bold text-teal-800 mb-2">📸 Nature Photography</h3>
            <p className="text-stone-600 text-sm">Capture stunning photos in our grasslands, near the water body, and with the beautiful farmland backdrop.</p>
          </div>
          <div className="bg-amber-50 p-5 rounded-xl border border-amber-100">
            <h3 className="font-bold text-teal-800 mb-2">🌅 Sunset Walks</h3>
            <p className="text-stone-600 text-sm">Take a peaceful evening walk through the open fields and enjoy beautiful Telangana sunsets.</p>
          </div>
          <div className="bg-amber-50 p-5 rounded-xl border border-amber-100">
            <h3 className="font-bold text-teal-800 mb-2">🎶 Music & Celebrations</h3>
            <p className="text-stone-600 text-sm">Celebrate birthdays, anniversaries, and festivals with our speaker and music facility in the open farmland.</p>
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-teal-700">
          Farmhouse Near Raja Rajeshwara Temple
        </h2>
        <p className="text-base sm:text-lg leading-8 text-stone-700 mb-6">
          Unlike a typical hotel, our <strong>farmstay in Vemulawada</strong> offers a unique nature retreat just 6 km from <strong>Sri Raja Rajeshwara Swamy Temple</strong>. Combine your spiritual visit with a peaceful <strong>farmhouse stay</strong> — enjoy temple darshan during the day and relax amidst nature in the evening. The temple is a short 15-minute drive from our property.
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-teal-700">
          Farmstay in Sircilla District
        </h2>
        <p className="text-base sm:text-lg leading-8 text-stone-700 mb-6">
          Our <strong>farmhouse in Vemulawada</strong> is one of the few <strong>farmstay options in Rajanna Sircilla</strong> district. Visitors from Sircilla, Karimnagar, Hyderabad, and across Telangana choose Moturi Farmstay for its unique combination of nature, comfort, and temple proximity. Experience the real village life at our <strong>farmstay near Sircilla</strong>.
        </p>

        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-teal-700">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4 mb-8">
          <div className="bg-stone-50 p-5 rounded-xl">
            <h3 className="font-bold text-teal-800 mb-2">Is the farmstay safe for children?</h3>
            <p className="text-stone-600">Absolutely. Our farmstay is family-friendly with open spaces for children to play safely. The cattle area is fenced and supervised.</p>
          </div>
          <div className="bg-stone-50 p-5 rounded-xl">
            <h3 className="font-bold text-teal-800 mb-2">Can we do a pre-wedding photoshoot here?</h3>
            <p className="text-stone-600">Yes, our grasslands, water body, and farmland make excellent backdrops for pre-wedding and family photoshoots.</p>
          </div>
          <div className="bg-stone-50 p-5 rounded-xl">
            <h3 className="font-bold text-teal-800 mb-2">How far is it from Hyderabad?</h3>
            <p className="text-stone-600">Moturi Farmstay is approximately 180 km from Hyderabad, about 3.5 hours by car via NH-163.</p>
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
