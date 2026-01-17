import { useState, useRef } from 'react';

const BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL;

export const useFileUpload = (dirId, setFilesList, getDirectoryItems) => {
  const fileInputRef = useRef(null);
  const [uploadQueue, setUploadQueue] = useState([]);
  const [uploadXhrMap, setUploadXhrMap] = useState({});
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState({});

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files);
    if (selectedFiles.length === 0) return;

    const newItems = selectedFiles.map((file) => {
      const tempId = `temp-${Date.now()}-${Math.random()}`;
      return {
        file,
        name: file.name,
        id: tempId,
        isUploading: false,
      };
    });

    setFilesList((prev) => [...newItems, ...prev]);
    
    newItems.forEach((item) => {
      setProgress((prev) => ({ ...prev, [item.id]: 0 }));
    });

    setUploadQueue((prev) => [...prev, ...newItems]);
    e.target.value = '';

    if (!isUploading) {
      setIsUploading(true);
      processUploadQueue([...uploadQueue, ...newItems.reverse()]);
    }
  };

  const processUploadQueue = (queue) => {
    if (queue.length === 0) {
      setIsUploading(false);
      setUploadQueue([]);
      setTimeout(() => {
        getDirectoryItems();
      }, 1000);
      return;
    }

    const [currentItem, ...restQueue] = queue;

    setFilesList((prev) =>
      prev.map((f) =>
        f.id === currentItem.id ? { ...f, isUploading: true } : f
      )
    );

    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${BASE_URL}/file/${dirId || ''}`, true);
    xhr.withCredentials = true;
    xhr.setRequestHeader('filename', currentItem.name);

    xhr.upload.addEventListener('progress', (evt) => {
      if (evt.lengthComputable) {
        const progressValue = (evt.loaded / evt.total) * 100;
        setProgress((prev) => ({ ...prev, [currentItem.id]: progressValue }));
      }
    });

    xhr.addEventListener('load', () => {
      processUploadQueue(restQueue);
    });

    setUploadXhrMap((prev) => ({ ...prev, [currentItem.id]: xhr }));
    xhr.send(currentItem.file);
  };

  const handleCancelUpload = (tempId) => {
    const xhr = uploadXhrMap[tempId];
    if (xhr) xhr.abort();

    setUploadQueue((prev) => prev.filter((item) => item.id !== tempId));
    setFilesList((prev) => prev.filter((f) => f.id !== tempId));
    setProgress((prev) => {
      const { [tempId]: _, ...rest } = prev;
      return rest;
    });
    setUploadXhrMap((prev) => {
      const copy = { ...prev };
      delete copy[tempId];
      return copy;
    });
  };

  return {
    fileInputRef,
    isUploading,
    progress,
    handleFileSelect,
    handleCancelUpload,
  };
};