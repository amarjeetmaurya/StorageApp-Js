import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Upload,
  Search,
  ChevronRight,
  FolderPlus,
  Grid,
  List,
} from "lucide-react";
import RenameModal from "../components/Modal/RenameModal";
import CreateDirectoryModal from "../components/Modal/CreateDirectoryModal";
import DirectoryList from "../components/DirectoryList";
import ProcessBox from "../components/ProcessContainer/ProcessBox";
import EmptyState from "../components/DirectoryView/EmptyState";
import DetailsPopup from "../components/Modal/DetailsPopup";
import LoadingSkeleton from "../components/LoadingSkeleton";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const DirectoryView = () => {
  const [view, setView] = useState(() => {
    return localStorage.getItem("view") || "list";
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [breadcrumb, setBreadcrumb] = useState([
    { id: null, name: "My Drive" },
  ]);
  const { dirId } = useParams();
  const navigate = useNavigate();

  // Separate states for real files and uploading files
  const [directoriesList, setDirectoriesList] = useState([]);
  const [filesList, setFilesList] = useState([]);
  const [uploadQueue, setUploadQueue] = useState([]); // Only uploading items
  const [progress, setProgress] = useState({});
  const [uploadXhrMap, setUploadXhrMap] = useState({});
  const [isUploading, setIsUploading] = useState(false);

  // Modals and context menu
  const [activeContextMenu, setActiveContextMenu] = useState(null);
  const [contextMenuPos, setContextMenuPos] = useState({ x: 0, y: 0 });
  const [showRenameModal, setShowRenameModal] = useState(false);
  const [renameType, setRenameType] = useState(null);
  const [renameId, setRenameId] = useState(null);
  const [renameValue, setRenameValue] = useState("");
  const [showCreateDirModal, setShowCreateDirModal] = useState(false);
  const [newDirname, setNewDirname] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [detailsItem, setDetailsItem] = useState(null);

  const fileInputRef = useRef(null);

  function openDetailsModal(type, item) {
    setDetailsItem(item);
  }

  useEffect(() => {
    if (detailsItem) {
      console.log("Updated detailsItem:", detailsItem);
    }
  }, [detailsItem]);

  // ============ Fetch Directory Items ============
  async function getDirectoryItems() {
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/directory/${dirId || ""}`, {
        credentials: "include",
      });
      const data = await response.json();
      console.log(data);
      setDirectoriesList(data.directories || []);
      setFilesList(data.files || []);

      // 🔥 Build breadcrumb
      await buildBreadcrumb(data);
    } catch (error) {
      console.error("Error fetching directory:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getDirectoryItems();
    setActiveContextMenu(null);
  }, [dirId]);

  // ================================
  async function buildBreadcrumb(data) {
    // console.log(data);
    // If root (no dirId)
    if (!dirId) {
      setBreadcrumb([{ id: null, name: "My Drive" }]);
      return;
    }
      

    let ancestors = [];

    if (data.path?.length) {
      const res = await fetch(`${BASE_URL}/directory/ancestors`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: data.path }),
      });

      ancestors = await res.json();
      console.log(ancestors)
    }

    const fullBreadcrumb = [
      ...ancestors.map((a) => ({
        id: a._id,
        name: a.name,
      })),
      { id: data._id, name: data.name },
    ];

    setBreadcrumb(fullBreadcrumb);
  }

  // ============ File Upload ============
  function handleFileSelect(e) {
    const selectedFiles = Array.from(e.target.files);
    // console.log(selectedFiles);

    if (selectedFiles.length === 0) return;

    // Build upload items with temp IDs
    const newItems = selectedFiles.map((file) => {
      const tempId = `temp-${Date.now()}-${Math.random()}`;
      return {
        file,
        name: file.name,
        size: file.size,
        id: tempId,
        isUploading: false,
        isDirectory: false,
      };
    });

    // console.log(newItems);

    // Initialize progress for each item
    newItems.forEach((item) => {
      setProgress((prev) => ({ ...prev, [item.id]: 0 }));
    });

    // Add to upload queue
    setUploadQueue((prev) => [...prev, ...newItems]);

    // Clear file input
    e.target.value = "";

    // Start uploading if not already
    if (!isUploading) {
      setIsUploading(true);
      processUploadQueue([...uploadQueue, ...newItems]);
    }
  }

  // ============ Process Upload Queue ============
  function processUploadQueue(queue) {
    if (queue.length === 0) {
      setIsUploading(false);
      setUploadQueue([]);
      // Refresh directory after all uploads complete
      setTimeout(() => {
        getDirectoryItems();
      }, 1000);
      return;
    }

    const [currentItem, ...restQueue] = queue;

    // Mark as uploading
    setUploadQueue((prev) =>
      prev.map((item) =>
        item.id === currentItem.id ? { ...item, isUploading: true } : item,
      ),
    );

    // Create XHR request
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${BASE_URL}/file/${dirId || ""}`, true);
    xhr.withCredentials = true;
    console.log(currentItem);
    xhr.setRequestHeader("filename", currentItem.name);
    xhr.setRequestHeader("fileSize", currentItem.size);

    // Track upload progress
    xhr.upload.addEventListener("progress", (evt) => {
      if (evt.lengthComputable) {
        const uploadProgress = (evt.loaded / evt.total) * 100;
        setProgress((prev) => ({ ...prev, [currentItem.id]: uploadProgress }));
      }
    });

    // On upload complete
    xhr.addEventListener("load", () => {
      if (xhr.status === 200 || xhr.status === 201) {
        // Mark as 100% complete
        setProgress((prev) => ({ ...prev, [currentItem.id]: 100 }));

        // Remove from upload queue after a delay (to show completion)
        setTimeout(() => {
          setUploadQueue((prev) =>
            prev.filter((item) => item.id !== currentItem.id),
          );
          setProgress((prev) => {
            const { [currentItem.id]: _, ...rest } = prev;
            return rest;
          });
        }, 2000);
      }

      // Process next item
      processUploadQueue(restQueue);
    });

    // On error
    xhr.addEventListener("error", () => {
      console.error("Upload failed for:", currentItem.name);
      // Remove failed upload
      handleCancelUpload(currentItem.id);
      // Continue with rest
      processUploadQueue(restQueue);
    });

    // Store XHR for cancellation
    setUploadXhrMap((prev) => ({ ...prev, [currentItem.id]: xhr }));

    // Send file
    xhr.send(currentItem.file);
  }

  // ============ Cancel Upload ============
  function handleCancelUpload(tempId) {
    const xhr = uploadXhrMap[tempId];
    if (xhr) {
      xhr.abort();
    }

    // Remove from queue
    setUploadQueue((prev) => prev.filter((item) => item.id !== tempId));

    // Remove progress
    setProgress((prev) => {
      const { [tempId]: _, ...rest } = prev;
      return rest;
    });

    // Remove XHR reference
    setUploadXhrMap((prev) => {
      const copy = { ...prev };
      delete copy[tempId];
      return copy;
    });
  }

  // ============ Row Click Handler ============
  const handleRowClick = (type, id) => {
    if (type === "directory") {
      navigate(`/directory/${id}`);
    } else {
      window.open(`${BASE_URL}/file/${id}`, "_blank");
    }
  };

  // ============ Delete File ============
  const handleDeleteFile = async (fileId) => {
    try {
      const response = await fetch(`${BASE_URL}/file/${fileId}`, {
        method: "DELETE",
        credentials: "include",
      });
      await response.text();
      getDirectoryItems();
    } catch (error) {
      console.error("Error deleting file:", error);
      alert("Failed to delete file");
    }
  };

  // ============ Delete Directory ============
  const handleDeleteDirectory = async (id) => {
    setErrorMessage("");
    try {
      const response = await fetch(`${BASE_URL}/directory/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      await handleFetchErrors(response);
      getDirectoryItems();
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  // ============ Create Directory ============
  async function handleCreateDirectory(e) {
    e.preventDefault();
    setErrorMessage("");
    try {
      const response = await fetch(`${BASE_URL}/directory/${dirId || ""}`, {
        method: "POST",
        headers: {
          dirname: newDirname,
        },
        credentials: "include",
      });
      await handleFetchErrors(response);
      setNewDirname("");
      setShowCreateDirModal(false);
      getDirectoryItems();
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  // ============ Rename ============
  function openRenameModal(type, id, currentName) {
    setRenameType(type);
    setRenameId(id);
    setRenameValue(currentName);
    setShowRenameModal(true);
  }

  async function handleRenameSubmit(e) {
    e.preventDefault();
    setErrorMessage("");
    try {
      const url =
        renameType === "file"
          ? `${BASE_URL}/file/${renameId}`
          : `${BASE_URL}/directory/${renameId}`;
      const response = await fetch(url, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          renameType === "file"
            ? { newFilename: renameValue }
            : { newDirName: renameValue },
        ),
        credentials: "include",
      });
      await handleFetchErrors(response);
      setShowRenameModal(false);
      setRenameValue("");
      setRenameType(null);
      setRenameId(null);
      getDirectoryItems();
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  // ============ Context Menu ============
  function handleContextMenu(e, id) {
    e.stopPropagation();
    e.preventDefault();
    const clickX = e.clientX;
    const clickY = e.clientY;
    if (activeContextMenu === id) {
      setActiveContextMenu(null);
    } else {
      setActiveContextMenu(id);
      setContextMenuPos({ x: clickX - 110, y: clickY });
    }
  }

  useEffect(() => {
    function handleDocumentClick() {
      setActiveContextMenu(null);
    }
    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  useEffect(() => {
    localStorage.setItem("view", view);
  }, [view]);

  // ============ Utility Functions ============
  async function handleFetchErrors(response) {
    if (!response.ok) {
      let errMsg = `Request failed with status ${response.status}`;
      try {
        const data = await response.json();
        if (data.error) errMsg = data.error;
      } catch (error) {
        // If JSON parsing fails, default errMsg stays
        console.log("error: ", error);
      }
      throw new Error(errMsg);
    }
    return response;
  }

  // Combine directories & files (ONLY real items, no temp uploads)
  const combinedItems = [
    ...directoriesList.map((d) => ({ ...d, isDirectory: true })),
    ...filesList.map((f) => ({ ...f, isDirectory: false })),
  ];

  return (
    <div className="flex-1 overflow-auto p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            My Drive
          </h1>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            {breadcrumb.map((crumb, idx) => (
              <React.Fragment key={crumb.id}>
                <button className="hover:text-indigo-600">{crumb.name}</button>
                {idx < breadcrumb.length - 1 && (
                  <ChevronRight className="w-4 h-4" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Toolbar */}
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
            {/* Upload Button */}
            <button
              disabled={isUploading}
              onClick={() => fileInputRef.current.click()}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Upload className="w-5 h-5" />
              <span className="hidden sm:inline">Upload</span>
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
                onClick={() => setView("list")}
                className={`p-2 ${
                  view === "list" ? "bg-gray-100" : "hover:bg-gray-50"
                }`}
              >
                <List className="w-5 h-5" />
              </button>
              <button
                onClick={() => setView("grid")}
                className={`p-2 ${
                  view === "grid" ? "bg-gray-100" : "hover:bg-gray-50"
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        {/* Content Area */}
        <div className="pb-8">
          {loading ? (
            <LoadingSkeleton /> // 👈 show this while fetching
          ) : combinedItems.length === 0 ? (
            <EmptyState errorMessage={errorMessage} />
          ) : (
            <DirectoryList
              items={combinedItems}
              view={view}
              handleRowClick={handleRowClick}
              activeContextMenu={activeContextMenu}
              contextMenuPos={contextMenuPos}
              handleContextMenu={handleContextMenu}
              handleCancelUpload={handleCancelUpload}
              handleDeleteFile={handleDeleteFile}
              handleDeleteDirectory={handleDeleteDirectory}
              openRenameModal={openRenameModal}
              openDetailsModal={openDetailsModal}
              BASE_URL={BASE_URL}
            />
          )}
        </div>

        {/* ProcessBox - Bottom Right Corner */}
        <ProcessBox
          progressMap={progress}
          items={uploadQueue}
          handleCancelUpload={handleCancelUpload}
        />

        {/* Modals */}
        {showRenameModal && (
          <RenameModal
            renameType={renameType}
            renameValue={renameValue}
            setRenameValue={setRenameValue}
            onClose={() => setShowRenameModal(false)}
            onRenameSubmit={handleRenameSubmit}
          />
        )}

        {showCreateDirModal && (
          <CreateDirectoryModal
            newDirname={newDirname}
            setNewDirname={setNewDirname}
            onClose={() => setShowCreateDirModal(false)}
            onCreateDirectory={handleCreateDirectory}
          />
        )}

        {/* <DetailsPopup /> */}
        {detailsItem && (
          <DetailsPopup
            item={detailsItem}
            onClose={() => setDetailsItem(null)}
          />
        )}
      </div>
    </div>
  );
};

export default DirectoryView;
