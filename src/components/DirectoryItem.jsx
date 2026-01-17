import {
  Folder,
  FileText,
  Image,
  Video,
  Archive,
  Code,
  File,
  MoreVertical,
} from "lucide-react";
import ContextMenu from "../components/ContextMenu";

function DirectoryItem({
  item,
  handleRowClick,
  activeContextMenu,
  contextMenuPos,
  handleContextMenu,
  getFileIcon,
  isUploading,
  uploadProgress,
  handleCancelUpload,
  handleDeleteFile,
  handleDeleteDirectory,
  openRenameModal,
  BASE_URL,
}) {
  // Convert the file icon string to the actual Icon component
  function renderFileIcon(iconString) {
    const iconProps = { className: "w-5 h-5" };
    
    switch (iconString) {
      case "pdf":
        return <FileText {...iconProps} className="w-5 h-5 text-red-500" />;
      case "image":
        return <Image {...iconProps} className="w-5 h-5 text-blue-500" />;
      case "video":
        return <Video {...iconProps} className="w-5 h-5 text-purple-500" />;
      case "archive":
        return <Archive {...iconProps} className="w-5 h-5 text-orange-500" />;
      case "code":
        return <Code {...iconProps} className="w-5 h-5 text-green-500" />;
      case "alt":
      default:
        return <File {...iconProps} className="w-5 h-5 text-gray-500" />;
    }
  }

  const isUploadingItem = item.id.startsWith("temp-");

  return (
    <div className="border-b border-gray-200 hover:bg-gray-50 transition-colors duration-150 cursor-pointer group relative">
      <div 
        className="flex items-center justify-between p-3 md:p-4"
        onClick={() =>
          !(activeContextMenu || isUploading)
            ? handleRowClick(item.isDirectory ? "directory" : "file", item.id)
            : null
        }
        onContextMenu={(e) => handleContextMenu(e, item.id)}
      >
        {/* Left: Icon + Name */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {item.isDirectory ? (
            <Folder className="w-5 h-5 text-yellow-500 flex-shrink-0" />
          ) : (
            <div className="flex-shrink-0">
              {renderFileIcon(getFileIcon(item.name))}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="font-medium text-gray-900 truncate">{item.name}</p>
            {!item.isDirectory && item.size && (
              <p className="text-xs text-gray-500 mt-0.5">{item.size}</p>
            )}
          </div>
        </div>

        {/* Right: Three Dots Menu */}
        <div className="flex items-center gap-2">
          {item.shared && (
            <span className="hidden sm:inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-600">
              Shared
            </span>
          )}
          <button
            onClick={(e) => handleContextMenu(e, item.id)}
            className="p-1.5 hover:bg-gray-200 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <MoreVertical className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* PROGRESS BAR: shown if an item is in queue or actively uploading */}
      {isUploadingItem && (
        <div className="px-3 pb-3">
          <div className="bg-gray-100 rounded-full h-2 overflow-hidden">
            <div
              className="h-full transition-all duration-300 rounded-full"
              style={{
                width: `${uploadProgress}%`,
                backgroundColor: uploadProgress === 100 ? "#10b981" : "#3b82f6",
              }}
            ></div>
          </div>
          <div className="flex justify-between items-center mt-1">
            <span className="text-xs text-gray-600">
              {uploadProgress === 100 ? "Complete" : `Uploading... ${Math.floor(uploadProgress)}%`}
            </span>
            {uploadProgress < 100 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleCancelUpload(item.id);
                }}
                className="text-xs text-red-600 hover:text-red-700 font-medium"
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      )}

      {/* Context menu, if active */}
      {activeContextMenu === item.id && (
        <ContextMenu
          item={item}
          contextMenuPos={contextMenuPos}
          isUploadingItem={isUploadingItem}
          handleCancelUpload={handleCancelUpload}
          handleDeleteFile={handleDeleteFile}
          handleDeleteDirectory={handleDeleteDirectory}
          openRenameModal={openRenameModal}
          BASE_URL={BASE_URL}
        />
      )}
    </div>
  );
}

export default DirectoryItem;