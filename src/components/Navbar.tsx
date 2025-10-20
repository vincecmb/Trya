import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-primary-600">
          Trya
        </Link>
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
      </div>
    </nav>
  )
}

