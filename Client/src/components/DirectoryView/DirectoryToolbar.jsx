import React from 'react';
import { Upload, Search, FolderPlus, Grid, List } from 'lucide-react';

const DirectoryToolbar = ({
  searchQuery,
  setSearchQuery,
  view,
  setView,
  uploading,
  fileInputRef,
  handleFileSelect,
  setShowCreateDirModal,
}) => {
  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search files and folders..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
      </div>
      
      <div className="flex gap-2">
        <button
          disabled={uploading}
          onClick={() => fileInputRef.current.click()}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Upload className="w-5 h-5" />
          <span className="hidden sm:inline">
            {uploading ? 'Uploading...' : 'Upload'}
          </span>
        </button>
        
        <input
          ref={fileInputRef}
          type="file"
          multiple
          onChange={handleFileSelect}
          className="hidden"
        />
        
        <button
          onClick={() => setShowCreateDirModal(true)}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
        >
          <FolderPlus className="w-5 h-5" />
          <span className="hidden sm:inline">New Folder</span>
        </button>
        
        <div className="flex border border-gray-300 rounded-lg overflow-hidden">
          <button
            onClick={() => setView('list')}
            className={`p-2 ${view === 'list' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
          >
            <List className="w-5 h-5" />
          </button>
          <button
            onClick={() => setView('grid')}
            className={`p-2 ${view === 'grid' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
          >
            <Grid className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DirectoryToolbar;