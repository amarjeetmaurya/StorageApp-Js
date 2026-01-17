function ContextMenu({
  item,
  contextMenuPos,
  isUploadingItem,
  handleCancelUpload,
  handleDeleteFile,
  handleDeleteDirectory,
  openRenameModal,
  BASE_URL,
}) {
  const menuClasses =
    "fixed bg-white shadow-md rounded-md z-[999] py-1"; // context-menu
  const itemClasses =
    "px-5 py-2 cursor-pointer whitespace-nowrap text-gray-800 hover:bg-gray-200"; // context-menu-item

  if (item.isDirectory) {
    return (
      <div
        className={menuClasses}
        style={{ top: contextMenuPos.y, left: contextMenuPos.x }}
      >
        <div
          className={itemClasses}
          onClick={() => openRenameModal("directory", item.id, item.name)}
        >
          Rename
        </div>
        <div
          className={itemClasses}
          onClick={() => handleDeleteDirectory(item.id)}
        >
          Delete
        </div>
      </div>
    );
  } else {
    if (isUploadingItem && item.isUploading) {
      return (
        <div
          className={menuClasses}
          style={{ top: contextMenuPos.y, left: contextMenuPos.x }}
        >
          <div
            className={itemClasses}
            onClick={() => handleCancelUpload(item.id)}
          >
            Cancel
          </div>
        </div>
      );
    } else {
      return (
        <div
          className={menuClasses}
          style={{ top: contextMenuPos.y, left: contextMenuPos.x }}
        >
          <div
            className={itemClasses}
            onClick={() =>
              (window.location.href = `${BASE_URL}/file/${item.id}?action=download`)
            }
          >
            Download
          </div>
          <div
            className={itemClasses}
            onClick={() => openRenameModal("file", item.id, item.name)}
          >
            Rename
          </div>
          <div
            className={itemClasses}
            onClick={() => handleDeleteFile(item.id)}
          >
            Delete
          </div>
        </div>
      );
    }
  }
}

export default ContextMenu;
