import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <nav className="container mx-auto px-4 py-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-primary-600">Trya</h1>
        <div className="space-x-4">
          <Link 
            href="/login" 
            className="text-gray-700 hover:text-primary-600 transition"
          >
            Login
          </Link>
          <Link 
            href="/signup" 
            className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-5xl font-bold mb-6 text-gray-900">
          Supercharge Your Browser
        </h2>
        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          Unlock powerful features with Trya premium Chrome extension. 
          Boost your productivity and take control of your browsing experience.
        </p>

        <div className="flex gap-4 justify-center">
          <Link 
            href="/signup" 
            className="bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition shadow-lg"
          >
            Get Started
          </Link>
          <Link 
            href="#features" 
            className="bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-50 transition shadow-lg border border-primary-200"
          >
            Learn More
          </Link>
        </div>

        <section id="features" className="mt-24 grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-md">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-semibold mb-3">Secure Authentication</h3>
            <p className="text-gray-600">
              Enterprise-grade security with JWT tokens and encrypted data
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-3">Lightning Fast</h3>
            <p className="text-gray-600">
              Optimized performance for seamless browsing experience
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md">
            <div className="text-4xl mb-4">💎</div>
            <h3 className="text-xl font-semibold mb-3">Premium Features</h3>
            <p className="text-gray-600">
              Access exclusive features with flexible subscription plans
            </p>
          </div>
        </section>

        <section className="mt-24 bg-primary-50 rounded-2xl p-12">
          <h3 className="text-3xl font-bold mb-6">Ready to get started?</h3>
          <p className="text-lg text-gray-700 mb-8">
            Join thousands of users who are already using Trya
          </p>
          <Link 
            href="/signup" 
            className="inline-block bg-primary-600 text-white px-10 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition shadow-lg"
          >
            Start Free Trial
          </Link>
        </section>
      </main>

      <footer className="container mx-auto px-4 py-8 mt-20 text-center text-gray-600 border-t">
        <p>&copy; 2025 Trya. All rights reserved.</p>
      </footer>
    </div>
  )
}

