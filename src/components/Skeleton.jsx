/**
 * Skeleton loader for movie cards
 */
const Skeleton = () => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg animate-pulse">
      {/* Poster skeleton */}
      <div className="aspect-[2/3] bg-gray-700"></div>

      {/* Content skeleton */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <div className="h-6 bg-gray-700 rounded w-3/4"></div>

        {/* Info row */}
        <div className="flex gap-2">
          <div className="h-4 bg-gray-700 rounded w-16"></div>
          <div className="h-4 bg-gray-700 rounded w-12"></div>
        </div>

        {/* Description lines */}
        <div className="space-y-2">
          <div className="h-3 bg-gray-700 rounded w-full"></div>
          <div className="h-3 bg-gray-700 rounded w-5/6"></div>
        </div>
      </div>
    </div>
  );
};

export default Skeleton;
