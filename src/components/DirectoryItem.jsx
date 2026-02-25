import {
  Folder,
  FileText,
  Image,
  Video,
  Archive,
  Code,
  File,
  MoreVertical,
  Star,
  Users,
  Download,
  Calendar,
} from "lucide-react";
import ContextMenu from "../components/ContextMenu";
import PropTypes from "prop-types";

function DirectoryItem({
  item,
  view,
  handleRowClick,
  activeContextMenu,
  contextMenuPos,
  handleContextMenu,
  getFileIcon,
  handleDeleteFile,
  handleDeleteDirectory,
  openRenameModal,
  openDetailsModal,
  BASE_URL,
}) {
  // Convert the file icon string to the actual Icon component
  function renderFileIcon(iconString, isLarge = false) {
    const size = isLarge ? "w-16 h-16" : "w-5 h-5";
    switch (iconString) {
      case "pdf":
        return <FileText className={`${size} text-red-500`} strokeWidth={2} />;
      case "image":
        return <Image className={`${size} text-blue-500`} strokeWidth={2} />;
      case "video":
        return <Video className={`${size} text-purple-500`} strokeWidth={2} />;
      case "archive":
        return (
          <Archive className={`${size} text-orange-500`} strokeWidth={2} />
        );
      case "code":
        return <Code className={`${size} text-green-500`} strokeWidth={2} />;
      case "alt":
      default:
        return <File className={`${size} text-gray-500`} strokeWidth={2} />;
    }
  }

  // Format Size
  function formatSize(bytes) {
    if (bytes < 1024) {
      return `${bytes} B`;
    } else if (bytes < 1024 ** 2) {
      return `${(bytes / 1024).toFixed(2)} KB`;
    } else if (bytes < 1024 ** 3) {
      return `${(bytes / 1024 ** 2).toFixed(2)} MB`;
    } else if (bytes < 1024 ** 4) {
      return `${(bytes / 1024 ** 3).toFixed(2)} GB`;
    } else {
      return `${(bytes / 1024 ** 4).toFixed(2)} TB`;
    }
  }

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "Recently";
    return "2 days ago";
  };

  // Check if file is an image
  const isImageFile = (filename) => {
    const imageExtensions = [
      ".jpg",
      ".jpeg",
      ".png",
      ".gif",
      ".bmp",
      ".webp",
      ".svg",
    ];
    return imageExtensions.some((ext) => filename.toLowerCase().endsWith(ext));
  };

  // Get image URL for preview
  const getImagePreviewUrl = (itemId) => {
    return `${BASE_URL}/file/${itemId}?action=preview`;
  };

  const isStarred = item.isStarred || false;
  const isShared = item.shared || false;

  // Grid View
  if (view === "grid") {
    return (
      <div className="relative group">
        <div
          className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all cursor-pointer bg-white"
          onClick={() =>
            !activeContextMenu
              ? handleRowClick(item.isDirectory ? "directory" : "file", item.id)
              : null
          }
          onContextMenu={(e) => handleContextMenu(e, item.id)}
        >
          {/* Three Dots Menu - Top Right */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleContextMenu(e, item.id);
            }}
            className="absolute top-2 right-2 p-1.5 bg-white hover:bg-gray-100 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity z-10"
          >
            <MoreVertical className="w-4 h-4 text-gray-700" />
          </button>

          {/* Image/Icon Preview Area */}
          <div className="w-full h-40 bg-gray-50 flex items-center justify-center relative overflow-hidden">
            {item.isDirectory ? (
              <Folder className="w-20 h-20 text-yellow-500" strokeWidth={1.5} />
            ) : isImageFile(item.name) ? (
              <img
                src={getImagePreviewUrl(item.id)}
                alt={item.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback to icon if image fails to load
                  e.target.style.display = "none";
                  e.target.nextElementSibling.style.display = "flex";
                }}
              />
            ) : null}
            {!item.isDirectory && !isImageFile(item.name) && (
              <div className="flex items-center justify-center w-full h-full">
                {renderFileIcon(getFileIcon(item.name), true)}
              </div>
            )}
            {/* Fallback icon for failed image loads */}
            {!item.isDirectory && isImageFile(item.name) && (
              <div className="hidden items-center justify-center w-full h-full absolute inset-0 bg-gray-50">
                {renderFileIcon(getFileIcon(item.name), true)}
              </div>
            )}

            {/* Badges overlay on image */}
            <div className="absolute top-2 left-2 flex gap-1">
              {isStarred && (
                <div className="bg-white/90 backdrop-blur-sm rounded-full p-1 shadow-sm">
                  <Star className="w-3 h-3 text-yellow-600 fill-yellow-600" />
                </div>
              )}
              {isShared && (
                <div className="bg-white/90 backdrop-blur-sm rounded-full p-1 shadow-sm">
                  <Users className="w-3 h-3 text-blue-600" />
                </div>
              )}
            </div>
          </div>

          {/* File Info Section - Bottom */}
          <div className="p-3 border-t border-gray-100">
            {/* Name */}
            <p className="text-sm font-medium text-gray-900 truncate mb-1">
              {item.name}
            </p>
            {/* Metadata */}
            <div className="flex items-center justify-between text-xs text-gray-500">
              {!item.isDirectory && item.size && (
                <span>{formatSize(item.size)}</span>
              )}

              <div className="flex items-center gap-1 text-gray-400">
                <Calendar className="w-3 h-3" />
                <span>{formatDate(item.modifiedAt)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Context menu */}
        {activeContextMenu === item.id && (
          <ContextMenu
            item={item}
            contextMenuPos={contextMenuPos}
            handleDeleteFile={handleDeleteFile}
            handleDeleteDirectory={handleDeleteDirectory}
            openRenameModal={openRenameModal}
            openDetailsModal={openDetailsModal}
            BASE_URL={BASE_URL}
          />
        )}
      </div>
    );
  }

  // List View - Minimal Clean Style with borders
  return (
    <div className="border border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer group relative mb-2 rounded-lg">
      <div
        className="flex items-center justify-between px-6 py-4"
        onClick={() =>
          !activeContextMenu
            ? handleRowClick(item.isDirectory ? "directory" : "file", item.id)
            : null
        }
        onContextMenu={(e) => handleContextMenu(e, item.id)}
      >
        {/* Left: Icon + Name + Metadata */}
        <div className="flex items-center gap-5 flex-1 min-w-0">
          {/* Icon with star overlay */}
          <div className="relative flex-shrink-0">
            {item.isDirectory ? (
              <Folder className="w-6 h-6 text-blue-500" strokeWidth={2} />
            ) : (
              renderFileIcon(getFileIcon(item.name))
            )}
            {isStarred && (
              <Star className="w-3 h-3 text-yellow-500 fill-yellow-500 absolute -top-1 -right-1" />
            )}
          </div>

          {/* Name and details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="font-medium text-gray-900 truncate">{item.name}</p>
              {isShared && (
                <Users className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
              )}
            </div>
            <div className="flex items-center gap-4 mt-1">
              {!item.isDirectory && item.size && (
                <span className="text-sm text-gray-500">{item.size}</span>
              )}
              <span className="text-sm text-gray-400">
                {formatDate(item.modifiedAt)}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {!item.isDirectory && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                window.location.href = `${BASE_URL}/file/${item.id}?action=download`;
              }}
              className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
              title="Download"
            >
              <Download className="w-4 h-4 text-gray-600" />
            </button>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleContextMenu(e, item.id);
            }}
            className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <MoreVertical className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Context menu */}
      {activeContextMenu === item.id && (
        <ContextMenu
          item={item}
          contextMenuPos={contextMenuPos}
          handleDeleteFile={handleDeleteFile}
          handleDeleteDirectory={handleDeleteDirectory}
          openRenameModal={openRenameModal}
          BASE_URL={BASE_URL}
        />
      )}
    </div>
  );
}

DirectoryItem.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    isDirectory: PropTypes.bool.isRequired,
    size: PropTypes.number,
    modifiedAt: PropTypes.string,
    isStarred: PropTypes.bool,
    shared: PropTypes.bool,
  }).isRequired,
  view: PropTypes.string.isRequired,
  handleRowClick: PropTypes.func.isRequired,
  activeContextMenu: PropTypes.object,
  contextMenuPos: PropTypes.object,
  handleContextMenu: PropTypes.func.isRequired,
  getFileIcon: PropTypes.func.isRequired,
  handleDeleteFile: PropTypes.func,
  handleDeleteDirectory: PropTypes.func,
  openRenameModal: PropTypes.func,
  openDetailsModal: PropTypes.func,
  BASE_URL: PropTypes.string,
};

export default DirectoryItem;
