import Image from "next/image";
import { notFound } from "next/navigation";
import { FaStar } from "react-icons/fa6";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function RecipeDetails({ params }: PageProps) {
  const { id } = await params;

  const response = await fetch(`https://dummyjson.com/recipes/${id}`);

  if (!response.ok) {
    notFound();
  }

  const recipe = await response.json();

  return (
    <main className="min-h-screen bg-orange-50 p-4 sm:p-8">
      <div className="mx-auto max-w-5xl">
        {/* Recipe Card */}
        <div className="overflow-hidden rounded-xl bg-white shadow-md">
          {/* Image */}
          <Image
            src={recipe.image}
            alt={recipe.name}
            width={800}
            height={500}
            className="h-72 w-full object-cover sm:h-96"
          />

          <div className="p-6 space-y-2">
            <h1 className="text-3xl font-bold text-gray-900">{recipe.name}</h1>

            <p className=" text-gray-700">
              {recipe.cuisine} • {recipe.difficulty}
            </p>

            {/* Rating */}
            <p className=" flex gap-2 items-center text-lg">
              <FaStar className="bg-white text-amber-400" />
              <span className="font-semibold text-gray-700">
                {recipe.rating}
              </span>
            </p>

            {/* Recipe Details */}
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg bg-orange-50 p-4">
                <p className="text-sm text-gray-500">Prep Time</p>
                <p className="mt-1 font-semibold text-gray-800">
                  {recipe.prepTimeMinutes} mins
                </p>
              </div>

              <div className="rounded-lg bg-orange-50 p-4">
                <p className="text-sm text-gray-500">Cook Time</p>
                <p className="mt-1 font-semibold text-gray-800">
                  {recipe.cookTimeMinutes} mins
                </p>
              </div>

              <div className="rounded-lg bg-orange-50 p-4">
                <p className="text-sm text-gray-500">Servings</p>
                <p className="mt-1 font-semibold text-gray-800">
                  {recipe.servings}
                </p>
              </div>
            </div>
          </div>

          {/* Ingredients */}
          <div className="border-t p-6">
            <h2 className="text-2xl font-bold text-gray-700">Ingredients</h2>

            <ul className="mt-4 space-y-2">
              {recipe.ingredients.map((item: string, index: number) => (
                <li
                  key={index}
                  className="rounded-lg bg-gray-50 p-3 text-gray-700"
                >
                  • {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div className="border-t p-6">
            <h2 className="text-2xl font-bold text-gray-700">Instructions</h2>

            <ol className="mt-4 space-y-4">
              {recipe.instructions.map((instruction: string, index: number) => (
                <li key={index} className="flex gap-3">
                  <span className="font-bold text-black">{index + 1}.</span>

                  <span className="text-gray-700">{instruction}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Tags */}
          <div className="border-t bg-gray-50 p-6">
            <h2 className="text-2xl font-bold text-gray-700">Tags</h2>

            <div className="mt-4 flex flex-wrap gap-2">
              {recipe.tags.map((tag: string, index: number) => (
                <span
                  key={index}
                  className="rounded-full bg-orange-100 px-4 py-2 text-sm text-orange-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
