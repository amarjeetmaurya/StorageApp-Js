// LoadingSkeleton.jsx
export default function LoadingSkeleton() {
  const view = localStorage.getItem("view") || "list"; // 👈 read from localStorage

  if (view === "grid") {
    return <GridSkeleton />;
  }

  return <ListSkeleton />;
}

// List view skeleton — full width rows
function ListSkeleton() {
  return (
    <div className="flex flex-col gap-2">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-xl shadow-sm px-4 py-3 flex items-center justify-between animate-pulse"
        >
          {/* icon + name + size */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gray-200 rounded-lg" />
            <div className="flex flex-col gap-2">
              <div className="w-44 h-3 bg-gray-200 rounded" />
              <div className="w-20 h-2 bg-gray-100 rounded" />
            </div>
          </div>
          {/* three dots */}
          <div className="w-6 h-4 bg-gray-200 rounded" />
        </div>
      ))}
    </div>
  );
}

// Grid view skeleton — small cards in a wrap
function GridSkeleton() {
  return (
    <div className="flex flex-wrap gap-4">
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-xl shadow-sm p-4 flex flex-col items-center gap-3 animate-pulse w-36 h-36"
        >
          {/* big icon placeholder */}
          <div className="w-12 h-12 bg-gray-200 rounded-xl" />
          {/* file name */}
          <div className="w-20 h-3 bg-gray-200 rounded" />
          {/* file size */}
          <div className="w-12 h-2 bg-gray-100 rounded" />
        </div>
      ))}
    </div>
  );
}