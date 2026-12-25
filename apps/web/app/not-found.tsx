import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center space-y-4">
      <h1 className="text-3xl font-bold">404</h1>
      <p className="text-sm text-muted-foreground">
        The page you are looking for could not be found.
      </p>
      <Link
        href="/"
        className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium"
      >
        Back to home
      </Link>
    </div>
  );
}
