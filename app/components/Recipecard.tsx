import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa";

type RecipeCardProps = {
  name: string;
  cuisine: string;
  difficulty: string;
  image: string;
  id: number;
  rating: number;
};

export default function RecipeCard({
  id,
  name,
  cuisine,
  difficulty,
  image,
  rating,
}: RecipeCardProps) {
  return (
    <div className="w-72 overflow-hidden rounded-xl border border-gray-200 shadow-md">
      <Image
        src={image}
        alt={name}
        height={200}
        width={400}
        className="h-48 w-full object-cover"
      />

      <div className="p-4 space-y-1">
        <h2 className="text-xl font-semibold text-gray-800">{name}</h2>

        <p className="mt-2 text-gray-600">Cuisine: {cuisine}</p>

        <p className="text-gray-600">Difficulty: {difficulty}</p>
        <p className="flex gap-2 items-center ">
          <FaStar className="bg-white text-amber-400" />
          <span className="font-semibold text-gray-700">{rating}</span>
        </p>

        <Link
          href={`/recipes/${id}`}
          className="mt-4 inline-block rounded-lg bg-orange-500 px-4 py-2 text-white hover:bg-orange-600"
        >
          View Recipe
        </Link>
      </div>
    </div>
  );
}
