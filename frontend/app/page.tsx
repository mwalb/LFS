import Link from "next/link"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">

      {/* HERO SECTION */}
      <section className="bg-blue-600 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">

          <h1 className="text-4xl sm:text-5xl font-bold">
            Find Your Dream Home Easily 🏠
          </h1>

          <p className="mt-4 text-lg text-blue-100">
            Buy, rent, and explore properties across Tanzania
          </p>

          <div className="mt-8 flex justify-center gap-4">

            <Link
              href="/properties"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold"
            >
              Browse Properties
            </Link>

            <Link
              href="/login"
              className="border border-white px-6 py-3 rounded-lg"
            >
              Login
            </Link>

          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

          <div className="p-6 shadow rounded-xl">
            <h3 className="font-bold text-xl">Verified Listings</h3>
            <p className="text-gray-600 mt-2">
              All properties are checked and trusted.
            </p>
          </div>

          <div className="p-6 shadow rounded-xl">
            <h3 className="font-bold text-xl">Easy Search</h3>
            <p className="text-gray-600 mt-2">
              Find houses by location and price.
            </p>
          </div>

          <div className="p-6 shadow rounded-xl">
            <h3 className="font-bold text-xl">Direct Contact</h3>
            <p className="text-gray-600 mt-2">
              Talk directly with property owners.
            </p>
          </div>

        </div>
      </section>

      {/* FEATURED CTA */}
      <section className="bg-gray-100 py-16 text-center">
        <h2 className="text-3xl font-bold">
          Start exploring properties now
        </h2>

        <Link
          href="/properties"
          className="inline-block mt-6 bg-blue-600 text-white px-8 py-3 rounded-lg"
        >
          View Listings
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white text-center py-6">
        <p>© 2026 Real Estate Platform. All rights reserved.</p>
      </footer>

    </main>
  )
}