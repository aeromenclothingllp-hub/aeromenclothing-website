// Next.js automatically uses this file as the Suspense fallback
// for the [category] route segment — renders instantly on navigation.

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

export default function CategoryLoading() {
  return (
    <div className="bg-[#F8F8F8] min-h-screen">
      <style>{`@keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}`}</style>

      {/* Header skeleton */}
      <div className="w-full h-[56px] bg-white border-b border-gray-100 flex items-center px-6 gap-4">
        <SkeletonBox className="h-6 w-28" />
        <div className="flex-1" />
        <SkeletonBox className="h-6 w-20" />
        <SkeletonBox className="h-6 w-20" />
        <SkeletonBox className="h-6 w-20" />
      </div>

      {/* Body */}
      <div className="flex justify-center bg-[#F8F8F8] pt-6 pb-10 md:py-10">
        <main className="flex-1 flex flex-col pt-2 max-w-6xl mx-auto px-4">

          {/* Page title skeleton */}
          <SkeletonBox className="h-7 w-64 mb-6" />

          {/* Filter row skeleton */}
          <div className="flex gap-4 mb-6">
            <SkeletonBox className="h-9 w-44 rounded-md" />
            <SkeletonBox className="h-9 w-44 rounded-md" />
          </div>

          {/* Pagination info skeleton */}
          <div className="flex justify-between mb-4">
            <SkeletonBox className="h-4 w-40" />
            <SkeletonBox className="h-4 w-20" />
          </div>

          {/* Product card grid skeleton — 2 cols mobile, 4 cols desktop */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 w-full">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="flex flex-col rounded-[12px] md:rounded-[16px] border border-gray-200 bg-white overflow-hidden w-full"
              >
                {/* Image area */}
                <SkeletonBox className="w-full h-[200px] md:h-[320px] rounded-none rounded-t-[12px] md:rounded-t-[16px]" />
                {/* Card body */}
                <div className="flex flex-col px-2 pt-1 pb-2 gap-1.5 md:px-4 md:pt-2 md:pb-3 md:gap-2 min-h-[80px] md:min-h-[120px]">
                  <SkeletonBox className="h-4 w-12 md:h-6 md:w-20" />
                  <SkeletonBox className="h-3 w-full md:h-4" />
                  <SkeletonBox className="h-3 w-3/4 md:h-4" />
                  <SkeletonBox className="h-4 w-16 md:h-5 mt-1" />
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
