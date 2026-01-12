import { ChevronRight, Home, Search, Grid3x3, List } from "lucide-react";
import { useState } from "react";

const breadcrumbs = [
  { id: "root", name: "My Drive" },
  { id: "docs", name: "Documents" },
];

const Features = () => {
  const [viewMode, setViewMode] = useState("grid"); // "grid" or "list"

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Home className="w-4 h-4" />
          {breadcrumbs.map((crumb, idx) => (
            <div key={crumb.id} className="flex items-center gap-2">
              {idx > 0 && <ChevronRight className="w-4 h-4" />}
              <button
                className={`hover:text-gray-900 ${
                  idx === breadcrumbs.length - 1
                    ? "text-gray-900 font-medium"
                    : ""
                }`}
              >
                {crumb.name}
              </button>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search files..."
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex items-center bg-white border border-gray-200 rounded-lg">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 ${
                viewMode === "grid"
                  ? "bg-gray-100 text-blue-600"
                  : "text-gray-600"
              } rounded-l-lg transition-colors`}
            >
              <Grid3x3 className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 ${
                viewMode === "list"
                  ? "bg-gray-100 text-blue-600"
                  : "text-gray-600"
              } rounded-r-lg transition-colors`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
