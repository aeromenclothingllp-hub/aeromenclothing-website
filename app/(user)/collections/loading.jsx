// Next.js automatically renders this file as the Suspense fallback for the
// /collections route the instant a user clicks the nav link — triggers both
// the browser's native favicon spinner AND this skeleton UI.

function SkeletonBox({ className = "" }) {
  return (
    <div
      className={`bg-gray-200 rounded ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(90deg,#e5e7eb 25%,#f3f4f6 50%,#e5e7eb 75%)",
        backgroundSize: "200% 100%",
        animation: "shimmer 1.4s infinite",
      }}
    />
  );
}

export default function CollectionsLoading() {
  return (
    <div className="bg-[#F8F8F8] min-h-screen">
      <style>{`@keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}`}</style>

      {/* Header skeleton */}
      <div className="w-full h-[56px] bg-white border-b border-gray-100 flex items-center px-6 gap-4">
        <SkeletonBox className="h-6 w-28 rounded" />
        <div className="flex-1" />
        <SkeletonBox className="h-6 w-20 rounded" />
        <SkeletonBox className="h-6 w-20 rounded" />
        <SkeletonBox className="h-6 w-20 rounded" />
      </div>

      {/* Hero skeleton */}
      <SkeletonBox className="w-full h-[180px] sm:h-[240px] rounded-none" />

      {/* Body: sidebar + grid */}
      <div className="flex w-full max-w-[1447px] mx-auto pt-6 pb-10 px-4 gap-8">
        {/* Sidebar skeleton — hidden on mobile */}
        <aside className="hidden md:flex flex-col gap-4 w-[260px] flex-shrink-0 pt-2">
          <SkeletonBox className="h-6 w-24 mb-4" />
          {[...Array(6)].map((_, i) => (
            <SkeletonBox key={i} className="h-4 w-full" />
          ))}
          <SkeletonBox className="h-5 w-20 mt-6 mb-2" />
          {[...Array(4)].map((_, i) => (
            <SkeletonBox key={i} className="h-4 w-full" />
          ))}
          <div className="flex gap-2 flex-wrap mt-6">
            {["S", "M", "L", "XL", "2XL", "3XL"].map((s) => (
              <SkeletonBox key={s} className="h-8 w-10" />
            ))}
          </div>
        </aside>

        {/* Product grid skeleton */}
        <div className="flex-1">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm">
                <SkeletonBox className="w-full aspect-[3/4] rounded-none" />
                <div className="p-3 flex flex-col gap-2">
                  <SkeletonBox className="h-4 w-3/4" />
                  <SkeletonBox className="h-3 w-1/2" />
                  <SkeletonBox className="h-4 w-1/3 mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
