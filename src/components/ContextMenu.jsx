import { Download, Edit2, Trash2, Share2, Star, Info, Eye } from "lucide-react";
import DetailsPopup from "./Modal/DetailsPopup";
import { useState } from "react";
import PropTypes from 'prop-types';


function ContextMenu({
  item,
  contextMenuPos,
  handleDeleteFile,
  handleDeleteDirectory,
  openRenameModal,
  openDetailsModal,
  BASE_URL,
}) {
  const [detailsItem, setDetailsItem] = useState(null);

  const menuClasses =
    "fixed bg-white shadow-xl rounded-lg z-[999] py-2 min-w-[200px] border border-gray-200";
  const itemClasses =
    "px-4 py-2.5 cursor-pointer whitespace-nowrap text-gray-700 hover:bg-gray-100 flex items-center gap-3 transition-colors text-sm";
  const separatorClasses = "my-1 border-t border-gray-200";

  // Dummy handler functions (you'll implement these later)
  const handleShare = () => {
    console.log("Share clicked for:", item.name);
    alert(`Share feature coming soon for: ${item.name}`);
  };

  const handleAddToStarred = () => {
    console.log("Add to starred:", item.name);
    alert(`Starred feature coming soon for: ${item.name}`);
  };

  // const handleGetInfo = () => {
  //   setDetailsItem(item);
  //   console.log(detailsItem)
  //   console.log(`Info feature coming soon for: ${item.name}`);
  // };

  const handlePreview = () => {
    console.log("Preview:", item.name);
    alert(`Preview feature coming soon for: ${item.name}`);
  };

  const closeDetailsPopup = () => setDetailsItem(null);

  if (item.isDirectory) {
    return (
      <div
        className={menuClasses}
        style={{ top: contextMenuPos.y, left: contextMenuPos.x }}
      >
        <div className={itemClasses} onClick={handleShare}>
          <Share2 className="w-4 h-4" />
          <span>Share</span>
        </div>

        <div className={itemClasses} onClick={handleAddToStarred}>
          <Star className="w-4 h-4" />
          <span>Add to starred</span>
        </div>

        <div
          className={itemClasses}
          onClick={() => openRenameModal("directory", item.id, item.name)}
        >
          <Edit2 className="w-4 h-4" />
          <span>Rename</span>
        </div>
        <div className={separatorClasses}></div>

        <div
          className={itemClasses}
          onClick={() => openDetailsModal("directory", item)}
        >
          <Info className="w-4 h-4 text-blue-600" />
          <span className="text-blue-600">Folder details</span>
        </div>

        <div
          className={itemClasses}
          onClick={() => handleDeleteDirectory(item.id)}
        >
          <Trash2 className="w-4 h-4 text-red-600" />
          <span className="text-red-600">Move to bin</span>
        </div>

        {detailsItem && (
          <DetailsPopup item={detailsItem} onClose={closeDetailsPopup} />
        )}
        {/* <DetailsPopup /> */}
        {console.log(detailsItem)}
      </div>
    );
  } else {
    // File context menu
    return (
      <div
        className={menuClasses}
        style={{ top: contextMenuPos.y, left: contextMenuPos.x }}
      >
        <div className={itemClasses} onClick={handlePreview}>
          <Eye className="w-4 h-4" />
          <span>Preview</span>
        </div>

        <div
          className={itemClasses}
          onClick={() =>
            (window.location.href = `${BASE_URL}/file/${item.id}?action=download`)
          }
        >
          <Download className="w-4 h-4" />
          <span>Download</span>
        </div>

        <div className={itemClasses} onClick={handleShare}>
          <Share2 className="w-4 h-4" />
          <span>Share</span>
        </div>

        <div className={itemClasses} onClick={handleAddToStarred}>
          <Star className="w-4 h-4" />
          <span>Add to starred</span>
        </div>

        <div
          className={itemClasses}
          onClick={() => openRenameModal("file", item.id, item.name)}
        >
          <Edit2 className="w-4 h-4" />
          <span>Rename</span>
        </div>

        <div className={separatorClasses}></div>

        <div
          className={itemClasses}
          onClick={() => openDetailsModal("file", item)}
        >
          <Info className="w-4 h-4 text-blue-600" />
          <span className="text-blue-600">File details</span>
        </div>

        <div className={itemClasses} onClick={() => handleDeleteFile(item.id)}>
          <Trash2 className="w-4 h-4 text-red-600" />
          <span className="text-red-600">Move to bin</span>
        </div>
      </div>
    );
  }
}

ContextMenu.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    isDirectory: PropTypes.bool.isRequired,
  }).isRequired,
  contextMenuPos: PropTypes.shape({
    x: PropTypes.number.isRequired,
    y: PropTypes.number.isRequired,
  }).isRequired,
  handleDeleteFile: PropTypes.func,
  handleDeleteDirectory: PropTypes.func.isRequired,
  openRenameModal: PropTypes.func.isRequired,
  openDetailsModal: PropTypes.func,
  BASE_URL: PropTypes.string,
};


export default ContextMenu;
