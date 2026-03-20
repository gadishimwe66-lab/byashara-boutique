import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

const products = [
  {
    id: 'chargers',
    name: 'Fast Phone Chargers',
    price: 'RWF 6,000',
    description: 'Quick-charge adapters compatible with all major smartphone brands. Durable and efficient for everyday use.',
    emoji: '⚡',
    bg: 'bg-yellow-50',
    whatsapp: 'Muraho%2C%20ndashaka%20gusura%20Fast%20Phone%20Chargers%20zanyu',
  },
  {
    id: 'earphones',
    name: 'Noise-Cancelling Earphones',
    price: 'RWF 12,000',
    description: 'Immersive sound with active noise cancellation. Perfect for music, calls, and focused work.',
    emoji: '🎧',
    bg: 'bg-purple-50',
    whatsapp: 'Muraho%2C%20ndashaka%20gusura%20Noise-Cancelling%20Earphones%20zanyu',
  },
  {
    id: 'powerbanks',
    name: 'Portable Power Banks',
    price: 'RWF 19,000',
    description: 'High-capacity power banks to keep your devices charged on the go, day or night.',
    emoji: '🔋',
    bg: 'bg-green-50',
    whatsapp: 'Muraho%2C%20ndashaka%20gusura%20Portable%20Power%20Banks%20zanyu',
  },
  {
    id: 'cables',
    name: 'Durable USB Cables',
    price: 'RWF 4,500',
    description: 'Braided, tangle-free USB cables in multiple lengths. Compatible with USB-C, micro-USB, and Lightning.',
    emoji: '🔌',
    bg: 'bg-blue-50',
    whatsapp: 'Muraho%2C%20ndashaka%20gusura%20Durable%20USB%20Cables%20zanyu',
  },
  {
    id: 'speakers',
    name: 'Bluetooth Speakers',
    price: 'RWF 22,000',
    description: 'Portable, waterproof Bluetooth speakers with 360° sound. Great for home, office, or outdoor use.',
    emoji: '🔊',
    bg: 'bg-red-50',
    whatsapp: 'Muraho%2C%20ndashaka%20gusura%20Bluetooth%20Speakers%20zanyu',
  },
  {
    id: 'stands',
    name: 'Phone Stands',
    price: 'RWF 7,500',
    description: 'Adjustable, anti-slip phone stands for desks and bedside tables. Supports all phone sizes.',
    emoji: '📱',
    bg: 'bg-orange-50',
    whatsapp: 'Muraho%2C%20ndashaka%20gusura%20Phone%20Stands%20zanyu',
  },
]

function Home() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Header / Nav */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white font-bold text-xl shadow">
              B
            </div>
            <div>
              <div className="font-bold text-gray-900 text-lg leading-tight">BYASHARA Boutique Ltd</div>
              <div className="text-xs text-gray-500">Electronics, accessories, and trusted service</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
            <a href="#about" className="hover:text-green-600 transition-colors">About</a>
            <a href="#products" className="hover:text-green-600 transition-colors">Products</a>
            <a href="#contact" className="hover:text-green-600 transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-r from-teal-500 to-blue-600 text-white py-24 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
            Shop Fast, Pay Secure,<br />Delivered Quickly
          </h1>
          <p className="text-lg md:text-xl opacity-90 mb-8">
            Your trusted electronics &amp; mobile accessories store in Kigali, Rwanda.
          </p>
          <a
            href="#products"
            className="inline-block bg-white text-teal-700 font-bold px-8 py-3 rounded-full shadow hover:shadow-lg transition-all"
          >
            Browse Products
          </a>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-green-600 text-white py-5 px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-around gap-4 text-center">
          <div>
            <div className="text-2xl font-bold">24/7</div>
            <div className="text-sm opacity-90">Support</div>
          </div>
          <div className="hidden md:block w-px h-10 bg-white/30" />
          <div>
            <div className="text-2xl font-bold">Nationwide</div>
            <div className="text-sm opacity-90">Delivery</div>
          </div>
          <div className="hidden md:block w-px h-10 bg-white/30" />
          <div>
            <div className="text-2xl font-bold">100+</div>
            <div className="text-sm opacity-90">Happy Customers</div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">About BYASHARA Boutique Ltd</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            We are a Kigali-based electronics and mobile accessories retailer committed to bringing you quality products at fair prices.
            Whether you need a charger, earphones, or a power bank, we have you covered.
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            We offer <strong>same-day delivery within Kigali</strong> and easy ordering via <strong>WhatsApp</strong> — no complicated checkout, just message us and we handle the rest.
            Our team is available around the clock to answer questions and ensure your order arrives safely and quickly.
          </p>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className={`${product.bg} rounded-2xl overflow-hidden shadow hover:shadow-lg transition-shadow flex flex-col`}
              >
                <div className="flex items-center justify-center h-44 text-7xl bg-white/60">
                  {product.emoji}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{product.name}</h3>
                  <p className="text-green-700 font-semibold text-sm mb-3">From {product.price}</p>
                  <p className="text-gray-600 text-sm leading-relaxed flex-1">{product.description}</p>
                  <a
                    href={`https://wa.me/250780870642?text=${product.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 px-5 rounded-full text-sm transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Order on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Contact Us</h2>
          <div className="grid md:grid-cols-2 gap-10">
            {/* Info */}
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <span className="text-2xl">📍</span>
                <div>
                  <div className="font-semibold text-gray-900">Address</div>
                  <div className="text-gray-600">KN 11 Ave, Kigali, Rwanda</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">📞</span>
                <div>
                  <div className="font-semibold text-gray-900">Phone</div>
                  <a href="tel:+250780870642" className="text-green-600 hover:underline">+250 780 870 642</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">✉️</span>
                <div>
                  <div className="font-semibold text-gray-900">Email</div>
                  <a href="mailto:info@byashara.rw" className="text-green-600 hover:underline">info@byashara.rw</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-2xl">💬</span>
                <div>
                  <div className="font-semibold text-gray-900">WhatsApp</div>
                  <a
                    href="https://wa.me/250780870642"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 hover:underline"
                  >
                    Chat with us on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form
              className="bg-white rounded-2xl shadow p-6 space-y-4"
              onSubmit={(e) => e.preventDefault()}
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  rows={4}
                  placeholder="How can we help you?"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 rounded-full transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 px-4 text-center text-sm">
        <div className="mb-2 font-semibold text-white">BYASHARA Boutique Ltd</div>
        <div>© 2026 BYASHARA Boutique Ltd. All rights reserved.</div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/250780870642?text=Muraho%2C%20ndashaka%20amakuru%20ku%20bikoreshwa%20byanyu"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-xl transition-colors z-50"
        title="Chat on WhatsApp"
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  )
}
