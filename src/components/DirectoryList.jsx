import DirectoryItem from "./DirectoryItem";
import PropTypes from "prop-types";

function getFileIcon(filename) {
  const ext = filename.split(".").pop().toLowerCase();
  switch (ext) {
    case "pdf":
      return "pdf";
    case "png":
    case "jpg":
    case "jpeg":
    case "gif":
      return "image";
    case "mp4":
    case "mov":
    case "avi":
      return "video";
    case "zip":
    case "rar":
    case "tar":
    case "gz":
      return "archive";
    case "js":
    case "jsx":
    case "ts":
    case "tsx":
    case "html":
    case "css":
    case "py":
    case "java":
      return "code";
    default:
      return "alt";
  }
}

function DirectoryList({
  items,
  view,
  handleRowClick,
  activeContextMenu,
  contextMenuPos,
  handleContextMenu,
  handleCancelUpload,
  handleDeleteFile,
  handleDeleteDirectory,
  openRenameModal,
  openDetailsModal,
  BASE_URL,
}) {
  if (view === "grid") {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {items.map((item) => {
          return (
            <DirectoryItem
              key={item.id}
              item={item}
              view={view}
              handleRowClick={handleRowClick}
              activeContextMenu={activeContextMenu}
              contextMenuPos={contextMenuPos}
              handleContextMenu={handleContextMenu}
              getFileIcon={getFileIcon}
              handleCancelUpload={handleCancelUpload}
              handleDeleteFile={handleDeleteFile}
              handleDeleteDirectory={handleDeleteDirectory}
              openRenameModal={openRenameModal}
              openDetailsModal={openDetailsModal}
              BASE_URL={BASE_URL}
            />
          );
        })}
      </div>
    );
  }

  // List view (default)
  return (
    <div className="">
      {items.map((item) => {
        return (
          <DirectoryItem
            key={item.id}
            item={item}
            view={view}
            handleRowClick={handleRowClick}
            activeContextMenu={activeContextMenu}
            contextMenuPos={contextMenuPos}
            handleContextMenu={handleContextMenu}
            getFileIcon={getFileIcon}
            handleCancelUpload={handleCancelUpload}
            handleDeleteFile={handleDeleteFile}
            handleDeleteDirectory={handleDeleteDirectory}
            openRenameModal={openRenameModal}
            BASE_URL={BASE_URL}
          />
        );
      })}
    </div>
  );
}

DirectoryList.propTypes = {
  items: PropTypes.array.isRequired,
  view: PropTypes.string.isRequired,
  handleRowClick: PropTypes.func.isRequired,
  activeContextMenu: PropTypes.string,
  contextMenuPos: PropTypes.shape({ x: PropTypes.number, y: PropTypes.number }),
  handleContextMenu: PropTypes.func.isRequired,
  handleCancelUpload: PropTypes.func,
  handleDeleteFile: PropTypes.func,
  handleDeleteDirectory: PropTypes.func,
  openRenameModal: PropTypes.func,
  openDetailsModal: PropTypes.func,
  BASE_URL: PropTypes.string.isRequired,
};

export default DirectoryList;
