import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL;

export const useDirectoryActions = (getDirectoryItems, setErrorMessage) => {
  const navigate = useNavigate();
  const [showRenameModal, setShowRenameModal] = useState(false);
  const [renameType, setRenameType] = useState(null);
  const [renameId, setRenameId] = useState(null);
  const [renameValue, setRenameValue] = useState('');
  const [showCreateDirModal, setShowCreateDirModal] = useState(false);
  const [newDirname, setNewDirname] = useState('');

  const handleRowClick = (type, id) => {
    if (type === 'directory') {
      navigate(`/directory/${id}`);
    } else {
      window.location.href = `${BASE_URL}/file/${id}`;
    }
  };

  const handleDeleteFile = async (fileId) => {
    try {
      const response = await fetch(`${BASE_URL}/file/${fileId}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      await response.text();
      getDirectoryItems();
    } catch (error) {
      console.error('Error deleting file:', error);
      alert('Failed to delete file');
    }
  };

  const handleDeleteDirectory = async (id) => {
    setErrorMessage('');
    try {
      const response = await fetch(`${BASE_URL}/directory/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete directory');
      }
      
      getDirectoryItems();
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  const openRenameModal = (item) => {
    const type = item.isDirectory ? 'directory' : 'file';
    setRenameType(type);
    setRenameId(item.id);
    setRenameValue(item.name);
    setShowRenameModal(true);
  };

  const handleRenameSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    
    try {
      const url = renameType === 'file'
        ? `${BASE_URL}/file/${renameId}`
        : `${BASE_URL}/directory/${renameId}`;
        
      const response = await fetch(url, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          renameType === 'file'
            ? { newFilename: renameValue }
            : { newDirName: renameValue }
        ),
        credentials: 'include',
      });

      if (!response.ok) throw new Error('Failed to rename');

      setShowRenameModal(false);
      setRenameValue('');
      setRenameType(null);
      setRenameId(null);
      getDirectoryItems();
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  const handleCreateDirectory = async (e, dirId) => {
    e.preventDefault();
    setErrorMessage('');
    
    try {
      const response = await fetch(`${BASE_URL}/directory/${dirId || ''}`, {
        method: 'POST',
        headers: { dirname: newDirname },
        credentials: 'include',
      });

      if (!response.ok) throw new Error('Failed to create directory');

      setNewDirname('');
      setShowCreateDirModal(false);
      getDirectoryItems();
    } catch (error) {
      setErrorMessage(error.message);
    }
  };

  return {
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
  };
};