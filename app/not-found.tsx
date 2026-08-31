import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-orange-50 px-4 text-center">
      <h1 className="text-4xl font-bold text-gray-900">Recipe Not Found</h1>
      <p className="text-gray-600">
        The recipe you&apos;re looking for doesn&apos;t exist or may have been
        removed.
      </p>
      <Link
        href="/"
        className="rounded-lg bg-orange-500 px-4 py-2 text-white hover:bg-orange-600"
      >
        Back to Recipes
      </Link>
    </main>
  );
}
