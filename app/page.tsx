import Link from "next/link";
import RecipeCard from "./components/Recipecard";

type Recipe = {
  id: number;
  name: string;
  cuisine: string;
  difficulty: string;
  image: string;
  rating: number;
};

type PageProps = {
  searchParams: Promise<{
    page?: string;
    q?: string;
  }>;
};

export default async function Home({ searchParams }: PageProps) {
  const { page, q } = await searchParams;

  const currentPage = Number(page) || 1;
  const query = q?.trim() || "";

  const limit = 10;
  const skip = (currentPage - 1) * limit;

  const endpoint = query
    ? `https://dummyjson.com/recipes/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`
    : `https://dummyjson.com/recipes?limit=${limit}&skip=${skip}`;

  const response = await fetch(endpoint);
  const data = await response.json();

  const recipes: Recipe[] = data.recipes;
  const totalRecipes = data.total;
  const totalPages = Math.ceil(totalRecipes / limit);

  return (
    <main className="min-h-screen bg-orange-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
            Discover delicious food
          </p>

          <h1 className="mt-2 text-4xl font-bold text-gray-900 sm:text-5xl">
            Recipe App
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Discover delicious recipes from around the world and find something
            new to cook today.
          </p>
        </div>

        {/* Search */}
        <form
          action="/"
          method="GET"
          className="mx-auto mb-10 flex max-w-md gap-2"
        >
          <input
            type="text"
            name="q"
            defaultValue={query}
            placeholder="Search recipes..."
            className="w-full rounded-lg border placeholder:text-gray-400 text-black border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <button
            type="submit"
            className="rounded-lg bg-orange-500 px-4 py-2 text-white hover:bg-orange-600"
          >
            Search
          </button>
        </form>

        {/* Recipe Cards */}
        {recipes.length === 0 ? (
          <p className="text-center text-gray-600">
            No recipes found{query ? ` for "${query}"` : ""}.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                id={recipe.id}
                name={recipe.name}
                cuisine={recipe.cuisine}
                difficulty={recipe.difficulty}
                image={recipe.image}
                rating={recipe.rating}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="mt-10 flex items-center justify-center gap-4">
          {currentPage > 1 && (
            <Link
              href={`/?page=${currentPage - 1}${query ? `&q=${encodeURIComponent(query)}` : ""}`}
              className="text-black font-normal text-xs hover:bg-gray-300 px-3 py-1 rounded-sm"
            >
              Previous
            </Link>
          )}

          <span className="font-semibold  text-xs  text-gray-700">
            Page {currentPage} of {totalPages}
          </span>

          {currentPage < totalPages && (
            <Link
              href={`/?page=${currentPage + 1}${query ? `&q=${encodeURIComponent(query)}` : ""}`}
              className="text-black font-normal text-xs hover:bg-gray-300 px-3 py-1 rounded-sm "
            >
              Next
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}
