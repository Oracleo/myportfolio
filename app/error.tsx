'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-black">
      <div className="text-center">
        <h1 className="text-4xl font-mono font-bold text-red-500 mb-4">
          <span className="text-green-400">&lt;</span>ERROR
          <span className="text-green-400">&gt;</span>
        </h1>
        <p className="text-gray-300 mb-6 font-mono">
          Something went wrong. Please try again.
        </p>
        <button
          onClick={reset}
          className="px-6 py-2 bg-green-400 text-black font-bold font-mono rounded hover:shadow-lg hover:shadow-green-400/50 transition-all"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
