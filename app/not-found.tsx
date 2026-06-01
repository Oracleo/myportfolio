import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-black">
      <div className="text-center">
        <h1 className="text-6xl font-mono font-bold text-green-400 mb-4">404</h1>
        <p className="text-xl text-gray-300 mb-6 font-mono">
          <span className="text-cyan-400">&gt;</span> Page not found
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-2 bg-gradient-to-r from-green-400 to-cyan-400 text-black font-bold font-mono rounded hover:shadow-lg hover:shadow-green-400/50 transition-all"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
