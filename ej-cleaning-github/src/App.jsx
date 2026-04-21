export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <header className="sticky top-0 z-50 border-b bg-white">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900">EJ Cleaning Solutions</h1>
            <p className="text-xs text-slate-500">Domestic • Commercial • Specialist</p>
          </div>
          <a href="#contact" className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-700">
            Get Free Quote
          </a>
        </div>
      </header>

      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 leading-tight">
              Trusted Cleaning Services Across Essex
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Professional domestic, commercial and specialist cleaning with a focus on reliability, discretion, and high standards.
            </p>

            <div className="mt-6 flex gap-4 flex-wrap">
              <a href="#contact" className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700">
                Get a Free Quote
              </a>
              <a href="tel:+440000000000" className="border px-6 py-3 rounded-full font-semibold">
                Call Now
              </a>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div>✔ Fully insured</div>
              <div>✔ DBS checked</div>
              <div>✔ CPD trained</div>
              <div>✔ Eco-conscious</div>
            </div>
          </div>

          <div className="bg-white shadow-xl rounded-2xl p-6 border">
            <h3 className="font-semibold text-lg">Request a Quote</h3>
            <p className="text-sm text-slate-500">Fast response</p>

            <form className="mt-4 space-y-3">
              <input placeholder="Name" className="w-full border rounded-lg px-3 py-2" />
              <input placeholder="Phone / Email" className="w-full border rounded-lg px-3 py-2" />
              <select className="w-full border rounded-lg px-3 py-2">
                <option>Domestic Cleaning</option>
                <option>Commercial Cleaning</option>
                <option>End of Tenancy</option>
                <option>Specialist Cleaning</option>
              </select>
              <textarea placeholder="Details" className="w-full border rounded-lg px-3 py-2 min-h-28" />
              <button type="button" className="w-full bg-black text-white py-3 rounded-full">
                Get Quote
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold">Our Services</h2>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-semibold text-lg">Domestic Cleaning</h3>
              <p className="text-sm mt-2">Regular cleaning, deep cleans, end of tenancy.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-semibold text-lg">Commercial Cleaning</h3>
              <p className="text-sm mt-2">Offices, shops, shared spaces and facilities.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-semibold text-lg">Specialist Cleaning</h3>
              <p className="text-sm mt-2">Biohazard, trauma, and sensitive environments.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 text-center bg-blue-600 text-white">
        <h2 className="text-3xl font-bold">Need a reliable cleaning service?</h2>
        <p className="mt-2">Get your free quote today</p>
        <a href="#contact" className="mt-6 inline-block bg-white text-blue-600 px-6 py-3 rounded-full font-semibold">
          Get Quote
        </a>
      </section>

      <section id="contact" className="py-16 px-6 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold">Contact</h2>
        <p className="mt-2 text-slate-600">Serving Essex, Hertfordshire, Cambridgeshire & London</p>
      </section>
    </div>
  )
}
