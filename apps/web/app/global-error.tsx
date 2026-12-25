'use client';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-4">
        <h2 className="text-xl font-semibold">Application Error</h2>
        <p className="text-sm text-gray-500">
          Something went wrong. Please reload the page.
        </p>
        <button
          type="button"
          onClick={reset}
          className="px-4 py-2 rounded-md bg-black text-white text-sm font-medium"
        >
          Reload
        </button>
      </body>
    </html>
  );
}
