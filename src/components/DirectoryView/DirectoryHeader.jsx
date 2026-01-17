import React from 'react';
import { ChevronRight } from 'lucide-react';

const DirectoryHeader = ({ breadcrumb }) => {
  return (
    <div className="mb-6">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
        My Drive
      </h1>
      <div className="flex items-center gap-2 text-sm text-gray-600">
        {breadcrumb.map((crumb, idx) => (
          <React.Fragment key={crumb.id}>
            <button className="hover:text-indigo-600">{crumb.name}</button>
            {idx < breadcrumb.length - 1 && <ChevronRight className="w-4 h-4" />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default DirectoryHeader;