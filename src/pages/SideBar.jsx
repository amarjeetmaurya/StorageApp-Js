import { 
  Upload,
  FolderPlus,
  Trash2,
  Home,
  Clock,
  Star
} from "lucide-react";
import PropTypes from "prop-types";

const SideBar = ({
  onCreateFolderClick,
  onUploadFilesClick,
  fileInputRef,
  handleFileSelect,
  disabled = false,
}) => {
  return (
    <div className="fixed sm:fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          CloudVault
        </h1>
      </div>

      <nav className="flex-1 px-3">
        {/* Upload Button */}
        <button 
          onClick={onUploadFilesClick}
          disabled={disabled}
          className="w-full mb-2 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl px-4 py-3 flex items-center gap-3 font-medium shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Upload className="w-5 h-5" />
          New Upload
        </button>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          style={{ display: "none" }}
          multiple
          onChange={handleFileSelect}
        />

        {/* Create Folder Button */}
        <button 
          onClick={onCreateFolderClick}
          disabled={disabled}
          className="w-full mb-4 bg-gradient-to-r from-gray-600 to-gray-500 text-white rounded-xl px-4 py-3 flex items-center gap-3 font-medium shadow-lg shadow-gray-500/30 hover:shadow-xl hover:shadow-gray-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <FolderPlus className="w-5 h-5" />
          New Folder
        </button>

        <div className="space-y-1">
          <button className="w-full px-4 py-2.5 rounded-lg flex items-center gap-3 text-gray-700 hover:bg-gray-100 transition-colors bg-gray-100">
            <Home className="w-5 h-5" />
            <span className="font-medium">My Drive</span>
          </button>
          <button className="w-full px-4 py-2.5 rounded-lg flex items-center gap-3 text-gray-600 hover:bg-gray-100 transition-colors">
            <Star className="w-5 h-5" />
            <span>Starred</span>
          </button>
          <button className="w-full px-4 py-2.5 rounded-lg flex items-center gap-3 text-gray-600 hover:bg-gray-100 transition-colors">
            <Clock className="w-5 h-5" />
            <span>Recent</span>
          </button>
          <button className="w-full px-4 py-2.5 rounded-lg flex items-center gap-3 text-gray-600 hover:bg-gray-100 transition-colors">
            <Trash2 className="w-5 h-5" />
            <span>Trash</span>
          </button>
        </div>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Storage</span>
            <span className="text-xs text-gray-500">68%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full" style={{ width: '68%' }}></div>
          </div>
          <p className="text-xs text-gray-600">6.8 GB of 10 GB used</p>
        </div>
      </div>
    </div>
  );
};

SideBar.propTypes = {
  onCreateFolderClick: PropTypes.func.isRequired,
  onUploadFilesClick: PropTypes.func.isRequired,
  fileInputRef: PropTypes.object.isRequired,
  handleFileSelect: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

export default SideBar;