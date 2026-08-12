import RecipeCard from "./components/Recipecard";

type Recipe = {
  id: number;
  name: string;
  cuisine: string;
  difficulty: string;
  image: string;
  rating: number;
};

export default async function Home() {
  const response = await fetch("https://dummyjson.com/recipes");
  const data = await response.json();

  const recipes: Recipe[] = data.recipes;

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

        {/* Recipe Cards */}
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
      </div>
    </main>
  );
}
