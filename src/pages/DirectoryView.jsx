import React, { useState } from "react";
import { useParams } from "react-router-dom";
import DirectoryHeader from "../components/DirectoryView/DirectoryHeader";
import DirectoryToolbar from "../components/DirectoryView/DirectoryToolbar";
import EmptyState from "../components/DirectoryView/EmptyState";
import DirectoryList from "../components/DirectoryList";
import RenameModal from "../components/Modal/RenameModal";
import CreateDirectoryModal from "../components/Modal/CreateDirectoryModal";
import { useDirectory } from "../hooks/useDirectory";
import { useFileUpload } from "../hooks/useFileUpload";
import { useContextMenu } from "../hooks/useContextMenu";
import { useDirectoryActions } from "../hooks/useDirectoryActions";

const BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL;

const DirectoryView = () => {
  const { dirId } = useParams();
  const [view, setView] = useState("list");
  const [searchQuery, setSearchQuery] = useState("");
  const [breadcrumb] = useState([{ id: null, name: "My Drive" }]);

  // Custom hooks
  const {
    combinedItems,
    loading,
    errorMessage,
    setErrorMessage,
    getDirectoryItems,
    setFilesList,
  } = useDirectory();

  const {
    fileInputRef,
    isUploading,
    progress,
    handleFileSelect,
    handleCancelUpload,
  } = useFileUpload(dirId, setFilesList, getDirectoryItems);

  const {
    activeContextMenu,
    contextMenuPos,
    handleContextMenu,
    setActiveContextMenu,
  } = useContextMenu();

  const {
    showRenameModal,
    setShowRenameModal,
    renameType,
    renameValue,
    setRenameValue,
    showCreateDirModal,
    setShowCreateDirModal,
    newDirname,
    setNewDirname,
    handleRowClick,
    handleDeleteFile,
    handleDeleteDirectory,
    openRenameModal,
    handleRenameSubmit,
    handleCreateDirectory,
  } = useDirectoryActions(getDirectoryItems, setErrorMessage);

  return (
    <div className="flex-1 overflow-auto p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <DirectoryHeader breadcrumb={breadcrumb} />

        <DirectoryToolbar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          view={view}
          setView={setView}
          uploading={isUploading}
          fileInputRef={fileInputRef}
          handleFileSelect={handleFileSelect}
          setShowCreateDirModal={setShowCreateDirModal}
        />

        <div className="pb-8">
          {combinedItems.length === 0 ? (
            <EmptyState errorMessage={errorMessage} />
          ) : (
            <DirectoryList
              items={combinedItems}
              handleRowClick={handleRowClick}
              activeContextMenu={activeContextMenu}
              contextMenuPos={contextMenuPos}
              handleContextMenu={handleContextMenu}
              isUploading={isUploading}
              progressMap={progress}
              handleCancelUpload={handleCancelUpload}
              handleDeleteFile={handleDeleteFile}
              handleDeleteDirectory={handleDeleteDirectory}
              openRenameModal={openRenameModal}
              BASE_URL={BASE_URL}
            />
          )}
        </div>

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
            onCreateDirectory={(e) => handleCreateDirectory(e, dirId)}
          />
        )}
      </div>
    </div>
  );
};

export default DirectoryView;
